# AEM Enersol Interview Test

Angular dashboard + Electron desktop app with API login and PouchDB fallback.

## Projects

- `aemenersol-dashboard` — Angular web app (Sign In + Dashboard)
- `electron-dashboard` — Electron desktop wrapper + local PouchDB user

## Part A — Angular

```powershell
cd aemenersol-dashboard
yarn install
yarn start
```

Open: http://localhost:4200

### API login

- Username: `user@aemenersol.com`
- Password: `Test@123`

## Part B — Electron

Keep Angular running, then:

```powershell
cd electron-dashboard
npm install
npm start
```

### Login order

1. Try API login first
2. If API fails, validate against local PouchDB

### Local PouchDB user (Electron only)

- Username: `local@aemenersol.com`
- Password: `Local@123`
