# AgapAI Mobile

A companion app for exploring recordings from the AgapAI sensor project. It connects an Expo/React Native interface to the separate FastAPI backend: recorded measurements, session history, live counters, contextual explanations and follow-up questions are kept in one place.

The project was built to make bedside telemetry easier to inspect beyond the device display. It is a software prototype, not a sleep-stage monitor or diagnostic tool. Sound amplitude and device thresholds do not establish snoring severity or a medical risk level.

![AgapAI dashboard with synthetic local recordings](docs/images/home.png)

## What you can do

- Browse all recordings, or filter history by a device ID.
- Open a session's summary, live counters, paged samples and recorded explanations.
- Compare available breathing and sound measurements without turning missing values into zeros.
- Add optional context for an advanced analysis, then inspect the result.
- Ask follow-up questions using the selected recording and return to stored conversation history.
- Connect to your own backend from Profile. Access tokens stay in memory and are never bundled into the app.

The mobile app reads recordings; your hardware or the backend's synthetic demo creates them. It does not record microphone audio or control your ESP32.

## Run locally

Use Node.js 22.13 or newer and npm.

```sh
npm ci
```

Copy the example configuration:

```powershell
Copy-Item .env.example .env
```

On macOS/Linux, use `cp .env.example .env`.

Start your own copy of **AgapAI-Backend** using its README. That repository includes a MongoDB replica-set setup and a synthetic recording command, so you can explore this app without sensors or an AI key. Its default address is **http://127.0.0.1:10000**.

For the browser preview, include `http://localhost:8081` and `http://127.0.0.1:8081` in the backend's `CORS_ORIGINS`, then start the app:

```sh
npm run web
```

Open the address printed by Expo. If your backend uses another address or requires `API_TOKEN`, open **Profile**, enter the backend URL and token, then choose **Connect to backend**. An incorrect token displays an access error; no alternate hosted service is contacted.

The address from `.env` is the starting default. A connection entered in Profile lasts until the app closes. Reconnecting clears the selected session and loaded views to avoid mixing records from different servers. Never put a secret in an `EXPO_PUBLIC_` variable: those values are part of the client bundle.

### Phone or emulator

```sh
npm start
```

Use a compatible Expo client or a development build for the SDK version in `package.json`. The browser preview is the quickest way to try the project without native tooling.

- iOS simulator: your computer's loopback address usually works.
- Android emulator: use `http://10.0.2.2:10000` for a backend on the host computer.
- Physical phone: use your computer's reachable LAN address. Configure the backend host, access token and firewall for your trusted local network. The phone's `localhost` is the phone itself.
- Remote backend: use HTTPS. Plain HTTP is accepted only for local development addresses.

## Explore a recording

![Session history](docs/images/history.png)

1. Run the backend's `python -m scripts.demo` command, or collect a real device session.
2. Refresh **Home**. The example recording uses the device ID `synthetic-demo`.
3. Open **History**. Leave the device filter blank to see all devices, or enter an exact device ID. The time filter applies to loaded records; load more to inspect older pages.
4. Select a recording to open **Overview**, **Live**, **Samples** or **Insights**. Ended recordings do not keep polling live counters.
5. Under **Samples**, the 120/500/1200 controls select how many loaded samples to plot. They do not represent days or weeks.
6. Open **Advanced Analysis** to add context, or **Open Insight Chat** to ask about the selected recording.

![A recording's measurements and summary](docs/images/session.png)

Charts keep missing measurements as gaps. Values are device estimates or raw units as labeled. The dashboard can show only the daily aggregates returned by the backend; selecting a month does not create missing historical data.

## Explanations and privacy

The backend can answer with local rules when optional AI is disabled. When you enable an external AI provider on the backend, selected recording context and notes may be sent there and incur charges. The app distinguishes a local-rule answer from a provider-generated answer.

Questions are stored with the selected session on your configured backend. **Clear view** empties the current chat display; it does not delete that server history. The connection token is retained only in app memory. No backend token is saved in the repository or browser storage.

![Questions grounded in a synthetic recording](docs/images/insights.png)

The backend currently uses a shared trusted-client token, not individual user accounts. Use this app with your own backend and recordings. Profile is a connection/settings page, not an identity or account-management system.

## How it is built

Expo and React Native share the interface across Android, iOS and web. React Navigation manages the five main tabs and recording-detail flows. NativeWind provides the existing navy visual theme, and React Native SVG renders measurement charts.

`src/screens` contains the user flows, `src/components` contains shared controls and charts, and `src/services/api` translates the backend's responses into typed app values. Request hooks manage loading, cancellation and pagination. Switching filters invalidates older requests so a slow response cannot replace a newer selection.

To adapt the project, start with the API configuration and the types in `src/types`. Keep measured values, absent data and generated text separate. The existing logo and visual identity are retained; motion responds to presses and navigation and respects reduced-motion preferences.

## Screens

All screenshots use synthetic local recordings, never real patient or household data.

### Start
| Home | Sample recordings |
| --- | --- |
| <img src="docs/images/home.png" width="260" alt="Home dashboard with synthetic recordings"> | <img src="docs/images/samples.png" width="260" alt="List of sample recordings to explore"> |

### Review a recording
| History | Session detail |
| --- | --- |
| <img src="docs/images/history.png" width="260" alt="Session history filtered by device"> | <img src="docs/images/session.png" width="260" alt="A recording's measurements and summary"> |

### Questions and settings
| Insights | Profile and backend connection |
| --- | --- |
| <img src="docs/images/insights.png" width="260" alt="Questions grounded in a synthetic recording"> | <img src="docs/images/profile.png" width="260" alt="Profile screen for connecting to your own backend"> |
