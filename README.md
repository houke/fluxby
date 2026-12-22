# 💰 Fluxby - Financial Dashboard

A modern, local-first application for visualizing and analyzing your bank data. Upload CSV exports from your bank and instantly gain insights into your finances.

![1.png](apps/screenshots/1.png)

## ✨ Features

### 💼 Financial Management

- **📊 Unified Dashboard** - Income, expenses, and rolling balance at a glance.
- **📈 Advanced Analytics** - Interactive trend charts, category breakdowns, and period-over-period comparisons.
- **🔮 Balance Forecasting** - Predictive analytics to estimate end-of-month balances based on historical patterns.
- **📁 Smart CSV Import** - Native support for ING, manual mapping for other banks, and Web Worker-powered deduplication.
- **🏷️ Auto-Categorization** - Rule-based engine and intelligent merchant suggestions.
- **💸 Budget Tracking** - Progressive category-level budgets with real-time feedback.
- **📅 Subscription Manager** - Detect recurring patterns, track upcoming payments, and alert on price changes.
- **🐷 Savings Insights** - Dedicated tracking for savings contributions and realized savings rates.
- **📇 Intelligent Address Book** - Manage contacts, detect shared IBANs, and standardize merchant names.

### 🛠️ Platform & Security

- **🔒 100% Local-First** - Data is encrypted and stored on-device (OPFS/SQLite); no personal data ever touches a server.
- **🔐 Multi-Profile Support** - Seamlessly switch between Personal, Business, Shared, and Investing profiles.
- **⚡ Spotlight Search** - Global command palette (`Cmd+K`) for rapid navigation and actions.
- **🛡️ Security Suite** - PBKDF2-hashed passcode protection, auto-lock on idle, and secure local sessions.
- **📱 True PWA** - Installable web app with full offline capabilities.
- **🖥️ Native Desktop** - High-performance apps for macOS, Windows, and Linux via Tauri 2.0.

## 🚀 Quick Start

### Requirements

- Node.js 22 or higher
- npm 10 or higher

### Installation

```bash
# Clone the repository
git clone https://github.com/houke/fluxby.git
cd fluxby

# Install dependencies
npm install

# Start the application
npm run dev
```

The application is now available at:

- **Web App:** https://fluxby.local:5177/app/ (local-first, uses browser OPFS storage)
- **Landing Page:** https://fluxby.local:5177/
- **API (for developers only):** http://localhost:3001

> **Note:** The web app uses **OPFS (Origin Private File System)** for local-first storage. No backend server is required - the API is only for developers who want to build custom interfaces.

## 📂 Project Structure

```
fluxby/
├── apps/
│   ├── api/           # Express.js backend (optional, for developers building custom interfaces)
│   ├── web/           # React PWA frontend (uses OPFS for local-first storage)
│   ├── landing/       # Marketing & docs landing page
│   └── tauri/         # Tauri desktop app wrapper
│
└── packages/
    ├── shared/        # Shared types & utilities
    ├── database/      # Universal SQLite layer (OPFS/Tauri/Node)
    └── core/          # Business logic (CSV parsing, analytics)
```

## 🏠 Architecture

### Local-First Design

Fluxby is designed to work entirely in your browser without any server:

- **Web App**: Uses SQLite WASM with OPFS storage - your data stays in your browser
- **Desktop App (Tauri)**: Uses local SQLite storage
- **No Backend Required**: The app works offline and can be hosted on GitHub Pages
- **API Server**: Optional, only for developers building custom integrations

## 📖 Usage

### CSV Import

1. Go to the **Import** page
2. Select your bank (currently only ING supported)
3. Drag your CSV file to the upload field or click to select
4. Transactions are automatically processed and categorized

**Note:**

- Transactions before the current month are only imported once
- When importing data for the current month, existing entries for that month are first deleted

**Unsupported Banks:**

If your bank is not in the supported list, use the **Manual Import** option. This allows you to manually map CSV columns to the required fields (date, amount, description, etc.) for importing your transactions.

### Dashboard

The dashboard shows:

- Total balance across all accounts
- Income and expenses for the current month
- Chart with monthly trends
- Distribution by category
- Recent transactions

### Transactions

- View all transactions in a clear table
- Filter by period, category, or search term
- Sort by date, amount, or description
- Manually adjust categories

### Analytics

- Detailed charts and statistics
- Compare periods
- View spending patterns by category
- Identify trends

### Budgets

- Set budgets per category
- Track your progress throughout the month
- Receive visual feedback when exceeded

### Categories

- Create and manage transaction categories
- Set up automatic categorization rules
- Organize your expenses and income
- View spending breakdown by category

### Address Book

- Manage contacts and payees
- Add notes and details for recurring transactions
- Filter transactions by contact
- Keep track of payment recipients

## 🏦 Supported Banks

| Bank     | Status       |
| -------- | ------------ |
| ING      | ✅ Supported |
| Rabobank | 🔜 Planned   |
| Knab     | 🔜 Planned   |
| ASN      | 🔜 Planned   |

## 🛠️ Technical Stack

### Frontend

- React 19
- TypeScript
- Vite 6
- Tailwind CSS
- Recharts for charts
- TanStack Query & Table

### Backend

- Express.js
- TypeScript
- SQLite (better-sqlite3)
- Multer for file uploads
- PapaParse for CSV parsing

### Desktop (Tauri)

- Tauri 2.0
- Rust backend
- Native file dialogs
- Cross-platform (Windows, macOS, Linux)

### Local-First Architecture

- **SQLite WASM** - Database runs in browser/Tauri
- **OPFS Storage** - Persistent storage in browser sandbox
- **Password Protection** - App locks on idle, password required to unlock
- **Peer-to-Peer Sync** - Device pairing via WebRTC; paired devices reconnect automatically

## 🔒 Security Model

Fluxby uses a **Local-First** security model:

1. **Password Protection** - App locks on idle or browser close
2. **PBKDF2 Hashing** - Password verified via secure hash (100k iterations)
3. **Local Storage** - All data stays in your browser's OPFS sandbox
4. **Auto-Lock** - Session cleared on tab close or idle timeout

Your data never leaves your device.

## 📝 Scripts

```bash
# Start full local dev (API + Landing + Web app)
npm run dev:all

# Start only the local API server (developer tool)
npm run dev:api

# Start only the Web app's Vite server (internal port 5178)
# Use this for Tauri or direct web-app development.
# This is not the normal browser entry point when using `npm run dev`.
npm run dev:web

# Start UI development with one command and a local HTTPS certificate.
# Landing site: https://fluxby.local:5177/
# Web app:      https://fluxby.local:5177/app/
# The web app's Vite server also listens on https://fluxby.local:5178/app/
# for the landing server's internal proxy and HMR.
npm run dev

# Start Tauri desktop development
npm run dev:tauri

# Build packages
npm run build:packages

# Build web app
npm run build:web

# Generate API documentation
npm run generate:api

# Pre-build check for Tauri
npm run prebuild:tauri

# Build everything
npm run build

# Build a GitHub Pages-ready static folder (dist/)
# Includes landing at / and the app at /app/
npm run build:pages

# Assemble a self-installable API + web production folder
npm run build:dist

# Build and serve the static dist/ folder locally
npm run serve:pages

# Build desktop app
npm run build:tauri

# Lint code
npm run lint

# Lint and fix code
npm run lint:fix

# Format code
npm run format

# Type checking
npm run typecheck

# Run tests
npm run test

# Run tests once
npm run test:run

# Run tests with coverage
npm run test:coverage

# Start API server
npm run start

# Release: prepares a version on a branch, publishes it on main
npm run release

# Show what the release step would do
npm run release:dry
```

### Releasing

1. On a branch, run `npm run release`. The first time it creates `release-notes.json`; describe the changes for users in Dutch and English and run it again. It updates all version numbers, the changelog and the updates page, runs all checks and commits.
2. Push the branch and merge its pull request.
3. On `main`, run `git pull` and `npm run release` again. It publishes only when every required workflow succeeded on that commit.

### Dev script differences

- `dev:web` starts only the React PWA in [apps/web](apps/web) on port `5178`.
  - Use it when developing the app UI directly or for Tauri dev.
  - When using `npm run dev`, do not open this port directly; use the browser-facing proxy at `https://fluxby.local:5177/app/`.
- `dev` starts two Vite processes: the landing server at `https://fluxby.local:5177/` and the web app server at `https://fluxby.local:5178/app/`.
  - The 5178 server is an internal development server required for the web app's source resolution and HMR.
  - The landing server proxies `/app` and `/app/*`, so the only browser-facing entry point you need is `https://fluxby.local:5177/app/`.
  - It creates a one-year self-signed certificate in the user cache, reuses it until renewal, and trusts it in the macOS login keychain.
  - Linux and Windows users may need to trust the generated certificate manually when their browser first opens the site.
  - Add `127.0.0.1 fluxby.local` and `::1 fluxby.local` to `/etc/hosts` once.
  - TypeSafe requests use a same-origin development proxy. Tauri calls TypeSafe directly; GitHub Pages web builds use the deployable Cloudflare Worker in `workers/typesafe-proxy`.
- Development servers must run as a normal user on an unprivileged port.
- `dev:local` is kept as an alias for `dev`.
- `dev:localhost` keeps the old plain-HTTP split-port setup for troubleshooting.
- `dev:api` starts the optional Express API in [apps/api](apps/api) on port `3001`.
  - Use it only if you’re building integrations/scripts that need the REST API.
- `dev:all` starts `dev:api` + `dev` together.

### What each folder provides

- [apps/landing](apps/landing): marketing site + developer docs (`/docs/*`) + help center (`/help/*`). In dev it proxies `/app` → the web app and `/api` → the API server.
- [apps/web](apps/web): the actual Fluxby app (local-first). Stores its database in browser OPFS and does not require any backend.
- [apps/api](apps/api): optional local REST API (developer tool). Uses its own Node/SQLite database in `data/` and does not connect to the web app's OPFS database.
- [apps/tauri](apps/tauri): desktop wrapper; uses the web app dev server during development.

## 🖥️ Desktop App (Tauri)

Build native desktop apps for Windows, macOS, and Linux:

```bash
# Install Rust (if not already installed)
curl --proto '=https' --tlsv1.2 -sSf https://sh.rustup.rs | sh

# Install Tauri CLI
npm install

# Development
npm run dev:tauri

# Build for production
npm run build:tauri
```

## 🌐 Web Deployment (GitHub Pages)

The web app can be deployed as a PWA to GitHub Pages:

1. Fork this repository
2. Enable GitHub Pages in repository settings
3. Push to main branch - automatic deployment via GitHub Actions

The PWA works fully offline after first load.

## 🖼 Screenshots

A set of screenshots showing the app inside the OSX-style browser frame (generated into `apps/screenshots/`). Each image includes a short description.

- ![1.png - Dashboard](apps/screenshots/1.png) — Screenshot 1: Dashboard.
- ![2.png - Onboarding](apps/screenshots/2.png) — Screenshot 2: Onboarding.
- ![3.png - Transactions](apps/screenshots/3.png) — Screenshot 3: Transactions.
- ![4.png - Analytics](apps/screenshots/4.png) — Screenshot 4: Analytics.
- ![5.png - Budgets](apps/screenshots/5.png) — Screenshot 5: Budgets.
- ![6.png - Address book](apps/screenshots/6.png) — Screenshot 6: Address book.
- ![7.png - Categories](apps/screenshots/7.png) — Screenshot 7: Categories.
- ![8.png - Import](apps/screenshots/8.png) — Screenshot 8: Import.

## ✨ AI Features (TypeSafe)

Fluxby optionally uses [TypeSafe AI](https://typesafe.ai) for smarter categorisation,
CSV import parsing, and duplicate detection. All AI features are fully optional and
gracefully degrade to deterministic logic when no API key is configured.

See [docs/TYPESAFE-INTEGRATION.md](docs/TYPESAFE-INTEGRATION.md) for a full explanation of how TypeSafe is
integrated and the design principles behind each use case. The GitHub Pages web build also
requires the optional [TypeSafe Worker](workers/typesafe-proxy/README.md) for browser CORS.

## 🤝 Contributing

Contributions are welcome! Open an issue or pull request for:

- Bug fixes
- New bank formats
- Feature suggestions
- Documentation improvements

## 📄 License

MIT License - See [LICENSE](LICENSE) for details.

---

<p align="center">
  Made with ❤️ for better financial insights
</p>
