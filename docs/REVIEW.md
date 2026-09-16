# Engineering review

## Validation

- Model checks cover URL validation, local host preservation, nonfinite/missing measurements, date conversion and summary precedence.
- Lint, TypeScript checking, Expo dependency compatibility and all 21 Expo Doctor checks pass.
- Web, Android and iOS exports pass, including native Hermes bundles. Native configuration resolves. A bundle is not an installed-device test.
- Chrome uses the real local AgapAI backend and MongoDB replica set with explicitly synthetic recordings. It verifies connection/token entry, all-device and filtered history, summary/sample views, advanced analysis, return navigation and chat with external AI disabled.
- Eighteen route/viewport captures at 390px, 320px and desktop have no document overflow or page exceptions. README images are real web-preview captures, not native-device screenshots or design mockups.
- Failure checks reject remote plain HTTP, show invalid-token errors, discard delayed responses from an old device filter, restore history when filters clear, and confirm that the token does not survive a page reload or appear in browser storage.
- One Impeccable source detector pass reported no findings. This is a mechanical result, not proof of native accessibility or visual quality. A bounded screenshot review caught header wrapping and navigation/copy issues.

## Repeatable checks

```sh
npm ci
npm test
npm run typecheck
npm run lint
npm run check
npx expo-doctor
npm run build:web
npx expo export --platform android --platform ios --output-dir dist-native --max-workers 2
```

Use the README setup and a private local backend for interaction checks. The backend synthetic demo writes demonstration recordings. Do not run recording-generation checks against somebody else's data.

## Review findings

| Pattern | Type | Occurrences | Files | Fix |
| --- | --- | --- | --- | --- |
| Localhost silently replaced with hosted service | Connection/privacy | API client | `src/services/api/client.ts` | Explicit validated URL, no hosted fallback, runtime-only bearer token |
| Null measurement formatted as number or charted as zero | Data presentation | Dashboard, chat, samples | Types, screens, chart component | Nullable contracts, finite formatting and chart gaps |
| Old filter responses and unbounded global caches | Request integrity | History, samples, detail and live hooks | `src/hooks` | Cancellation, request ownership, guarded pagination; removed global record caches |
| Session and device context could disagree | Chat integrity | Insights context loading | `src/hooks/useInsights.ts` | Read device ID from selected session; revision guards prevent old answers/history replacing new context |
| Duplicate stack screens after analysis | Navigation | Detail/analysis return flows | Stack screens | Return to existing routes with `popTo` |
| Clipped identifiers and decorative background circles | Layout | Shared shell/header | Common components | Shrinkable text, bounded reading width, removed ornamental circles |
| Unsupported encryption/AI claims and false date-range controls | Product truth | Analysis, headers, sample controls | Screens and shared components | Describe actual provider/data handling; sample-count labels; optional pacing and telemetry wording |
| Continuous loading indicator after completion | State | Analysis loading screen | `AdvancedAnalysisLoadingScreen.tsx` | Pending-only spinner and explicit result/error state |

Effects in request hooks intentionally publish asynchronous request/loading state. The narrow `set-state-in-effect` lint exception is documented in those hooks; other React rules remain enabled. Existing chart helpers not currently used by the active screens remain available, but are not represented as measured sleep-stage features.

## Acceptance limits

No Android SDK/emulator, Xcode, attached phone, physical ESP32, live hosted backend, paid AI request or store distribution was exercised. Native installation, safe-area behavior with a physical keyboard, screen-reader traversal and hardware telemetry require follow-up acceptance on actual devices.

The backend uses a shared trusted-client token. This app does not add multi-user authentication or isolate users on a shared server. Runtime connection changes and app reloads clear client context; chat history lives on the configured backend. Clearing the view is not server deletion.

Date filters apply to loaded history pages, and sample selectors apply to loaded sample rows. Dashboard aggregates are limited by the backend's available daily window. These are explicit scope limits, not simulated data-fill features.

Before any release, configure the intended API address, TLS, backend authentication/CORS, application identifiers and platform signing. Keep all tokens out of public Expo variables and the client bundle. No release or deployment is performed by these checks.

## Empty streaming summaries

The companion types accept null amplitude/noise metrics for zero-sample recordings and the optional echoed start request ID. The existing finite-value formatter renders these as unavailable rather than zero. This aligns the client with the backend optional-sensor contract without changing the original visual design.
