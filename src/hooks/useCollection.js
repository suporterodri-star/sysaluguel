import { useEffect, useState } from 'react';
import { collection, query, onSnapshot } from 'firebase/firestore';

export const useCollection = (collectionName) => {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const q = query(collection(db, collectionName));
    const unsubscribe = onSnapshot(
      q,
      (snapshot) => {...},
      (err) => setError(err) // Tratamento de erro
    );
    return unsubscribe;
  }, [collectionName]);

  return { data, loading, error };
};