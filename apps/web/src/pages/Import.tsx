import { useState, useCallback, useMemo, useEffect, useRef } from 'react';
import {
  ImportOptionsPanel,
  ImportRecoveryPanel,
} from '@/components/import/ImportTools';
import { SkippedRowsTable } from '@/components/import/SkippedRowsTable';
import {
  DEFAULT_IMPORT_OPTIONS,
  normalizeImportRow,
  isImportMappingComplete,
  type ImportOptions,
} from '@/lib/importers/import-options';
import { importToolsTranslations } from '@/lib/i18n/import-tools';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { useDropzone } from 'react-dropzone';
import { useDocumentTitle } from '@/hooks/useDocumentTitle';
import { useImportWorker } from '@/hooks/useImportWorker';
import {
  Upload,
  FileText,
  CheckCircle,
  AlertCircle,
  Loader2,
  ChevronDown,
  ChevronUp,
  ArrowRight,
  Landmark,
  History,
} from 'lucide-react';
import { PageHeader } from '@/components/layout/PageHeader';
import { EmptyState } from '@/components/ui/EmptyState';
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
} from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from '@/components/ui/tooltip';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Progress } from '@/components/ui/progress';
import { api } from '@/lib/api';
import { formatDate } from '@/lib/utils';
import { Currency } from '@/components/ui/currency';
import { useLanguage } from '@/contexts/LanguageContext';
import { refreshContacts } from '@/hooks/useSharedIbans';
import { useProfile } from '@/contexts/ProfileContext';
import { useToast } from '@/contexts/ToastContext';
import { ProfileAvatar } from '@/components/ui/ProfileAvatar';
import {
  getTypeSafeApiKey,
  suggestImportColumnMappings,
} from '@/lib/typesafe-client';

interface ImportHistorySkippedRow {
  rowIndex?: number;
  row?: number;
  date?: string;
  amount?: number;
  description?: string;
  error?: string;
  reason?: string;
  data?: string;
}

interface ImportHistory {
  id: number | string;
  filename: string;
  bank: string;
  importedAt: string;
  transactionCount: number;
  status: string;
  skippedRows?: ImportHistorySkippedRow[];
  duplicatesSkipped?: number;
  parseErrors?: number;
}

interface NewAccountInfo {
  iban: string;
  suggestedName: string;
  suggestedType: 'checking' | 'savings' | 'credit';
}

interface PreviewResult {
  totalTransactions: number;
  existingAccounts: Array<{
    id: string;
    iban: string;
    name: string;
    type: string;
    profile_id?: string;
    profile_name?: string;
  }>;
  newAccounts: NewAccountInfo[];
  uniqueIbans: string[];
}

interface AccountInput {
  iban: string;
  name: string;
  type: 'checking' | 'savings' | 'credit';
}

interface ColumnMapping {
  date: string;
  amount: string;
  description: string;
  iban?: string;
  counterparty?: string;
  balance?: string;
  direction?: string;
  paymentMethod?: string;
  notes?: string;
}

interface GenericCSVParseResult {
  headers: string[];
  sampleRows: Record<string, string>[];
  totalRows: number;
}

interface SkippedRow {
  rowIndex: number;
  date: string;
  amount: number;
  description: string;
  error: string;
}

interface GenericImportResult {
  importId: number | string;
  filename: string;
  totalInFile: number;
  imported: number;
  duplicatesSkipped: number;
  parseErrors: number;
  skippedRows: SkippedRow[];
}

const MAPPING_FIELDS = [
  { key: 'date', required: true },
  { key: 'amount', required: true },
  { key: 'description', required: true },
  { key: 'iban', required: false },
  { key: 'counterparty', required: false },
  { key: 'balance', required: false },
  { key: 'direction', required: false },
  { key: 'paymentMethod', required: false },
  { key: 'notes', required: false },
] as const;

// Bank presets for column mapping
const DUTCH_BANKS = [
  { id: 'ing', name: 'ING', enabled: true, icon: '🦁' },
  { id: 'asn', name: 'ASN Bank', enabled: true, icon: '🌱' },
  { id: 'rabobank', name: 'Rabobank', enabled: true, icon: null },
  { id: 'abn', name: 'ABN AMRO', enabled: true, icon: null },
  { id: 'knab', name: 'Knab', enabled: false, icon: null },
  { id: 'generic', name: 'Anders / Handmatig', enabled: true, icon: null },
] as const;

// Helper to get display name for bank code
const getBankDisplayName = (bankCode: string, genericLabel: string): string => {
  if (bankCode.toLowerCase() === 'generic') return genericLabel;
  const bank = DUTCH_BANKS.find(
    (b) => b.id.toLowerCase() === bankCode.toLowerCase()
  );
  return bank ? bank.name : bankCode.toUpperCase();
};

const BANK_PRESETS: Record<
  string,
  { name: string; mapping: Record<string, string[]> }
> = {
  ing: {
    name: 'ING',
    mapping: {
      date: ['Datum', 'Date'],
      amount: ['Bedrag (EUR)', 'Bedrag', 'Amount (EUR)', 'Amount'],
      description: [
        'Naam / Omschrijving',
        'Omschrijving',
        'Name / Description',
        'Description',
      ],
      iban: ['Rekening', 'Account'],
      counterparty: ['Tegenrekening', 'Counterparty'],
      balance: ['Saldo na mutatie', 'Saldo', 'Resulting balance'],
      direction: ['Af Bij', 'Debit/credit', 'Debit / credit'],
      paymentMethod: ['Mutatiesoort', 'Transaction type'],
      notes: ['Mededelingen', 'Notifications'],
    },
  },
  asn: {
    name: 'ASN Bank',
    mapping: {
      date: ['Datum'],
      amount: ['Bedrag bij / af'],
      description: ['Omschrijving'],
      iban: ['Je rekening'],
      counterparty: ['Van / naar'],
      balance: ['Saldo voor boeking'],
      paymentMethod: ['Type'],
      notes: ['Betalingskenmerk'],
    },
  },
  rabobank: {
    name: 'Rabobank',
    mapping: {
      date: ['Datum', 'Boekdatum'],
      amount: ['Bedrag', 'Amount'],
      description: [
        'Naam tegenpartij',
        'Omschrijving-1',
        'Omschrijving',
        'Description',
      ],
      notes: ['Omschrijving-1', 'Omschrijving'],
      iban: ['IBAN/BBAN', 'Rekening'],
      counterparty: ['Tegenrekening IBAN/BBAN', 'Tegenrekening'],
      balance: ['Saldo na trn', 'Saldo na trn.', 'Saldo'],
    },
  },
  abn: {
    name: 'ABN AMRO',
    mapping: {
      date: ['Transactiedatum', 'Datum'],
      amount: ['Transactiebedrag', 'Bedrag'],
      description: ['Omschrijving'],
      iban: ['Rekeningnummer'],
      counterparty: ['Tegenrekeningnummer'],
      balance: ['Eindsaldo'],
    },
  },
  generic: {
    name: 'Anders / Handmatig koppelen',
    mapping: {},
  },
};

// History card component with expandable skipped rows
// Shows max 20 skipped items with reasons for transparency
const MAX_SKIPPED_DISPLAY = 20;

function formatSkippedRowDate(date?: string): string {
  if (!date) return '-';
  const parsed = new Date(date);
  // Failed rows can contain invalid or already formatted source dates.
  if (
    !/^\d{4}-\d{2}-\d{2}$/.test(date) ||
    Number.isNaN(parsed.getTime()) ||
    parsed.toISOString().slice(0, 10) !== date
  ) {
    return date;
  }
  return formatDate(date);
}

function HistoryCard({
  item,
  hasSkippedRows,
  totalSkipped,
  t,
  getErrorLabel,
}: {
  item: ImportHistory;
  hasSkippedRows: boolean | undefined;
  totalSkipped: number;
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  t: any;
  getErrorLabel: (error: string) => string;
}) {
  const { language } = useLanguage();
  const importText = importToolsTranslations[language];
  const [isExpanded, setIsExpanded] = useState(false);

  // Get reason badge color based on reason type
  const getReasonBadgeStyle = (reason: string) => {
    if (reason === 'duplicate') {
      return 'bg-amber-100 text-amber-800 dark:bg-amber-900/30 dark:text-amber-200';
    }
    // invalidDate, invalidAmount, parseError - all errors
    return 'bg-destructive/10 text-destructive';
  };

  return (
    <div
      className={`rounded-lg bg-muted/50 ${hasSkippedRows ? 'cursor-pointer hover:bg-muted/70' : ''}`}
      onClick={() => hasSkippedRows && setIsExpanded(!isExpanded)}
    >
      <div className='flex items-center justify-between p-3'>
        <div className='flex items-center gap-3'>
          <FileText className='h-5 w-5 text-muted-foreground' />
          <div>
            <p className='font-medium'>{item.filename}</p>
            <p className='text-sm text-muted-foreground'>
              {formatDate(item.importedAt)} • {item.transactionCount}{' '}
              {t.import.transactions}
              {item.bank &&
                ` • ${getBankDisplayName(item.bank, importText.genericBank)}`}
              {totalSkipped > 0 && (
                <span className='ml-2 text-amber-600 dark:text-amber-400'>
                  • {totalSkipped} {t.import?.skipped}
                </span>
              )}
            </p>
          </div>
        </div>
        <div className='flex items-center gap-2'>
          <span
            className={`rounded px-2 py-1 text-sm ${
              item.status === 'completed'
                ? 'bg-emerald-50 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-200'
                : item.status === 'undone'
                  ? 'bg-muted text-slate-600 dark:text-slate-300'
                  : 'bg-destructive/10 text-destructive'
            }`}
          >
            {item.status === 'completed'
              ? t.import.completed
              : item.status === 'undone'
                ? importText.undone
                : t.import.failed}
          </span>
          {hasSkippedRows && (
            <span className='flex h-7 w-7 items-center justify-center rounded-md text-muted-foreground transition-colors hover:bg-purple-600 hover:text-white'>
              {isExpanded ? (
                <ChevronUp className='h-4 w-4' />
              ) : (
                <ChevronDown className='h-4 w-4' />
              )}
            </span>
          )}
        </div>
      </div>
      {isExpanded && item.skippedRows && item.skippedRows.length > 0 && (
        <div className='border-t border-border/50 p-3'>
          <p className='mb-2 text-xs font-medium text-muted-foreground'>
            {t.import.skippedRows}
          </p>
          <div className='max-h-60 space-y-2 overflow-y-auto'>
            {item.skippedRows.slice(0, MAX_SKIPPED_DISPLAY).map((row, idx) => (
              <div
                key={idx}
                className='flex items-start justify-between gap-4 rounded bg-background p-3 text-sm'
              >
                {/* Left column: Name + Description */}
                <div className='flex min-w-0 flex-1 flex-col gap-0.5'>
                  <span className='font-medium text-foreground'>
                    {row.description || '-'}
                  </span>
                  <span className='text-xs text-muted-foreground'>
                    {t.import?.rowNumber?.replace(
                      '{number}',
                      String(row.rowIndex || row.row || idx + 1)
                    ) || `Row ${row.rowIndex || row.row || idx + 1}`}
                  </span>
                </div>
                {/* Right column: Date, Amount + Badge */}
                <div className='flex flex-shrink-0 flex-col items-end gap-1'>
                  <span className='text-xs text-muted-foreground'>
                    {formatSkippedRowDate(row.date)}
                  </span>
                  <div className='flex items-center gap-2'>
                    <span className='font-medium'>
                      <Currency amount={row.amount} />
                    </span>
                    <span
                      className={`rounded px-1.5 py-0.5 text-xs ${getReasonBadgeStyle(row.reason || row.error || '')}`}
                    >
                      {getErrorLabel(
                        row.reason || row.error || t.common.unknownError
                      )}
                    </span>
                  </div>
                </div>
              </div>
            ))}
            {item.skippedRows.length > MAX_SKIPPED_DISPLAY && (
              <div className='pt-2 text-center text-sm text-muted-foreground'>
                {t.import?.andMoreSkipped?.replace(
                  '{count}',
                  String(item.skippedRows.length - MAX_SKIPPED_DISPLAY)
                ) ||
                  `...and ${item.skippedRows.length - MAX_SKIPPED_DISPLAY} more transactions.`}
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}

export default function Import() {
  const { t, language } = useLanguage();
  const importText = importToolsTranslations[language];
  const [importOptions, setImportOptions] = useState<ImportOptions>(
    DEFAULT_IMPORT_OPTIONS
  );
  const toast = useToast();
  const { activeProfileId, activeProfile } = useProfile();
  const activeProfileRef = useRef(activeProfileId);
  activeProfileRef.current = activeProfileId;
  const importRequestRef = useRef(0);
  const invalidateImportRequest = useCallback(() => {
    importRequestRef.current++;
  }, []);
  const isCurrentRequest = useCallback(
    (requestId: number, profileId: typeof activeProfileId) =>
      importRequestRef.current === requestId &&
      activeProfileRef.current === profileId,
    []
  );

  useDocumentTitle(t.import.title);
  const queryClient = useQueryClient();
  const [uploadError, setUploadError] = useState<string | null>(null);
  const [isReadingFile, setIsReadingFile] = useState(false);

  // Web Worker for CSV parsing (prevents UI blocking on large files)
  const {
    parseCSV: workerParseCSV,
    prepareCSV: workerPrepareCSV,
    progress: parseProgress,
    isProcessing: isWorkerProcessing,
    reset: resetWorker,
  } = useImportWorker({
    unknownError: t.common.unknownError,
    error: t.common.error,
    importCancelled: t.import.importCancelled,
  });

  // Generic CSV state
  const [pendingFile, setPendingFile] = useState<File | null>(null);
  const [showMappingDialog, setShowMappingDialog] = useState(false);
  const [csvParseResult, setCsvParseResult] =
    useState<GenericCSVParseResult | null>(null);
  const [columnMapping, setColumnMapping] = useState<ColumnMapping>({
    date: '',
    amount: '',
    description: '',
  });
  const [showPreview, setShowPreview] = useState(true);
  const [importProgress, setImportProgress] = useState<{
    phase: 'analyzing' | 'progress' | 'finishing';
    current?: number;
    total?: number;
  } | null>(null);
  const [showResultsDialog, setShowResultsDialog] = useState(false);
  const [importResults, setImportResults] =
    useState<GenericImportResult | null>(null);
  const [showSkippedRows, setShowSkippedRows] = useState(false);
  const [selectedBank, setSelectedBank] = useState<string>('');
  const [modalError, setModalError] = useState<string | null>(null);
  const [mappingNotice, setMappingNotice] = useState<string | null>(null);

  useEffect(() => {
    invalidateImportRequest();
    setPendingFile(null);
    setShowMappingDialog(false);
    setCsvParseResult(null);
    setColumnMapping({ date: '', amount: '', description: '' });
    setSelectedBank('');
    setImportOptions(DEFAULT_IMPORT_OPTIONS);
    setUploadError(null);
    setModalError(null);
    setMappingNotice(null);
    setImportProgress(null);
    setImportResults(null);
    setShowResultsDialog(false);
    setIsReadingFile(false);
    resetWorker();
    return invalidateImportRequest;
  }, [activeProfileId, resetWorker, invalidateImportRequest]);

  const changeImportOptions = useCallback(
    (options: ImportOptions) => {
      importRequestRef.current++;
      resetWorker();
      setIsReadingFile(false);
      setImportOptions(options);
    },
    [resetWorker]
  );

  const autoCategorizeAfterImport = useCallback(() => {
    if (!getTypeSafeApiKey()) return;

    const aiText = t.settings.typesafeAi;
    toast.info(aiText.autoCategorizeAfterImportStarted);
    void api
      .applyCategoriesToUncategorized()
      .then((result) => {
        queryClient.invalidateQueries({
          queryKey: ['transactions', activeProfileId],
        });
        queryClient.invalidateQueries({
          queryKey: ['categories'],
        });
        queryClient.invalidateQueries({
          queryKey: ['dashboard', activeProfileId],
        });
        if (result.aiApplied > 0) {
          toast.success(
            aiText.autoCategorizeAfterImportResult.replace(
              '{count}',
              String(result.aiApplied)
            )
          );
        } else {
          toast.info(aiText.autoCategorizeAfterImportNone);
        }
      })
      .catch((error) => {
        console.error('Auto-categorization after import failed:', error);
        toast.error(t.apiErrors.failedToApplyCategoryRules);
      });
  }, [
    activeProfileId,
    queryClient,
    t.settings.typesafeAi,
    t.apiErrors.failedToApplyCategoryRules,
    toast,
  ]);

  const { data: history, isLoading: historyLoading } = useQuery<
    ImportHistory[]
  >({
    queryKey: ['import-history', activeProfileId],
    queryFn: () => api.getImportHistory() as Promise<ImportHistory[]>,
  });

  // Apply bank preset to column mapping
  const applyBankPreset = useCallback((bankId: string, headers: string[]) => {
    const preset = BANK_PRESETS[bankId];
    if (!preset || bankId === 'generic') {
      // Auto-detect based on headers
      const autoMapping: ColumnMapping = {
        date: '',
        amount: '',
        description: '',
      };

      const headersLower = headers.map((h) => h.trim().toLowerCase());
      headersLower.forEach((h, idx) => {
        const original = headers[idx];
        if (
          h.includes('datum') ||
          h.includes('date') ||
          h === 'boekdatum' ||
          h === 'transactiedatum'
        ) {
          if (!autoMapping.date) autoMapping.date = original;
        }
        if (
          h.includes('bedrag') ||
          h.includes('amount') ||
          h.includes('waarde')
        ) {
          if (!autoMapping.amount) autoMapping.amount = original;
        }
        if (
          h.includes('omschrijving') ||
          h.includes('description') ||
          (h.includes('naam') && !h.includes('tegenrekening'))
        ) {
          if (!autoMapping.description) autoMapping.description = original;
        }
        if (
          (h.includes('rekening') || h.includes('iban') || h === 'account') &&
          !h.includes('tegen')
        ) {
          if (!autoMapping.iban) autoMapping.iban = original;
        }
        if (
          h.includes('tegenrekening') ||
          h.includes('counterparty') ||
          h.includes('tegen')
        ) {
          if (!autoMapping.counterparty) autoMapping.counterparty = original;
        }
        if (h.includes('saldo') || h.includes('balance')) {
          if (!autoMapping.balance) autoMapping.balance = original;
        }
        // Detect direction column (Af Bij, Debit/Credit)
        if (
          h === 'af bij' ||
          h.includes('debit/credit') ||
          h.includes('d/c') ||
          h === 'direction'
        ) {
          if (!autoMapping.direction) autoMapping.direction = original;
        }
      });

      return autoMapping;
    }

    // Apply bank preset
    const mapping: ColumnMapping = {
      date: '',
      amount: '',
      description: '',
      iban: undefined,
      counterparty: undefined,
      balance: undefined,
      direction: undefined,
    };

    for (const [field, possibleNames] of Object.entries(preset.mapping)) {
      const match = headers.find((h) =>
        possibleNames.some((name) => h.toLowerCase() === name.toLowerCase())
      );
      if (match) {
        // eslint-disable-next-line @typescript-eslint/no-explicit-any
        (mapping as any)[field] = match;
      }
    }

    return mapping;
  }, []);

  // Detect bank from headers
  const detectBank = useCallback((headers: string[]): string => {
    const headersLower = headers.map((h) => h.trim().toLowerCase());

    // ASN Bank specific headers - check for both signature columns
    // ASN uses: "Saldo voor boeking" and "Bedrag bij / af"
    if (
      headersLower.includes('saldo voor boeking') &&
      headersLower.includes('bedrag bij / af')
    ) {
      return 'asn';
    }

    // ING specific headers
    if (
      headersLower.includes('af bij') ||
      headersLower.includes('mutatiesoort') ||
      headersLower.includes('naam / omschrijving') ||
      (headersLower.includes('debit/credit') &&
        headersLower.includes('transaction type') &&
        headersLower.includes('name / description'))
    ) {
      return 'ing';
    }

    // Rabobank specific
    if (
      headersLower.includes('iban/bban') ||
      headersLower.includes('saldo na trn')
    ) {
      return 'rabobank';
    }

    // ABN AMRO specific
    if (
      headersLower.includes('transactiedatum') ||
      headersLower.includes('transactiebedrag')
    ) {
      return 'abn';
    }

    return 'generic';
  }, []);

  // Handle CSV parsing using Web Worker
  // This replaces the old parseGenericMutation to prevent UI blocking on large files
  const handleParseCSV = useCallback(
    async (file: File) => {
      const parsingProfile = activeProfileId;
      const requestId = ++importRequestRef.current;
      setIsReadingFile(true);
      setPendingFile(null);
      setCsvParseResult(null);
      setShowMappingDialog(false);
      try {
        resetWorker();
        // Let React paint the processing state before reading a potentially
        // large file. File.text() is asynchronous, but without this yield the
        // picker can still feel frozen until the first worker message arrives.
        await new Promise<void>((resolve) =>
          requestAnimationFrame(() => resolve())
        );
        if (!isCurrentRequest(requestId, parsingProfile)) return;
        const csvContent = await file.text();
        if (!isCurrentRequest(requestId, parsingProfile)) return;
        const options = /\.(tab|tsv|txt)$/i.test(file.name)
          ? {
              ...DEFAULT_IMPORT_OPTIONS,
              delimiter: '\t' as const,
              decimal: '.' as const,
            }
          : DEFAULT_IMPORT_OPTIONS;
        const data = await workerParseCSV(csvContent, options);
        if (!isCurrentRequest(requestId, parsingProfile)) return;

        setCsvParseResult({
          headers: data.headers,
          sampleRows: data.sampleRows,
          totalRows: data.totalRows,
        });
        setImportOptions(options);
        setPendingFile(file);
        setModalError(null);
        setMappingNotice(null);

        // Detect bank and apply preset
        const detectedBank = detectBank(data.headers);
        setSelectedBank(detectedBank);
        const autoMapping = applyBankPreset(detectedBank, data.headers);

        const requiredFields = ['date', 'amount', 'description'] as const;
        const preset = BANK_PRESETS[detectedBank];
        const needsSuggestion = requiredFields.filter((field) => {
          const aliases = preset?.mapping[field];
          const matches = aliases
            ? data.headers.filter((header) =>
                aliases.some(
                  (alias) =>
                    alias.trim().toLowerCase() === header.trim().toLowerCase()
                )
              )
            : data.headers.filter((header) => {
                const value = header.trim();
                if (field === 'date')
                  return /^(date|datum|booking date|transaction date|boekdatum|transactiedatum)$/i.test(
                    value
                  );
                if (field === 'amount')
                  return /^(amount(?:\s*\([^)]*\))?|bedrag(?:\s*\([^)]*\))?|waarde)$/i.test(
                    value
                  );
                return /^(name\s*\/\s*description|naam\s*\/\s*omschrijving|description|omschrijving|merchant|payee)$/i.test(
                  value
                );
              });

          if (matches.length === 1) {
            autoMapping[field] = matches[0];
            return false;
          }
          if (matches.length > 1) autoMapping[field] = '';
          return matches.length > 1 || !autoMapping[field];
        });

        if (getTypeSafeApiKey() && needsSuggestion.length > 0) {
          try {
            const suggestions = await suggestImportColumnMappings({
              headers: data.headers,
              sampleRows: data.sampleRows,
              fields: needsSuggestion,
            });
            if (!isCurrentRequest(requestId, parsingProfile)) return;
            for (const field of needsSuggestion) {
              const suggestion = suggestions[field];
              if (suggestion) autoMapping[field] = suggestion.header;
            }
            setMappingNotice(
              Object.keys(suggestions).length > 0
                ? t.import.jevMappingNotice
                : t.import.jevMappingUnavailable
            );
          } catch {
            if (!isCurrentRequest(requestId, parsingProfile)) return;
            setMappingNotice(t.import.jevMappingUnavailable);
          }
        }

        if (!isCurrentRequest(requestId, parsingProfile)) return;
        setColumnMapping(autoMapping);
        setShowMappingDialog(true);
      } catch (error) {
        if (!isCurrentRequest(requestId, parsingProfile)) return;
        setUploadError(
          error instanceof Error && error.message === 'currency'
            ? importText.unsupportedCurrency
            : t.import.parseFileError
        );
      } finally {
        if (isCurrentRequest(requestId, parsingProfile))
          setIsReadingFile(false);
      }
    },
    [
      workerParseCSV,
      resetWorker,
      detectBank,
      applyBankPreset,
      t.import,
      importText.unsupportedCurrency,
      activeProfileId,
      isCurrentRequest,
    ]
  );

  // Generic CSV import mutation
  const importGenericMutation = useMutation({
    mutationFn: ({
      file,
      mapping,
      bank,
      profileId,
      options,
      requestId,
    }: {
      file: File;
      mapping: ColumnMapping;
      bank: string;
      profileId: typeof activeProfileId;
      options: ImportOptions;
      requestId: number;
    }) =>
      (async () => {
        let prepared;
        try {
          const content = await file.text();
          if (!isCurrentRequest(requestId, profileId))
            throw new Error(importText.profileChanged);
          prepared = await workerPrepareCSV(content, mapping, options);
        } catch (error) {
          throw new Error(
            error instanceof Error && error.message === 'currency'
              ? importText.unsupportedCurrency
              : importText.invalid
          );
        }
        if (!isCurrentRequest(requestId, profileId))
          throw new Error(importText.profileChanged);
        return api.importGenericCSV(
          new File([prepared.csv], file.name, { type: 'text/csv' }),
          prepared.mapping,
          undefined,
          bank,
          (current, total) => {
            if (!isCurrentRequest(requestId, profileId)) return;
            // When we reach total/total, switch to finishing phase
            if (current === total) {
              setImportProgress({ phase: 'finishing' });
            } else {
              setImportProgress({ phase: 'progress', current, total });
            }
          }
        ) as Promise<GenericImportResult>;
      })(),
    onSuccess: (data, variables) => {
      if (!isCurrentRequest(variables.requestId, variables.profileId)) return;
      void queryClient.invalidateQueries({ queryKey: ['import-freshness'] });
      void queryClient.invalidateQueries({ queryKey: ['import-recovery'] });
      void queryClient.invalidateQueries({ queryKey: ['import-batches'] });
      setImportResults(data);
      setShowMappingDialog(false);
      setShowResultsDialog(true);
      setPendingFile(null);
      setCsvParseResult(null);
      setImportProgress(null);
      toast.success(
        t.import.importResultsDescription
          .replace('{imported}', String(data.imported))
          .replace(
            '{skipped}',
            String(data.duplicatesSkipped + data.parseErrors)
          )
      );
      queryClient.invalidateQueries({
        queryKey: ['import-history', activeProfileId],
      });
      queryClient.invalidateQueries({
        queryKey: ['dashboard', activeProfileId],
      });
      // New contacts and new names on shared IBANs
      void refreshContacts(queryClient, activeProfileId);
      queryClient.invalidateQueries({
        queryKey: ['accounts', activeProfileId],
      });
      // Invalidate date picker data so "all" and year selectors update
      queryClient.invalidateQueries({
        queryKey: ['min-max-dates', activeProfileId],
      });
      queryClient.invalidateQueries({
        queryKey: ['available-years', activeProfileId],
      });
      // Detect recurring patterns after import
      api
        .detectRecurringPatterns()
        .then(() => {
          queryClient.invalidateQueries({
            queryKey: ['recurring-patterns', activeProfileId],
          });
          queryClient.invalidateQueries({
            queryKey: ['recurring-stats', activeProfileId],
          });
        })
        .catch((err) =>
          console.error('Failed to detect recurring patterns:', err)
        );
      if (data.imported > 0) {
        autoCategorizeAfterImport();
      }
    },
    onError: (error: Error, variables) => {
      if (!isCurrentRequest(variables.requestId, variables.profileId)) return;
      console.error('Import error:', error);
      setModalError(t.import.importFailed);
      setImportProgress(null);
    },
  });

  // Preview CSV mutation (for ING bank imports)
  const previewMutation = useMutation({
    mutationFn: (file: File) => api.previewCSV(file) as Promise<PreviewResult>,
    onError: (error: Error) => {
      console.error('Import preview failed:', error);
      setUploadError(t.import.previewFailed);
    },
  });

  // Upload CSV mutation (for ING bank imports)
  const uploadMutation = useMutation({
    mutationFn: (file: File) =>
      api.uploadCSV(file, undefined, (current, total) => {
        // When we reach total/total, switch to finishing phase
        if (current === total) {
          setImportProgress({ phase: 'finishing' });
        } else {
          setImportProgress({ phase: 'progress', current, total });
        }
      }) as Promise<{
        importId: number;
        imported: number;
      }>,
    onSuccess: (data) => {
      queryClient.invalidateQueries({
        queryKey: ['import-history', activeProfileId],
      });
      queryClient.invalidateQueries({
        queryKey: ['dashboard', activeProfileId],
      });
      // New contacts and new names on shared IBANs
      void refreshContacts(queryClient, activeProfileId);
      queryClient.invalidateQueries({
        queryKey: ['accounts', activeProfileId],
      });
      // Detect recurring patterns after import
      api
        .detectRecurringPatterns()
        .then(() => {
          queryClient.invalidateQueries({
            queryKey: ['recurring-patterns', activeProfileId],
          });
          queryClient.invalidateQueries({
            queryKey: ['recurring-stats', activeProfileId],
          });
        })
        .catch((err) =>
          console.error('Failed to detect recurring patterns:', err)
        );
      if (data.imported > 0) {
        autoCategorizeAfterImport();
      }
    },
    onError: (error: Error) => {
      console.error('Import upload failed:', error);
      setUploadError(t.import.uploadFailed);
    },
  });

  // Create accounts mutation
  const createAccountsMutation = useMutation({
    mutationFn: (accounts: AccountInput[]) =>
      Promise.all(accounts.map((acc) => api.createAccount(acc))),
    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: ['accounts', activeProfileId],
      });
    },
    onError: (error: Error) => {
      console.error('Creating import accounts failed:', error);
      setUploadError(t.apiErrors.failedToCreateAccount);
    },
  });

  const onDrop = useCallback(
    (acceptedFiles: File[]) => {
      const file = acceptedFiles[0];
      if (file) {
        setUploadError(null);
        setImportResults(null);
        handleParseCSV(file);
      }
    },
    [handleParseCSV]
  );

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop,
    accept: {
      'text/csv': ['.csv'],
      'text/tab-separated-values': ['.tab', '.tsv'],
      'text/plain': ['.txt'],
    },
    maxFiles: 1,
  });

  const handleStartGenericImport = () => {
    if (pendingFile && isImportMappingComplete(columnMapping, importOptions)) {
      // Remove stars from mapping before sending
      const cleanMapping = Object.fromEntries(
        Object.entries(columnMapping).map(([key, value]) => [
          key,
          value ? value.replace('✨ ', '') : value,
        ])
      ) as ColumnMapping;

      setModalError(null);
      setImportProgress({ phase: 'analyzing' });
      importGenericMutation.mutate({
        file: pendingFile,
        mapping: cleanMapping,
        bank: selectedBank,
        profileId: activeProfileId,
        options: { ...importOptions },
        requestId: ++importRequestRef.current,
      });
    }
  };

  const isMappingComplete = useMemo(() => {
    return isImportMappingComplete(columnMapping, importOptions);
  }, [columnMapping, importOptions]);

  // Preview data with mapped columns
  const previewData = useMemo(() => {
    if (!csvParseResult || !isMappingComplete) return [];

    const cleanKey = (key: string) => (key ? key.replace('✨ ', '') : '');

    return csvParseResult.sampleRows.slice(0, 10).map((row) => {
      let normalized;
      try {
        normalized = normalizeImportRow(row, columnMapping, importOptions);
      } catch {
        return {
          date: '—',
          amount: '—',
          description: importText.invalid,
          iban: undefined,
          counterparty: undefined,
          balance: undefined,
        };
      }
      const amountValue = normalized.__fluxby_amount;
      return {
        date: formatDate(normalized.__fluxby_date),
        amount: amountValue,
        description: row[cleanKey(columnMapping.description)] || '-',
        iban: columnMapping.iban
          ? row[cleanKey(columnMapping.iban)]
          : undefined,
        counterparty: columnMapping.counterparty
          ? row[cleanKey(columnMapping.counterparty)]
          : undefined,
        balance: columnMapping.balance
          ? normalized.__fluxby_balance
          : undefined,
      };
    });
  }, [
    csvParseResult,
    columnMapping,
    isMappingComplete,
    importOptions,
    importText.invalid,
  ]);

  const isProcessing =
    previewMutation.isPending ||
    uploadMutation.isPending ||
    createAccountsMutation.isPending ||
    isReadingFile ||
    isWorkerProcessing ||
    importGenericMutation.isPending ||
    importProgress !== null;

  const getFieldLabel = (key: string) => {
    switch (key) {
      case 'date':
        return t.import.dateColumn;
      case 'amount':
        return t.import.amountColumn;
      case 'description':
        return t.import.descriptionColumn;
      case 'iban':
        return t.import.ibanColumn;
      case 'counterparty':
        return t.import.counterpartyColumn;
      case 'balance':
        return t.import.balanceColumn;
      case 'direction':
        return t.import.directionColumn;
      case 'paymentMethod':
        return t.import.paymentMethodColumn;
      case 'notes':
        return t.import.notesColumn;
      default:
        return key;
    }
  };

  const getErrorLabel = (error: string) => {
    switch (error) {
      case 'invalidDate':
        return t.import.invalidDate;
      case 'invalidAmount':
        return t.import.invalidAmount;
      case 'missingRequired':
        return t.import.missingRequired;
      case 'duplicate':
        return t.import.duplicate;
      default:
        return error;
    }
  };

  return (
    <div className='space-y-0 sm:space-y-6'>
      <PageHeader
        title={t.import.title}
        subtitle={t.import.subtitle}
        dataOnboarding='import-greeting'
      />

      {/* Generic CSV Mapping Dialog */}
      <Dialog
        open={showMappingDialog}
        onOpenChange={(open) => {
          // Prevent closing during import
          if (!open && importGenericMutation.isPending) return;
          if (!open) {
            importRequestRef.current++;
            resetWorker();
            setIsReadingFile(false);
          }
          setShowMappingDialog(open);
        }}
      >
        <DialogContent className='flex max-h-[90vh] max-w-4xl flex-col overflow-hidden'>
          <DialogHeader className='flex-shrink-0'>
            <DialogTitle>{t.import.mapHeaders}</DialogTitle>
            <DialogDescription>
              {t.import.mapHeadersDescription}
            </DialogDescription>
          </DialogHeader>

          <div className='flex-1 space-y-6 overflow-y-auto py-4'>
            {/* Modal Error Display */}
            {modalError && (
              <div className='rounded-lg border border-destructive/20 bg-destructive/10 p-4'>
                <div className='flex items-start gap-3'>
                  <AlertCircle className='mt-0.5 h-5 w-5 text-destructive' />
                  <div>
                    <p className='font-medium text-destructive'>
                      {t.import.importError}
                    </p>
                    <p className='mt-1 text-sm'>{modalError}</p>
                  </div>
                </div>
              </div>
            )}

            {/* Bank Selector - Show First */}
            <div className='space-y-3'>
              <label className='text-sm font-medium'>{t.import.bank}</label>
              <div className='grid grid-cols-2 gap-2 sm:grid-cols-3 md:grid-cols-5'>
                {DUTCH_BANKS.map((bank) => (
                  <button
                    key={bank.id}
                    type='button'
                    disabled={!bank.enabled || importGenericMutation.isPending}
                    aria-pressed={selectedBank === bank.id}
                    onClick={() => {
                      setSelectedBank(bank.id);
                      if (csvParseResult && bank.id !== 'generic') {
                        const newMapping = applyBankPreset(
                          bank.id,
                          csvParseResult.headers
                        );
                        setColumnMapping(newMapping);
                      }
                    }}
                    className={`flex flex-col items-center justify-center gap-1 rounded-lg border p-3 text-sm font-medium transition-colors ${
                      selectedBank === bank.id
                        ? 'border-primary bg-primary/10 text-primary'
                        : bank.enabled
                          ? 'border-border bg-background hover:border-primary/50 hover:bg-muted/50'
                          : 'cursor-not-allowed border-border/50 bg-muted/30 text-muted-foreground/50'
                    }`}
                  >
                    {bank.icon ? (
                      <span className='text-xl'>{bank.icon}</span>
                    ) : (
                      <Landmark className='h-5 w-5' />
                    )}
                    <span>
                      {bank.id === 'generic'
                        ? importText.genericBank
                        : bank.name}
                    </span>
                    {!bank.enabled && (
                      <span className='text-xs opacity-60'>
                        {t.common.comingSoon}
                      </span>
                    )}
                  </button>
                ))}
              </div>
            </div>

            {/* Review and edit mapped fields before importing. */}
            {mappingNotice && (
              <div className='rounded-md border border-purple-200 bg-purple-50 px-3 py-2 text-sm text-purple-900 dark:border-purple-900 dark:bg-purple-950 dark:text-purple-100'>
                {mappingNotice}
              </div>
            )}

            <>
              <h3 className='font-medium'>{t.import.requiredFields}</h3>
              <div className='grid gap-4 md:grid-cols-3'>
                {MAPPING_FIELDS.filter((f) => f.required).map((field) => (
                  <div key={field.key} className='space-y-2'>
                    <label className='text-sm font-medium'>
                      {getFieldLabel(field.key)}
                      {field.key !== 'amount' ||
                      (!importOptions.debitColumn &&
                        !importOptions.creditColumn)
                        ? ' *'
                        : ''}
                    </label>
                    <Select
                      disabled={importGenericMutation.isPending}
                      value={
                        columnMapping[field.key as keyof ColumnMapping] || ''
                      }
                      onValueChange={(v) =>
                        setColumnMapping((prev) => ({
                          ...prev,
                          [field.key]: v,
                        }))
                      }
                    >
                      <SelectTrigger aria-label={getFieldLabel(field.key)}>
                        <SelectValue placeholder={t.import.selectField} />
                      </SelectTrigger>
                      <SelectContent>
                        {csvParseResult?.headers.map((header) => (
                          <SelectItem key={header} value={header}>
                            {header}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                ))}
              </div>

              <h3 className='pt-4 font-medium'>{t.import.optionalFields}</h3>
              <div className='grid gap-4 md:grid-cols-3'>
                {MAPPING_FIELDS.filter((f) => !f.required).map((field) => (
                  <div key={field.key} className='space-y-2'>
                    <label className='text-sm font-medium'>
                      {getFieldLabel(field.key)}
                    </label>
                    <Select
                      disabled={importGenericMutation.isPending}
                      value={
                        columnMapping[field.key as keyof ColumnMapping] || ''
                      }
                      onValueChange={(v) =>
                        setColumnMapping((prev) => ({
                          ...prev,
                          [field.key]: v === 'none' ? undefined : v,
                        }))
                      }
                    >
                      <SelectTrigger aria-label={getFieldLabel(field.key)}>
                        <SelectValue placeholder={t.import.selectField} />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value='none'>
                          {t.import.notMapped}
                        </SelectItem>
                        {csvParseResult?.headers.map((header) => (
                          <SelectItem key={header} value={header}>
                            {header}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                ))}
              </div>
            </>

            <ImportOptionsPanel
              options={importOptions}
              onChange={changeImportOptions}
              headers={csvParseResult?.headers ?? []}
              mapping={columnMapping}
              bank={selectedBank}
              disabled={importGenericMutation.isPending}
              onApply={(mapping, options, bank) => {
                setColumnMapping(mapping);
                changeImportOptions(options);
                setSelectedBank(bank);
              }}
              onReparse={async () => {
                if (!pendingFile) return;
                const profileId = activeProfileId;
                const requestId = ++importRequestRef.current;
                resetWorker();
                setIsReadingFile(true);
                try {
                  const content = await pendingFile.text();
                  if (!isCurrentRequest(requestId, profileId)) return;
                  const parsed = await workerParseCSV(content, importOptions);
                  if (!isCurrentRequest(requestId, profileId)) return;
                  setCsvParseResult(parsed);
                  setModalError(null);
                } catch (error) {
                  if (!isCurrentRequest(requestId, profileId)) return;
                  setModalError(
                    error instanceof Error && error.message === 'currency'
                      ? importText.unsupportedCurrency
                      : importText.invalid
                  );
                } finally {
                  if (isCurrentRequest(requestId, profileId))
                    setIsReadingFile(false);
                }
              }}
            />

            {/* Preview - Show for all banks when mapping is complete and not importing */}
            {selectedBank && isMappingComplete && importProgress === null && (
              <div className='space-y-3'>
                <div className='flex items-center justify-between'>
                  <h3 className='font-medium'>{t.import.preview}</h3>
                  <TooltipProvider>
                    <Tooltip>
                      <TooltipTrigger asChild>
                        <Button
                          variant='ghost'
                          size='icon'
                          className='rounded-md'
                          aria-label={
                            showPreview
                              ? importText.hidePreview
                              : importText.showPreview
                          }
                          aria-expanded={showPreview}
                          onClick={() => setShowPreview(!showPreview)}
                        >
                          {showPreview ? (
                            <ChevronUp className='h-4 w-4' />
                          ) : (
                            <ChevronDown className='h-4 w-4' />
                          )}
                        </Button>
                      </TooltipTrigger>
                      <TooltipContent>
                        {showPreview
                          ? importText.hidePreview
                          : importText.showPreview}
                      </TooltipContent>
                    </Tooltip>
                  </TooltipProvider>
                </div>
                {showPreview && (
                  <div className='rounded-lg border'>
                    <div className='overflow-x-auto'>
                      <table className='min-w-full text-sm'>
                        <thead className='bg-muted/50'>
                          <tr>
                            <th className='px-4 py-2 text-left font-medium'>
                              {t.import.dateColumn}
                            </th>
                            <th className='px-4 py-2 text-right font-medium'>
                              {t.import.amountColumn}
                            </th>
                            <th className='px-4 py-2 text-left font-medium'>
                              {t.import.descriptionColumn}
                            </th>
                            {columnMapping.iban && (
                              <th className='px-4 py-2 text-left font-medium'>
                                {t.import.ibanColumn}
                              </th>
                            )}
                            {columnMapping.counterparty && (
                              <th className='px-4 py-2 text-left font-medium'>
                                {t.import.counterpartyColumn}
                              </th>
                            )}
                            {columnMapping.balance && (
                              <th className='px-4 py-2 text-right font-medium'>
                                {t.import.balanceColumn}
                              </th>
                            )}
                          </tr>
                        </thead>
                        <tbody>
                          {previewData.map((row, idx) => (
                            <tr key={idx} className='border-t border-muted/50'>
                              <td className='px-4 py-2'>{row.date}</td>
                              <td
                                className={`px-4 py-2 text-right font-mono ${
                                  row.amount.startsWith('-')
                                    ? 'text-red-600'
                                    : 'text-green-600'
                                }`}
                              >
                                <span className='privacy-blur'>
                                  {row.amount === '—' ? (
                                    '—'
                                  ) : (
                                    <Currency
                                      amount={Number(
                                        row.amount.replace(',', '.')
                                      )}
                                    />
                                  )}
                                </span>
                              </td>
                              <td className='max-w-xs truncate px-4 py-2'>
                                {row.description}
                              </td>
                              {columnMapping.iban && (
                                <td className='px-4 py-2 font-mono text-xs'>
                                  {row.iban}
                                </td>
                              )}
                              {columnMapping.counterparty && (
                                <td className='px-4 py-2 font-mono text-xs'>
                                  {row.counterparty}
                                </td>
                              )}
                              {columnMapping.balance && (
                                <td className='px-4 py-2 text-right font-mono'>
                                  <span className='privacy-blur'>
                                    {row.balance ? (
                                      <Currency
                                        amount={Number(
                                          row.balance.replace(',', '.')
                                        )}
                                      />
                                    ) : (
                                      '—'
                                    )}
                                  </span>
                                </td>
                              )}
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                    {csvParseResult && csvParseResult.totalRows > 10 && (
                      <div className='border-t px-4 py-2 text-sm text-muted-foreground'>
                        {t.import.andMore.replace(
                          '{count}',
                          (csvParseResult.totalRows - 10).toString()
                        )}
                      </div>
                    )}
                  </div>
                )}
              </div>
            )}

            {/* Loading state during import */}
            {importProgress !== null && (
              <div className='flex flex-col items-center justify-center gap-3 py-8'>
                <Loader2 className='h-10 w-10 animate-spin text-purple-600' />
                <div className='text-center'>
                  {importProgress.phase === 'analyzing' && (
                    <>
                      <p className='font-medium'>{t.import?.analyzingFile}</p>
                      <p className='mt-1 text-xs text-muted-foreground'>
                        {t.import?.analyzingFileDesc}
                      </p>
                    </>
                  )}
                  {importProgress.phase === 'progress' && (
                    <>
                      <p className='font-medium'>{t.import.importing}</p>
                      <p className='mt-1 text-sm font-bold text-purple-600 tabular-nums'>
                        {importProgress.current}/{importProgress.total}
                      </p>
                      <p className='text-xs text-muted-foreground'>
                        {t.import.savingToDatabase
                          .replace(
                            '{current}',
                            String(importProgress.current || 0)
                          )
                          .replace(
                            '{total}',
                            String(importProgress.total || 0)
                          )}
                      </p>
                    </>
                  )}
                  {importProgress.phase === 'finishing' && (
                    <>
                      <p className='font-medium'>{t.import?.finishingUp}</p>
                      <p className='mt-1 text-xs text-muted-foreground'>
                        {t.import?.finishingUpDesc}
                      </p>
                    </>
                  )}
                </div>
              </div>
            )}
          </div>

          <DialogFooter className='flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between'>
            <div className='flex items-center gap-2'>
              <ProfileAvatar
                name={activeProfile?.name}
                avatarUrl={activeProfile?.avatarUrl}
                size='md'
              />
              <div className='min-w-0 text-left'>
                <p className='truncate text-[10px] tracking-wider text-muted-foreground uppercase'>
                  {t.import?.importingTo}
                </p>
                <p className='truncate text-sm font-semibold'>
                  {activeProfile?.name}
                </p>
              </div>
            </div>

            <div className='flex w-full items-center justify-end gap-2 sm:w-auto'>
              <Button
                variant='outline'
                disabled={importGenericMutation.isPending}
                onClick={() => {
                  importRequestRef.current++;
                  resetWorker();
                  setIsReadingFile(false);
                  setShowMappingDialog(false);
                  setPendingFile(null);
                  setCsvParseResult(null);
                  setModalError(null);
                }}
                className='flex-1 sm:flex-none'
              >
                {t.common.cancel}
              </Button>
              <Button
                onClick={handleStartGenericImport}
                disabled={
                  !selectedBank ||
                  !isMappingComplete ||
                  importGenericMutation.isPending ||
                  isReadingFile ||
                  isWorkerProcessing
                }
                className='flex-1 sm:flex-none'
              >
                {importGenericMutation.isPending ? (
                  <>
                    <Loader2 className='mr-2 h-4 w-4 animate-spin' />
                    {t.import.importing}
                  </>
                ) : (
                  <>
                    {t.import.startImport}
                    <ArrowRight className='ml-2 h-4 w-4' />
                  </>
                )}
              </Button>
            </div>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      <ImportRecoveryPanel />

      {/* Import Results Dialog */}
      <Dialog open={showResultsDialog} onOpenChange={setShowResultsDialog}>
        <DialogContent className='max-h-[80vh] max-w-2xl overflow-y-auto'>
          <DialogHeader>
            <DialogTitle className='flex items-center gap-2'>
              <CheckCircle className='h-5 w-5 text-success' />
              {t.import.importResults}
            </DialogTitle>
            <DialogDescription>
              {importResults &&
                t.import.importResultsDescription
                  .replace('{imported}', importResults.imported.toString())
                  .replace(
                    '{skipped}',
                    (
                      importResults.duplicatesSkipped +
                      importResults.parseErrors
                    ).toString()
                  )}
            </DialogDescription>
          </DialogHeader>

          {importResults && (
            <div className='space-y-4 py-4'>
              <div className='grid grid-cols-2 gap-4 text-sm'>
                <div className='rounded-lg bg-muted/50 p-3'>
                  <div className='text-muted-foreground'>
                    {t.import.filename}
                  </div>
                  <div
                    className='truncate font-medium'
                    title={importResults.filename}
                  >
                    {importResults.filename}
                  </div>
                </div>
                <div className='rounded-lg bg-muted/50 p-3'>
                  <div className='text-muted-foreground'>
                    {t.import.totalInFile}
                  </div>
                  <div className='font-medium'>{importResults.totalInFile}</div>
                </div>
                <div className='rounded-lg bg-success/10 p-3'>
                  <div className='text-muted-foreground'>
                    {t.import.imported}
                  </div>
                  <div className='font-medium text-emerald-800 dark:text-emerald-200'>
                    {importResults.imported}
                  </div>
                </div>
                <div className='rounded-lg bg-amber-50 p-3 dark:bg-amber-900/20'>
                  <div className='text-muted-foreground'>
                    {t.import.duplicatesSkipped}
                  </div>
                  <div className='font-medium text-amber-600 dark:text-amber-400'>
                    {importResults.duplicatesSkipped}
                  </div>
                </div>
              </div>

              {/* Skipped Rows */}
              {importResults.skippedRows &&
                importResults.skippedRows.length > 0 && (
                  <div className='space-y-2'>
                    <button
                      className='flex items-center gap-2 text-sm font-medium text-muted-foreground hover:text-foreground'
                      onClick={() => setShowSkippedRows(!showSkippedRows)}
                    >
                      {showSkippedRows ? (
                        <ChevronUp className='h-4 w-4' />
                      ) : (
                        <ChevronDown className='h-4 w-4' />
                      )}
                      {t.import.skippedRows} ({importResults.skippedRows.length}
                      )
                    </button>

                    {showSkippedRows && (
                      <SkippedRowsTable
                        rows={importResults.skippedRows}
                        getErrorLabel={getErrorLabel}
                      />
                    )}
                  </div>
                )}
            </div>
          )}

          <DialogFooter>
            <Button onClick={() => setShowResultsDialog(false)}>
              {t.common.close}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Upload Area */}
      <div className=''>
        <Card
          className='card-hover rounded-none border-x-0 shadow-none sm:rounded-2xl sm:border-x sm:shadow-sm'
          data-onboarding='import-dropzone'
        >
          <CardHeader className='px-3 py-3 sm:px-6 sm:py-4'>
            <CardTitle className='text-base sm:text-lg'>
              {t.import.uploadCSV}
            </CardTitle>
            <CardDescription className='text-xs sm:text-sm'>
              {t.import.mapHeadersDescription}
            </CardDescription>
          </CardHeader>
          <CardContent className='px-3 pt-0 pb-3 sm:px-6 sm:pt-0 sm:pb-6'>
            <div
              {...getRootProps()}
              className={`cursor-pointer rounded-xl border-2 border-dashed p-6 text-center transition-colors duration-200 sm:p-12 ${
                isDragActive
                  ? 'border-primary bg-primary/5'
                  : 'border-border hover:border-primary/50'
              } ${isProcessing ? 'pointer-events-none opacity-50' : ''} `}
            >
              <input {...getInputProps({ 'aria-label': t.import.title })} />
              <div className='flex flex-col items-center gap-4'>
                {isReadingFile || isWorkerProcessing ? (
                  <>
                    <Loader2 className='h-12 w-12 animate-spin text-primary' />
                    <div className='w-full max-w-xs'>
                      <p className='mb-2 text-lg font-medium'>
                        {t.import.processingFile}
                      </p>
                      <Progress
                        value={parseProgress}
                        className='h-2'
                        aria-label={t.import.processingFile}
                      />
                      <p className='mt-2 text-sm text-muted-foreground'>
                        {t.import.processingDescription}
                      </p>
                    </div>
                  </>
                ) : isProcessing ? (
                  <>
                    <Loader2 className='h-12 w-12 animate-spin text-primary' />
                    <div>
                      <p className='text-lg font-medium'>
                        {t.import.processingFile}
                      </p>
                      <p className='mt-1 text-sm text-muted-foreground'>
                        {t.import.processingDescription}
                      </p>
                    </div>
                  </>
                ) : (
                  <>
                    <div className='flex h-16 w-16 items-center justify-center rounded-full bg-primary/10'>
                      <Upload className='h-8 w-8 text-primary' />
                    </div>
                    <div>
                      <p className='text-lg font-medium'>{t.import.dragDrop}</p>
                      <p className='mt-1 text-sm text-muted-foreground'>
                        {importText.supportedFiles}
                      </p>
                    </div>
                    <Button variant='outline'>{t.import.selectFile}</Button>
                  </>
                )}
              </div>
            </div>

            {/* Upload Error */}
            {uploadError && (
              <div className='mt-6 rounded-lg border border-destructive/20 bg-destructive/10 p-4'>
                <div className='flex items-start gap-3'>
                  <AlertCircle className='mt-0.5 h-5 w-5 text-destructive' />
                  <div>
                    <p className='font-medium text-destructive'>
                      {t.import.importError}
                    </p>
                    <p className='mt-1 text-sm'>{uploadError}</p>
                  </div>
                </div>
              </div>
            )}
          </CardContent>
        </Card>
      </div>

      {/* Import History */}
      <div className=''>
        <Card
          className='rounded-none border-x-0 shadow-none sm:rounded-2xl sm:border-x sm:shadow-sm'
          data-onboarding='import-history'
        >
          <CardHeader className='px-3 py-3 sm:px-6 sm:py-4'>
            <CardTitle className='text-base sm:text-lg'>
              {t.import.importHistory}
            </CardTitle>
            <CardDescription className='text-xs sm:text-sm'>
              {t.import.noHistory}
            </CardDescription>
          </CardHeader>
          <CardContent className='px-3 pt-0 pb-3 sm:px-6 sm:pt-0 sm:pb-6'>
            {historyLoading ? (
              <div className='py-8 text-center text-muted-foreground'>
                {t.common.loading}...
              </div>
            ) : history && history.length > 0 ? (
              <div className='space-y-3'>
                {history.map((item) => {
                  const hasSkippedRows =
                    (item.skippedRows && item.skippedRows.length > 0) ||
                    (item.duplicatesSkipped !== undefined &&
                      item.duplicatesSkipped > 0);
                  const totalSkipped =
                    (item.duplicatesSkipped || 0) + (item.parseErrors || 0);
                  return (
                    <HistoryCard
                      key={item.id}
                      item={item}
                      hasSkippedRows={hasSkippedRows}
                      totalSkipped={totalSkipped}
                      t={t}
                      getErrorLabel={getErrorLabel}
                    />
                  );
                })}
              </div>
            ) : (
              <EmptyState
                icon={History}
                title={t.import.noHistory}
                description={t.import.subtitle}
              />
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
