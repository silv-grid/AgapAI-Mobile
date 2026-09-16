import {create} from "axios";
import { normalizeApiBaseUrl } from "./connection";

let configurationError: Error | null = null;
let initialUrl = process.env.EXPO_PUBLIC_API_BASE_URL || "http://127.0.0.1:10000";
try {initialUrl = normalizeApiBaseUrl(initialUrl);} catch(error) {configurationError = error as Error;}
export const apiClient = create({
  baseURL: initialUrl,
  timeout: 30000,
  headers: { "Content-Type": "application/json" },
});

apiClient.interceptors.request.use(config => {if (configurationError) throw configurationError; return config;});

/** Credentials are entered at runtime and retained only until the app closes. */
export function setApiConnection(url: string, token: string) {
  const baseURL = normalizeApiBaseUrl(url);
  if (/[\r\n]/.test(token)) throw new Error("The token must be a single line.");
  configurationError = null;
  apiClient.defaults.baseURL = baseURL;
  if (token.trim()) apiClient.defaults.headers.common.Authorization = `Bearer ${token.trim()}`;
  else delete apiClient.defaults.headers.common.Authorization;
}

export function getApiBaseUrl() { return apiClient.defaults.baseURL ?? ""; }
