/** An IndexedDB without databases: opening one reports that it is new. */
export function emptyIndexedDb() {
  return {
    open: () => {
      const request = {
        transaction: { abort: () => undefined },
        onupgradeneeded: undefined as
          ((event: { oldVersion: number }) => void) | undefined,
        onerror: undefined as (() => void) | undefined,
      };
      queueMicrotask(() => {
        request.onupgradeneeded?.({ oldVersion: 0 });
        request.onerror?.();
      });
      return request;
    },
  };
}
