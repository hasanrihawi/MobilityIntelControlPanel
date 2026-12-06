# Mobility Intel: Control Panel

Administration web application for the Mobility Intel platform, built with **Angular 9 and TypeScript**. It is used to manage the product catalogue that the public apps consume.

> Imported from Azure DevOps with its **full commit history**.

## What it manages

- **Attributes** and **product definitions**
- **Product specifications** and **product resources**
- User and authentication flows (login, shell layout with navigation)

## Tech stack

- Angular 9 modules (`@core`, `@shared`, `auth`, `main`, `shell`, `user`, `i18n`)
- RxJS, `ngx-translate` for localisation, SCSS
- Jest unit tests, e2e tests, TSLint / Stylelint / HTMLHint, Prettier
- Service worker (PWA) configuration

## Getting started

```bash
npm install
npm start          # dev server with API proxy (see proxy.conf.js)
npm run build      # production build
npm test           # unit tests
```

Developer documentation (routing, i18n, backend proxy, analytics, coding guides) lives in [`docs/`](docs/readme.md); run `npm run docs` to browse it.

## Related repositories

[Engine (API)](https://github.com/hasanrihawi/MobilityIntelEngine) · [Web UI](https://github.com/hasanrihawi/MobilityIntelFrontend) · [Mobile app](https://github.com/hasanrihawi/MobilityIntelMobileApp)
