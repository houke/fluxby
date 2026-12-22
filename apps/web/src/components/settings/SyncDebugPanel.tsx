/**
 * Sync Debug Panel
 * Hidden debug view for testing PeerJS connectivity
 * Access via Settings > Sync > Triple-click on "Device Sync" title
 */
import { useState, useEffect, useCallback } from 'react';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { ScrollArea } from '@/components/ui/scroll-area';
import {
  Wifi,
  WifiOff,
  RefreshCw,
  Trash2,
  Download,
  AlertCircle,
} from 'lucide-react';
import { useSync } from '@/contexts/SyncContext';
import {
  getSyncLogger,
  type SyncLogEntry,
  type SyncLogLevel,
} from '@fluxby/core';
import { cn } from '@/lib/utils';
import { useLanguage } from '@/contexts/LanguageContext';

interface SyncDebugPanelProps {
  onClose?: () => void;
}

export function SyncDebugPanel({ onClose }: SyncDebugPanelProps) {
  const { t } = useLanguage();
  const copy = t.syncDebug;
  const {
    deviceId,
    deviceName,
    isInitialized,
    isConnecting,
    pairingCode,
    generateNewPairingCode,
    pairedDevices,
    lastError,
    retryInitialization,
  } = useSync();

  const [logEntries, setLogEntries] = useState<SyncLogEntry[]>([]);
  const [autoRefresh, setAutoRefresh] = useState(true);
  const [filterLevel, setFilterLevel] = useState<SyncLogLevel | 'all'>('all');

  const logger = getSyncLogger();

  // Refresh logs
  const refreshLogs = useCallback(() => {
    const entries = logger.getEntries();
    setLogEntries([...entries].reverse());
  }, [logger]);

  // Auto-refresh logs
  useEffect(() => {
    refreshLogs();
    if (autoRefresh) {
      const interval = setInterval(refreshLogs, 1000);
      return () => clearInterval(interval);
    }
  }, [autoRefresh, refreshLogs]);

  // Clear logs
  const clearLogs = useCallback(() => {
    logger.clear();
    refreshLogs();
  }, [logger, refreshLogs]);

  // Export logs
  const exportLogs = useCallback(() => {
    const data = logger.export();
    const blob = new Blob([data], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `fluxby-sync-logs-${Date.now()}.json`;
    a.click();
    URL.revokeObjectURL(url);
  }, [logger]);

  // Filter logs
  const filteredLogs = logEntries.filter(
    (entry) => filterLevel === 'all' || entry.level === filterLevel
  );

  // Get log stats
  const stats = logger.getStats();

  return (
    <Card className='border-orange-500'>
      <CardHeader className='pb-2'>
        <div className='flex items-center justify-between'>
          <div>
            <CardTitle className='text-orange-700 dark:text-orange-400'>
              {copy.title}
            </CardTitle>
            <CardDescription>
              {copy.description} {'{peerId}:{6-char-code}'}
            </CardDescription>
          </div>
          {onClose && (
            <Button variant='ghost' size='sm' onClick={onClose}>
              {copy.close}
            </Button>
          )}
        </div>
      </CardHeader>
      <CardContent className='space-y-4'>
        {/* Connection Status */}
        <div className='rounded-lg bg-gray-50 p-3 dark:bg-gray-900'>
          <h4 className='mb-2 text-sm font-medium'>{copy.connectionStatus}</h4>
          <div className='grid grid-cols-2 gap-2 text-sm'>
            <div className='flex items-center gap-2'>
              <span className='text-muted-foreground'>{copy.status}:</span>
              {isInitialized ? (
                <Badge variant='default' className='bg-green-600'>
                  <Wifi className='mr-1 h-3 w-3' /> {copy.connected}
                </Badge>
              ) : (
                <Badge variant='destructive'>
                  <WifiOff className='mr-1 h-3 w-3' /> {copy.disconnected}
                </Badge>
              )}
            </div>
            <div className='flex items-center gap-2'>
              <span className='text-muted-foreground'>{copy.deviceId}:</span>
              <code className='text-xs'>{deviceId.slice(0, 8)}...</code>
            </div>
            <div className='flex items-center gap-2'>
              <span className='text-muted-foreground'>{copy.deviceName}:</span>
              <span>{deviceName}</span>
            </div>
            <div className='flex items-center gap-2'>
              <span className='text-muted-foreground'>{copy.paired}:</span>
              <span>
                {pairedDevices.length} {copy.devices}
              </span>
            </div>
          </div>
          {lastError && (
            <div className='mt-2 flex items-center gap-2 text-red-600'>
              <AlertCircle className='h-4 w-4' />
              <span className='text-sm'>{lastError.message}</span>
            </div>
          )}
          <div className='mt-2 flex gap-2'>
            <Button
              variant='outline'
              size='sm'
              onClick={retryInitialization}
              disabled={isInitialized}
            >
              <RefreshCw className='mr-1 h-3 w-3' />
              {copy.retryInit}
            </Button>
            <Button
              variant='outline'
              size='sm'
              onClick={() => void generateNewPairingCode()}
              disabled={isConnecting}
            >
              {copy.generateCode}
            </Button>
            {pairingCode && (
              <code className='flex items-center rounded bg-gray-200 px-2 text-xs dark:bg-gray-800'>
                {pairingCode}
              </code>
            )}
          </div>
        </div>

        {/* Log Stats */}
        <div className='flex items-center gap-2 text-xs'>
          <Badge variant='secondary'>
            {stats.totalEntries} {copy.entries}
          </Badge>
          <Badge variant='outline' className='text-red-600'>
            {stats.errorCount} {copy.errors}
          </Badge>
          <Badge variant='outline' className='text-yellow-600'>
            {stats.warningCount} {copy.warnings}
          </Badge>
          <div className='flex-1' />
          <Button
            variant='ghost'
            size='sm'
            onClick={() => setAutoRefresh(!autoRefresh)}
            className={cn(autoRefresh && 'text-green-600')}
          >
            <RefreshCw
              className={cn('mr-1 h-3 w-3', autoRefresh && 'animate-spin')}
            />
            {copy.auto}
          </Button>
          <Button variant='ghost' size='sm' onClick={exportLogs}>
            <Download className='mr-1 h-3 w-3' />
            {copy.export}
          </Button>
          <Button variant='ghost' size='sm' onClick={clearLogs}>
            <Trash2 className='mr-1 h-3 w-3' />
            {copy.clear}
          </Button>
        </div>

        {/* Log Filter */}
        <div className='flex gap-1'>
          {(['all', 'debug', 'info', 'warn', 'error'] as const).map((level) => (
            <Button
              key={level}
              variant={filterLevel === level ? 'default' : 'outline'}
              size='sm'
              onClick={() => setFilterLevel(level)}
              className='text-xs'
            >
              {copy[level]}
            </Button>
          ))}
        </div>

        {/* Log Entries */}
        <ScrollArea className='h-64 rounded-lg border'>
          <div className='space-y-1 p-2'>
            {filteredLogs.length === 0 ? (
              <div className='p-4 text-center text-sm text-muted-foreground'>
                {copy.noLogEntries}
              </div>
            ) : (
              filteredLogs.map((entry, i) => (
                <div
                  key={`${entry.timestamp}-${i}`}
                  className={cn(
                    'rounded px-2 py-1 font-mono text-xs',
                    entry.level === 'error' &&
                      'bg-red-50 text-red-700 dark:bg-red-950 dark:text-red-300',
                    entry.level === 'warn' &&
                      'bg-yellow-50 text-yellow-700 dark:bg-yellow-950 dark:text-yellow-300',
                    entry.level === 'info' &&
                      'bg-blue-50 text-blue-700 dark:bg-blue-950 dark:text-blue-300',
                    entry.level === 'debug' &&
                      'bg-gray-50 text-gray-600 dark:bg-gray-900 dark:text-gray-400'
                  )}
                >
                  <span className='text-muted-foreground'>
                    {new Date(entry.timestamp)
                      .toISOString()
                      .split('T')[1]
                      .slice(0, 12)}
                  </span>{' '}
                  <span
                    className={cn(
                      'font-semibold',
                      entry.event.startsWith('peer:') && 'text-purple-600',
                      entry.event.startsWith('connection:') && 'text-blue-600',
                      entry.event.startsWith('heartbeat:') && 'text-green-600',
                      entry.event.startsWith('sync:') && 'text-pink-600'
                    )}
                  >
                    [{entry.event}]
                  </span>{' '}
                  {entry.peerId && (
                    <span className='text-muted-foreground'>
                      [{entry.peerId.slice(0, 8)}...]
                    </span>
                  )}{' '}
                  {entry.message}
                  {entry.data && (
                    <span className='text-muted-foreground'>
                      {' '}
                      {JSON.stringify(entry.data)}
                    </span>
                  )}
                </div>
              ))
            )}
          </div>
        </ScrollArea>

        {/* Paired Devices */}
        {pairedDevices.length > 0 && (
          <div className='rounded-lg bg-gray-50 p-3 dark:bg-gray-900'>
            <h4 className='mb-2 text-sm font-medium'>{copy.pairedDevices}</h4>
            <div className='space-y-2'>
              {pairedDevices.map((device) => (
                <div
                  key={device.id}
                  className='flex items-center justify-between text-sm'
                >
                  <div className='flex items-center gap-2'>
                    <div
                      className={cn(
                        'h-2 w-2 rounded-full',
                        device.isConnected ? 'bg-green-500' : 'bg-gray-300'
                      )}
                    />
                    <span>{device.name}</span>
                    <code className='text-xs text-muted-foreground'>
                      {device.peerId.slice(0, 12)}...
                    </code>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </CardContent>
    </Card>
  );
}
