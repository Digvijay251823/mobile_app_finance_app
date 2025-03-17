import { useEffect, useRef } from 'react';
import { useStore } from 'react-redux';

export function useLatestSelector<TSelected>(selector: (state: any) => TSelected) {
  const store = useStore();
  const latestRef = useRef<TSelected>(selector(store.getState()));
  useEffect(() => {
    const unsubscribe = store.subscribe(() => {
      const nextValue = selector(store.getState());
      latestRef.current = nextValue;
    });

    return unsubscribe;
  }, [store]);

  return latestRef;
}
