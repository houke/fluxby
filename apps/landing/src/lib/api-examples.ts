/**
 * Every request and answer shown in the API guides. They live here, and not in
 * the pages, so tests/api/docs-examples.test.ts can send each request to the
 * real API and compare the answer with the one we document.
 */
export interface ApiExample {
  /** Shown as a comment above the code. */
  comment: string;
  method: 'GET' | 'POST' | 'PATCH' | 'DELETE';
  path: string;
  query?: Record<string, string>;
  body?: unknown;
  /** Extra form fields of a CSV upload; the file itself is added to the code. */
  form?: Record<string, string>;
  status?: number;
  response: unknown;
}

const transaction = {
  id: '812',
  date: '2026-11-15',
  amount: -45.5,
  type: 'expense',
  description: 'Weekly groceries',
  merchantName: 'Albert Heijn',
  accountId: '1',
  opposingAccountIban: 'NL20INGB0001234567',
  opposingAccountName: 'Albert Heijn 1234',
  categoryId: '94',
  notes: null,
  paymentMethod: 'pin',
  rawData: null,
  importHash: '5f2c8a1e',
  createdAt: '2026-11-16 08:30:00',
  paymentProvider: null,
  addressBookId: '23',
};

const pattern = {
  id: 'b7d1c1f0-6a0e-4a53-9d3a-0c7f3a4b5d6e',
  opposingIban: 'NL91ABNA0417164300',
  merchantName: 'netflix',
  patternType: 'monthly',
  avgAmount: -13.99,
  lastAmount: -13.99,
  lastDate: '2026-11-15',
  nextExpectedDate: '2026-12-15',
  isActive: true,
  isConfirmed: true,
  isDismissed: false,
  isVariable: false,
  transactionCount: 8,
  profileId: 1,
  createdAt: '2026-11-16 08:30:00',
};

export const API_EXAMPLES = {
  accountsList: {
    comment: 'List all accounts',
    method: 'GET',
    path: '/api/accounts',
    response: {
      success: true,
      data: [
        {
          id: '1',
          iban: 'NL91ABNA0417164300',
          name: 'Checking account',
          type: 'checking',
          bank: 'ing',
          currentBalance: 2450.75,
          createdAt: '2026-01-15 10:30:00',
        },
      ],
    },
  },
  accountsCreate: {
    comment: 'Create a new account',
    method: 'POST',
    path: '/api/accounts',
    body: {
      iban: 'NL91ABNA0417164300',
      name: 'Checking account',
      type: 'checking',
    },
    status: 201,
    response: { success: true, data: { id: 3 } },
  },
  transactionsList: {
    comment: 'List transactions with filters',
    method: 'GET',
    path: '/api/transactions',
    query: {
      startDate: '2026-01-01',
      endDate: '2026-12-31',
      type: 'expense',
      limit: '50',
      offset: '0',
    },
    response: {
      success: true,
      data: [transaction],
      total: 156,
      limit: 50,
      offset: 0,
    },
  },
  transactionsCreate: {
    comment: 'Create a transaction',
    method: 'POST',
    path: '/api/transactions',
    body: {
      date: '2026-11-15',
      amount: -45.5,
      type: 'expense',
      accountId: 1,
      description: 'Weekly groceries',
      merchantName: 'Albert Heijn',
    },
    status: 201,
    response: { success: true, id: 812 },
  },
  transactionsUpdate: {
    comment: 'Change the category and notes of a transaction',
    method: 'PATCH',
    path: '/api/transactions/1',
    body: { categoryId: 94, notes: 'Weekly grocery shopping' },
    response: { success: true },
  },
  categoriesList: {
    comment: 'List all categories with their number of transactions',
    method: 'GET',
    path: '/api/categories',
    query: { withCounts: 'true' },
    response: {
      success: true,
      data: [
        {
          id: '94',
          name: 'Supermarket',
          parentId: '88',
          icon: '🛒',
          color: '#34D399',
          description: 'Groceries and household items.',
          createdAt: '2026-01-15 10:30:00',
          transactionCount: 45,
          totalExpenses: -1250.5,
        },
      ],
    },
  },
  categoriesCreate: {
    comment: 'Create a new category',
    method: 'POST',
    path: '/api/categories',
    body: { name: 'Entertainment', color: '#8b5cf6', icon: '🎬' },
    status: 201,
    response: { success: true, data: { id: 131 } },
  },
  categoriesCreateRule: {
    comment: 'Assign a category to every matching transaction',
    method: 'POST',
    path: '/api/categories/rules',
    body: { pattern: 'albert heijn|jumbo', categoryId: 94, priority: 10 },
    status: 201,
    response: {
      success: true,
      data: { id: 12, applied: { updated: 38, processed: 120 } },
    },
  },
  budgetsList: {
    comment: 'List all budgets with the spending in one month',
    method: 'GET',
    path: '/api/budgets',
    query: { month: '2026-11' },
    response: {
      success: true,
      data: [
        {
          id: '1',
          categoryId: '94',
          amount: 400,
          period: 'monthly',
          startDate: null,
          endDate: null,
          createdAt: '2026-01-15 10:30:00',
          spent: 285.5,
          remaining: 114.5,
          percentage: 71.375,
          categoryName: 'Supermarket',
          categoryColor: '#34D399',
        },
      ],
    },
  },
  budgetsCreate: {
    comment: 'Create a new budget',
    method: 'POST',
    path: '/api/budgets',
    body: { categoryId: 94, amount: 400, period: 'monthly' },
    status: 201,
    response: { success: true, data: { id: 6 } },
  },
  analyticsDashboard: {
    comment: 'Get the dashboard figures for a period',
    method: 'GET',
    path: '/api/analytics/dashboard',
    query: { startDate: '2026-11-01', endDate: '2026-11-30' },
    response: {
      success: true,
      data: {
        totalBalance: 2139.75,
        totalIncome: 5420.5,
        totalExpenses: 3280.75,
        totalTransfers: 250,
        transferToSavings: 250,
        transferFromSavings: 0,
        netSavingsTransfer: 250,
        savingsRate: 4.61,
        transactionCount: 156,
        monthlyData: [
          {
            month: '2026-11',
            income: 5420.5,
            expenses: 3280.75,
            balance: 2139.75,
          },
        ],
        categoryBreakdown: [
          {
            categoryId: '94',
            categoryName: 'Supermarket',
            color: '#34D399',
            icon: '🛒',
            amount: 850,
            percentage: 25.9,
            transactionCount: 12,
          },
        ],
        recentTransactions: [transaction],
      },
    },
  },
  analyticsMonthly: {
    comment: 'Get income and expenses per month',
    method: 'GET',
    path: '/api/analytics/monthly',
    query: { startDate: '2026-10-01', endDate: '2026-11-30' },
    response: {
      success: true,
      data: [
        { month: '2026-10', income: 5120, expenses: 2950, balance: 2170 },
        {
          month: '2026-11',
          income: 5420.5,
          expenses: 3280.75,
          balance: 4309.75,
        },
      ],
    },
  },
  analyticsCategories: {
    comment: 'Get the spending per category',
    method: 'GET',
    path: '/api/analytics/categories',
    query: { startDate: '2026-11-01', endDate: '2026-11-30' },
    response: {
      success: true,
      data: [
        {
          categoryId: '94',
          categoryName: 'Supermarket',
          color: '#34D399',
          icon: '🛒',
          amount: 850,
          percentage: 25.9,
          transactionCount: 12,
        },
      ],
    },
  },
  importPreview: {
    comment: 'Preview a CSV file before importing it',
    method: 'POST',
    path: '/api/import/preview',
    form: { bank: 'ing' },
    response: {
      success: true,
      data: {
        totalTransactions: 45,
        preview: [
          {
            datum: '20261115',
            naamOmschrijving: 'Albert Heijn 1234',
            rekening: 'NL91INGB0123456789',
            tegenrekening: '',
            code: 'BA',
            afBij: 'Af',
            bedrag: '45,50',
            mutatiesoort: 'Betaalautomaat',
            mededelingen: 'Pasvolgnr: 001',
            saldoNaMutatie: '954,50',
            tag: '',
          },
        ],
        existingAccounts: [],
        newAccounts: [
          {
            iban: 'NL91INGB0123456789',
            suggestedName: 'ING Rekening 6789',
            suggestedType: 'checking',
          },
        ],
        uniqueIbans: ['NL91INGB0123456789'],
      },
    },
  },
  importCsv: {
    comment: 'Import a CSV file',
    method: 'POST',
    path: '/api/import/csv',
    form: { bank: 'ing' },
    response: {
      success: true,
      data: {
        importId: 5,
        filename: 'ing.csv',
        bank: 'ing',
        totalInFile: 45,
        imported: 42,
        skippedExisting: 3,
        skippedInFile: 0,
        skippedTotal: 3,
        accountId: 1,
        iban: 'NL91INGB0123456789',
      },
    },
  },
  importHistory: {
    comment: 'Get the import history',
    method: 'GET',
    path: '/api/import/history',
    response: {
      success: true,
      data: [
        {
          id: 5,
          filename: 'ing.csv',
          bank: 'ing',
          importedAt: '2026-11-16 08:30:00',
          transactionCount: 42,
          status: 'completed',
          skippedRows: [],
          duplicatesSkipped: 0,
          parseErrors: 0,
        },
      ],
    },
  },
  contactsList: {
    comment: 'List all address book contacts',
    method: 'GET',
    path: '/api/addressbook',
    response: {
      success: true,
      data: [
        {
          id: 23,
          iban: 'NL20INGB0001234567',
          name: 'Albert Heijn',
          description: 'Supermarket',
          notes: null,
          createdAt: '2026-01-15 10:30:00',
          originalName: null,
          ibans: ['NL20INGB0001234567'],
          isMerged: false,
          transactionCount: 45,
          totalIncome: 0,
          totalExpenses: 1250.5,
          netAmount: -1250.5,
          lastTransactionDate: '2026-11-15',
          knownProviderName: null,
        },
      ],
    },
  },
  contactsCreate: {
    comment: 'Create a new contact',
    method: 'POST',
    path: '/api/addressbook',
    body: {
      iban: 'NL18RABO0123459876',
      name: 'Corner bakery',
      description: 'Bakery',
      notes: 'Fresh bread on Saturday',
    },
    status: 201,
    response: {
      success: true,
      data: {
        id: 51,
        iban: 'NL18RABO0123459876',
        name: 'Corner bakery',
        description: 'Bakery',
        notes: 'Fresh bread on Saturday',
        createdAt: '2026-11-16 08:30:00',
        originalName: null,
        ibans: ['NL18RABO0123459876'],
        isMerged: false,
      },
      merged: false,
    },
  },
  contactsCleanupRule: {
    comment: 'Remove a text from all names',
    method: 'POST',
    path: '/api/addressbook/cleanup-rules',
    body: { pattern: 'SEPA OVERBOEKING' },
    status: 201,
    response: {
      success: true,
      data: {
        id: 6,
        pattern: 'SEPA OVERBOEKING',
        addressBookUpdated: 2,
        transactionsUpdated: 14,
      },
    },
  },
  contactsSharedIban: {
    comment: 'Mark an IBAN as shared by several merchants',
    method: 'POST',
    path: '/api/addressbook/shared-ibans',
    body: { iban: 'NL02ABNA0123456789', providerName: 'iDEAL Payments' },
    status: 201,
    response: { success: true, message: 'IBAN marked as shared' },
  },
  contactsMerge: {
    comment: 'Merge contacts; the first one is kept',
    method: 'POST',
    path: '/api/addressbook/merge',
    body: { contactIds: [1, 2], name: 'Albert Heijn' },
    response: {
      success: true,
      data: { primaryId: 1, mergedCount: 1, ibansAdded: 1 },
    },
  },
  recurringList: {
    comment: 'List all detected recurring patterns',
    method: 'GET',
    path: '/api/recurring',
    response: { success: true, data: [pattern] },
  },
  recurringStats: {
    comment: 'Get the subscription totals',
    method: 'GET',
    path: '/api/recurring/stats',
    response: {
      success: true,
      data: {
        totalMonthlySpend: -95.47,
        activeSubscriptions: 6,
        confirmedSubscriptions: 4,
        pendingConfirmation: 2,
      },
    },
  },
  recurringCalendar: {
    comment: 'Get the expected payments in a period',
    method: 'GET',
    path: '/api/recurring/calendar',
    query: { startDate: '2027-01-01', endDate: '2027-01-31' },
    response: {
      success: true,
      data: [
        {
          id: pattern.id,
          date: '2027-01-14',
          merchantName: 'netflix',
          expectedAmount: -13.99,
          patternType: 'monthly',
          isConfirmed: true,
        },
      ],
    },
  },
  recurringDetect: {
    comment: 'Search the transactions for recurring payments',
    method: 'POST',
    path: '/api/recurring/detect',
    response: { success: true, data: { detected: 3, updated: 2 } },
  },
  recurringConfirm: {
    comment: 'Confirm a pattern as a real subscription',
    method: 'POST',
    path: `/api/recurring/${pattern.id}/confirm`,
    response: { success: true },
  },
  recurringDismiss: {
    comment: 'Dismiss a pattern that is not a subscription',
    method: 'POST',
    path: `/api/recurring/${pattern.id}/dismiss`,
    response: { success: true },
  },
  errorValidation: {
    comment: 'A date in the wrong format',
    method: 'POST',
    path: '/api/transactions',
    body: { accountId: 1, date: '15-11-2026', amount: -24.8, type: 'expense' },
    status: 400,
    response: {
      success: false,
      error: 'Validation failed',
      details: [
        {
          field: 'date',
          message: 'Date must be in YYYY-MM-DD format',
        },
        { field: 'date', message: 'Invalid date' },
      ],
    },
  },
  errorNotFound: {
    comment: 'A transaction that does not exist',
    method: 'GET',
    path: '/api/transactions/999999',
    status: 404,
    response: { success: false, error: 'Transaction not found' },
  },
  errorUnknownProfile: {
    comment: 'A profile that does not exist',
    method: 'GET',
    path: '/api/profiles/999999',
    status: 404,
    response: { success: false, error: 'Profile not found' },
  },
} satisfies Record<string, ApiExample>;

export type ApiExampleName = keyof typeof API_EXAMPLES;

/** The path including its query parameters. */
export function exampleUrl(example: ApiExample): string {
  const query = new URLSearchParams(example.query).toString();
  return example.path + (query ? `?${query}` : '');
}

/** JavaScript that sends the request. */
export function requestCode(example: ApiExample): string {
  const { comment, method, body, form } = example;
  const lines = [`// ${comment}`];
  if (form) {
    lines.push(
      'const form = new FormData();',
      "form.append('file', csvFile);",
      ...Object.entries(form).map(
        ([key, value]) => `form.append('${key}', '${value}');`
      )
    );
  }
  lines.push(
    `const response = await fetch('http://localhost:3001${exampleUrl(example)}', {`
  );
  if (method !== 'GET') lines.push(`  method: '${method}',`);
  if (body) {
    const json = JSON.stringify(body, null, 2)
      .replace(/"(\w+)":/g, '$1:')
      .replace(/"/g, "'")
      .replace(/\n/g, '\n  ');
    lines.push(
      "  headers: { 'X-Profile-ID': '1', 'Content-Type': 'application/json' },",
      `  body: JSON.stringify(${json})`
    );
  } else {
    lines.push(
      `  headers: { 'X-Profile-ID': '1' }${form ? ',' : ''}`,
      ...(form ? ['  body: form'] : [])
    );
  }
  lines.push('});', 'const result = await response.json();');
  return lines.join('\n');
}

/** The documented answer, with its status when that is not 200. */
export function responseCode(example: ApiExample): string {
  const json = JSON.stringify(example.response, null, 2);
  const status = example.status ?? 200;
  return status === 200 ? json : `// Status: ${status}\n${json}`;
}
