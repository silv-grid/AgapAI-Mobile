/* eslint-disable react-hooks/set-state-in-effect -- These effects subscribe to asynchronous API work and publish loading/request state. */
import { useCallback, useEffect, useRef, useState } from "react";
import { toAppError } from "../services/api/errors";
import { getSessionSummary } from "../services/api/sessionService";
import type { AppError } from "../types/api";
import type { SessionSummary } from "../types/session";



export type UseSessionDetailResult = {
  session: SessionSummary | null;
  isLoading: boolean;
  error: AppError | null;
  refresh: () => Promise<void>;
};

export function useSessionDetail(
  sessionId: string | null | undefined,
): UseSessionDetailResult {
  const [session, setSession] = useState<SessionSummary | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<AppError | null>(null);

  const request = useRef<AbortController | null>(null);
  const refresh = useCallback(async () => {
    request.current?.abort();
    const controller = new AbortController(); request.current = controller;
    if (!sessionId) {
      setSession(null);
      setError({ message: "No session selected." });
      setIsLoading(false);
      return;
    }

    setIsLoading(true);
    setError(null);

    try {
      const response = await getSessionSummary(sessionId, {signal:controller.signal});
      if (controller.signal.aborted) return;
      setSession(response);
    } catch (err) {
      if (controller.signal.aborted) return;
      setError(toAppError(err));
      setSession(null);
    } finally {
      if (!controller.signal.aborted) setIsLoading(false);
    }
  }, [sessionId]);

  useEffect(() => {
    void refresh();
    return () => request.current?.abort();
  }, [refresh]);

  return {
    session,
    isLoading,
    error,
    refresh,
  };
}
