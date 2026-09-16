/* eslint-disable react-hooks/set-state-in-effect -- These effects subscribe to asynchronous API work and publish loading/request state. */
import {useCallback, useEffect, useRef, useState} from 'react';
import {toAppError} from '../services/api/errors';
import type {AppError} from '../types/api';

type Page<T> = {items: T[]; total: number};
/** A refresh supersedes pagination; an older request cannot replace a new filter. */
export function usePagedResource<T>(fetchPage: (skip: number, signal: AbortSignal) => Promise<Page<T>>) {
  const [items, setItems] = useState<T[]>([]);
  const [total, setTotal] = useState(0);
  const [isLoading, setLoading] = useState(true);
  const [isLoadingMore, setLoadingMore] = useState(false);
  const [error, setError] = useState<AppError | null>(null);
  const request = useRef<AbortController | null>(null);
  const offset = useRef(0);
  const exhausted = useRef(false);
  const [hasMore, setHasMore] = useState(false);
  const run = useCallback(async (append: boolean) => {
    if (append && (request.current || exhausted.current)) return;
    request.current?.abort();
    const controller = new AbortController(); request.current = controller;
    if (append) setLoadingMore(true);
    else { setLoading(true); setLoadingMore(false); setItems([]); setTotal(0); offset.current = 0; exhausted.current = false; }
    setError(null);
    try {
      const page = await fetchPage(append ? offset.current : 0, controller.signal);
      if (controller.signal.aborted) return;
      offset.current += page.items.length;
      exhausted.current = page.items.length === 0 || offset.current >= page.total;
      setItems(current => append ? [...current, ...page.items] : page.items);
      setTotal(page.total); setHasMore(!exhausted.current);
    } catch (err) { if (!controller.signal.aborted) setError(toAppError(err)); }
    finally { if (request.current === controller) { request.current = null; setLoading(false); setLoadingMore(false); } }
  }, [fetchPage]);
  const refresh = useCallback(() => run(false), [run]);
  const loadMore = useCallback(() => run(true), [run]);
  useEffect(() => { void refresh(); return () => { request.current?.abort(); request.current = null; }; }, [refresh]);
  return {items,total,isLoading,isLoadingMore,error,refresh,loadMore,hasMore};
}
