import {useCallback} from 'react';
import {getSessionSamples} from '../services/api/sessionService';
import {usePagedResource} from './usePagedResource';
export function useSessionSamples(sessionId: string | null | undefined, options: {pageSize?: number} = {}) {
  const pageSize = Math.min(2000,Math.max(1,options.pageSize ?? 200));
  const fetchPage = useCallback(async (skip: number, signal: AbortSignal) => {
    if (!sessionId) return {items:[],total:0};
    const result = await getSessionSamples(sessionId,{limit:pageSize,skip},{signal});
    return {items:result.samples,total:result.total};
  },[pageSize,sessionId]);
  const {items,...state} = usePagedResource(fetchPage);
  return {...state,samples:items};
}
