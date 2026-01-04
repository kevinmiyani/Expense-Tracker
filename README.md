# Expense Tracker

## Project Overview
- **Purpose**: Expense Tracker is a full-stack personal finance platform that helps individuals and households capture income, categorize spending, and reconcile shared liabilities.
- **Problem Solved**: It removes manual spreadsheets and fragmented wallets by offering a single, auditable ledger with real-time updates across devices.
- **Target Users**: Students, professionals, families, and small business owners who want to monitor budgets, manage shared expenses, and settle dues with peers.
- **High-Level Workflow**:
  1. A mobile client signs users in with Google and requests the latest wallets, transactions, and shared balances.
  2. The frontend calls Express REST endpoints for CRUD operations while listening to Socket.IO events for live changes.
  3. The backend validates JWT tokens, persists updates to MongoDB, and emits socket events so every device stays in sync.
  4. Optional share links and app-update endpoints keep deployments and friend lists coordinated.

## Tech Stack
### Frontend
- React Native 0.80 with javascript support
- Redux Toolkit + `redux-persist` for state and cache
- React Navigation (stack and bottom-tabs) and styled helpers for layout
- Axios for REST, Socket.IO client for realtime, and native modules (Google Sign-In, biometrics, ads)

### Backend
- Node.js >= 18 with Express 4.19
- JWT-based auth middleware
- REST endpoints mounted under `/api`, plus `/share` redirect helpers
- Socket.IO for realtime wallet, balance, and transaction notifications
- Nodemailer for email hooks and MongoDB document modeling via Mongoose

### Database
- MongoDB (recommended Atlas) managed through Mongoose schemas for users, wallets, transactions, and transaction requests.
- Indexed document relations (users ↔ wallets ↔ transactions) maintain integrity for shared ledgers.

### Tools & Services
- Git for version control
- Render (backend deployment described below)
- Google Play listing and companion site for the released mobile app: see the Public Releases section
- Native tooling: Android SDK, Xcode, Metro, and Hermes-friendly build tools

## Architecture Overview
- **Frontend ↔ Backend**: The React Native app uses Axios + Authorization headers to hit Express `/api` routes and Socket.IO namespaces (via `src/api/socket.js`) for push updates.
- **REST API Architecture**: Resources follow RESTful verbs and include `/user`, `/wallet`, `/transaction`, `/transaction-request`, `/balance`, and `/app-update`. JWT middleware guards every state-changing route.
- **Authentication & Authorization Flow**: Clients obtain a Google credential (email + profile) and POST `/api/user/login`. The backend creates/updates a user, issues a JWT, and the token is required for `/wallet`, `/transaction`, `/balance`, and `/transaction-request` routes via the `Authorization: Bearer` header.
- **Data Flow**: User actions update controllers (`transactionsController`, `walletsController`, etc.), which mutate MongoDB via Mongoose models, emit Socket.IO events through the shared `req.io`, and return normalized responses parsed by `src/api/helper.js`.

## Public Releases
- [Expense Tracker on Google Play](https://play.google.com/store/apps/details?id=com.arthsetu.expensetracker) (Android distribution with ads and Wallet syncing)
- [Expense Tracker web companion](https://expense-tracker-arth-setu.vercel.app/)

## Frontend Overview
- Purpose: provide a feature-rich, cross-platform mobile experience for logging income/expense entries, managing wallets, resolving shared balances, and viewing reports.
- Type: React Native mobile application targeting Android and iOS with reusable components, helpers, and native plugin integrations.

## Frontend Tech Stack
- UI framework: React Native with functional components and hooks.
- State management: Redux Toolkit slices (Authentication, Wallets, Transactions, Friends, Graph filters) combined with `redux-persist`.
- Navigation: React Navigation stack + bottom-tab navigators orchestrated via `navigation/NavigationHandler.js`.
- Styling: centralized helper styles (`helpers/styles.js`), responsive layout utilities, and native-safe area handling.

## Frontend Folder Structure
- `src/screens/` – screen-level containers organized by feature (Home, Wallets, Friends, Settings, etc.).
- `src/components/` – reusable UI controls, modal sheets, transaction cards, ad wrappers, and QR utilities.
- `src/redux/` – slices grouped by domain plus `store.js` and root reducer wiring.
- `src/api/` – Axios helpers, Socket.IO helpers, and endpoint definitions to keep networking isolated.
- `src/hooks/` – custom hooks for authentication, security checks, calendar integrations, and cloud uploads.
- `src/helpers/` – shared colors, fonts, validators, strings, and utility functions.

## Frontend Features
- **Authentication**: Google Sign-In handshake for onboarding, identity persistence via async storage, logout/account deletion flows.
- **API Integration**: Axios services (transactions, wallet CRUD, balance summaries) with `parseApiResponse` and `headers` helpers for consistent responses and authorization.
- **State Management**: Redux Toolkit slices handle wallet data, transactions, graphs, transaction requests, and friend lists with persisted storage.
- **Error Handling**: Centralized toast helpers (e.g., `helpers/helper.js`) surface API errors and fallback messages; offline/network states detected via `@react-native-community/netinfo`.
- **Performance Optimizations**: Memoized selectors, `redux-persist` caching, limited pagination (`limit=15`), socket subscriptions for incremental updates, and background ads managed separately.

## Frontend Setup & Installation
- **Prerequisites**: Node >= 18, Yarn or npm, React Native CLI, Android Studio (SDK + emulator), Xcode (macOS + iOS simulator), and configured Google Firebase/Sign-In credentials.
- **Environment Variables**:
  ```env
  APP_BACKEND_DOMAIN_URL=https://api.example.com
  ```
- **Installation Steps**:
  ```bash
  cd Expense-Tracker-FE
  npm install
  npx pod-install ios
  ```
- **Running Locally**:
  - `npm run start` (launch Metro bundler)
  - `npm run android` (build & launch on Android device/emulator)
  - `npm run ios` (build & launch on iOS simulator)

## Frontend Scripts
- `npm run android` – compiles JavaScript bundle and native modules for an attached Android device/emulator.
- `npm run ios` – compiles Objective-C/Swift bridge and launches the app in the iOS simulator.
- `npm run start` – runs Metro bundler with client logging for local development.
- `npm run lint` – runs ESLint across the React Native project.
- `npm run test` – executes Jest test suites.

## Backend Overview
- Purpose: expose secure REST APIs, enforce authentication, persist finance data, emit realtime updates, and support shareable links.
- Core Responsibilities: user management, wallet/transaction CRUD, transaction-request workflows, balance summaries, mail notifications, app-version management, and socket channels for immediate UI updates.

## Backend Tech Stack
- Runtime & framework: Node.js 18+ with Express 4.19, `http` server wrapper, and Socket.IO v4.7.
- Database: MongoDB via Mongoose models (`Users`, `Wallets`, `Transactions`, `TransactionRequests`).
- Authentication strategy: JWT tokens created in `config/jwt.js`, validated in middleware applied to critical routes.
- ORM/query handling: Mongoose schemas plus `populate`/`findByIdAndUpdate` for relational data, with error handling centralized in controllers.
- Security & validation: JWT middleware, `active` flags for soft deletes, controlled route access, and optional mail notifications configured through `nodemailer`.

## Backend Folder Structure
- `src/controllers/` – business logic for wallets, transactions, shares, balances, app updates, and mailing.
- `src/routes/` – Express routers grouped by resource with `jwtMiddleware` guard for protected routes.
- `src/models/` – Mongoose definitions for every entity.
- `src/database/db.js` – MongoDB connection helper (`process.env.DATABASE_URL`).
- `src/config/` – environment helper (`env.js`) and JWT helpers (`jwt.js`).
- `src/socket/` – Socket.IO initialization shared through requests.
- `src/mail/` – email templates and helpers.

## API Design
- Routes follow RESTful verbs under `/api`.
  - `POST /api/user/login` – Google login + user creation & JWT issuance.
  - `GET /api/wallet/user` – list wallets for authenticated user.
  - `POST /api/transaction/create` – add transactions (including splits/settlements).
  - `PATCH /api/transaction/:id` – update a single transaction.
  - `GET /api/balance` – aggregated balance per user, supported by realtime socket events.
- Socket events broadcast to rooms (`wallet-create`, `transaction-changes`, `balance-change`, etc.) so clients only fetch deltas.
- Additional resources:
  - `/share/:id` redirects to app links for each OS.
  - `/api/app-update` accepts force-update payloads for client enforcement.

## Authentication & Authorization
- **Login/Signup Flow**: FE posts Google profile to `/api/user/login`. The backend either creates a new MongoDB user + default cash wallet or updates the profile, then returns `token` + `data`.
- **Token-Based Auth**: JWT created via `jwt.sign` and stored client-side. Protected routes require `Authorization: Bearer <token>`; middleware verifies and attaches `req.data`.
- **Role-Based Access**: Not currently enforced, but `active` flags gate profile visibility and future roles can be added to the user schema.

## Backend Setup & Installation
- **Prerequisites**: Node 18+, npm, MongoDB Atlas/cluster, and optional SMTP credentials.
- **Environment Variables**:
  ```env
  PORT=3000
  DATABASE_URL=mongodb+srv://<user>:<pass>@cluster.mongodb.net/expense-tracker
  JWT_SECRET_KEY=some-super-secret
  SENDEE_MAIL_ID=no-reply@example.com
  SENDEE_MAIL_PASS=mail-password
  ```
- **Installation Steps**:
  ```bash
  cd Expense-Tracker-Backend
  npm install
  npm run serve        # nodemon for local development
  npm run start        # production
  ```
- **Running Locally**: Ensure MongoDB is reachable and `DATABASE_URL` matches. The server responds on `/api`, `/share`, and static `.well-known`.

## Database Design
- **Database Type**: Document store (MongoDB) with Mongoose ODM.
- **Key Entities**:
  - `Users` – stores identity, profile image, unique ID (`USEXP`), friend references, and active flag.
  - `Wallets` – links to users, balances, icons, and type (cash/funds).
  - `Transactions` – captures income/expense metadata, split participants, source/destination wallets, and linked requests.
  - `TransactionRequests` – represents pending or settlement requests between friends with statuses and amounts.
- **Relationships**: `Users` ↔ `Wallets` (one-to-many), `Transactions` referencing `Wallets` and `Users`, and transaction splits referencing other users/requests for transparency.

## Environment Variables
- **Frontend Example**
  ```env
  APP_BACKEND_DOMAIN_URL=https://api.yourdomain.com
  ```
- **Backend Example**
  ```env
  PORT=3000
  DATABASE_URL=mongodb+srv://<user>:<pass>@cluster.mongodb.net/expense-tracker
  JWT_SECRET_KEY=super-secret-key
  SENDEE_MAIL_ID=mailer@example.com
  SENDEE_MAIL_PASS=secure-mail-password
  ```

## Deployment
- **Frontend Deployment**:
  1. Build release bundle via Xcode/Android Studio.
  2. Publish the signed APK/AAB to Google Play or use App Center for distribution.
  3. Keep `APP_BACKEND_DOMAIN_URL` pointed at the live API.
- **Backend Deployment**:
  1. Deploy `Expense-Tracker-Backend` to Vercel (see `vercel.json`), supplying the environment variables above.
  2. The deployment exposes `/api` and `/share` endpoints and should connect to the production MongoDB cluster.
  3. Point `APP_BACKEND_DOMAIN_URL` in the frontend to the Vercel URL for production traffic.

## Security Considerations
- JWT tokens are signed with a server-side secret and required on protected routes.
- Nodemailer credentials and database URLs stay in environment variables; never commit `.env` files.
- Input validation occurs in controllers (e.g., wallet IDs, transaction splits), and Mongo IDs are verified before queries.
- Socket rooms are isolated per user ID to avoid cross-talk between clients.

## Future Improvements
- Add role-based permissions (admin, read-only)
- Automate invite workflows with QR sharing and deep links from `shareController`.
- Improve telemetry/reporting for budgeting trends.
- Validate transactions and requests through server-side schemas or TypeScript definitions.


