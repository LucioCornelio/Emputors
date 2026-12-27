import { useEffect, useState } from 'react';

// Loads public/leat12.json (built by data_builder/leat12/build_leat12.py)
export function useLeat12Data() {
  const [db, setDb] = useState(null);
  const [err, setErr] = useState(null);
  useEffect(() => { fetch('/leat12.json').then((r) => r.json()).then(setDb).catch((e) => setErr(String(e))); }, []);
  return { db, err };
}

