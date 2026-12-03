import { useEffect } from 'react';

// Browser warning when the page is closed or reloaded while a save is pending or running
export default function useUnsavedWarning(saveStatus) {
  const busy = saveStatus === 'pending' || saveStatus === 'saving';
  useEffect(() => {
    if (!busy) return;
    const warn = (e) => { e.preventDefault(); e.returnValue = ''; };
    window.addEventListener('beforeunload', warn);
    return () => window.removeEventListener('beforeunload', warn);
  }, [busy]);
}
