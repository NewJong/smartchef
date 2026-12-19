import { useEffect, useState } from 'react';

const RESULT_VISIBLE_MS = 1500;

type Status = 'idle' | 'pending' | 'done' | 'failed';

export function useAsyncAction(
  action: () => Promise<unknown>,
  errorMessage: string,
) {
  const [status, setStatus] = useState<Status>('idle');

  useEffect(() => {
    if (status !== 'done' && status !== 'failed') return;
    const timer = setTimeout(() => setStatus('idle'), RESULT_VISIBLE_MS);
    return () => clearTimeout(timer);
  }, [status]);

  const run = async () => {
    setStatus('pending');
    try {
      await action();
      setStatus('done');
    } catch (error) {
      console.error(errorMessage, error);
      setStatus('failed');
    }
  };

  return { status, run };
}
