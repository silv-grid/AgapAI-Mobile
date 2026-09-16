/* eslint-disable react-hooks/set-state-in-effect -- These effects subscribe to asynchronous API work and publish loading/request state. */
import {useCallback,useEffect,useRef,useState} from 'react';
import {getSessionLiveStatus} from '../services/api/sessionService';
import {toAppError} from '../services/api/errors';
import type {SessionLiveStatus} from '../types/session';
import type {AppError} from '../types/api';
export function useSessionLive(sessionId: string | null | undefined, options: {enabled?:boolean;pollIntervalMs?:number} = {}) {
  const enabled=options.enabled ?? true, interval=options.pollIntervalMs ?? 5000;
  const [live,setLive]=useState<SessionLiveStatus | null>(null);
  const [isLoading,setLoading]=useState(false);
  const [error,setError]=useState<AppError | null>(null);
  const request=useRef<AbortController | null>(null);
  const refresh=useCallback(async()=>{
    if(!sessionId || !enabled || request.current)return;
    const controller=new AbortController();request.current=controller;setLoading(true);setError(null);
    try {const data=await getSessionLiveStatus(sessionId,{signal:controller.signal});if(!controller.signal.aborted)setLive(data);}
    catch(err){if(!controller.signal.aborted)setError(toAppError(err));}
    finally{if(request.current===controller){request.current=null;setLoading(false);}}
  },[sessionId,enabled]);
  useEffect(()=>{
    setLive(null);setLoading(false);setError(null);
    if(!enabled || !sessionId)return;
    void refresh();const timer=setInterval(()=>void refresh(),interval);
    return()=>{clearInterval(timer);request.current?.abort();request.current=null;};
  },[enabled,sessionId,interval,refresh]);
  return {live,isLoading,error,refresh};
}
