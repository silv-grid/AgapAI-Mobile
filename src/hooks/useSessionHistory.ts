import {useCallback, useState} from 'react';
import {getDeviceSessions, getSessions, getSessionSummary} from '../services/api/sessionService';
import {usePagedResource} from './usePagedResource';
export function useSessionHistory(options: {pageSize?: number; defaultDeviceId?: string} = {}) {
  const pageSize = options.pageSize ?? 8;
  const [deviceFilter, setDeviceFilter] = useState(options.defaultDeviceId?.trim() || process.env.EXPO_PUBLIC_DEFAULT_DEVICE_ID?.trim() || '');
  const fetchPage = useCallback(async (skip: number, signal: AbortSignal) => {
    if (deviceFilter.trim()) {
      const result = await getDeviceSessions(deviceFilter.trim(), {limit:pageSize, skip}, {signal});
      return {items:result.sessions,total:result.total};
    }
    const result = await getSessions({limit:pageSize,skip}, {signal});
    const summaries = await Promise.all(result.sessions.map(item => getSessionSummary(item.session_id, {signal})));
    return {items:summaries,total:result.total};
  }, [deviceFilter,pageSize]);
  const {items,...state} = usePagedResource(fetchPage);
  return {...state,sessions:items,deviceFilter,setDeviceFilter};
}
