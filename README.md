# Proyecto Playwright con TypeScript

Proyecto Playwright organizado por capas:

- [tests/](./tests): casos de prueba.
- [src/pages/](./src/pages): Page Object Model.
- [src/fixtures/](./src/fixtures): fixtures compartidos.
- [src/data/](./src/data): datos tipados.
- [Configuración de Playwright](./playwright.config.ts).
- [Ejemplo de variables de entorno](./.env.example).

## Instalación

```powershell
npm install
npx playwright install chromium
```

## Uso

```powershell
npm run build
npm test
npm run test:headed
npm run test:ui
npm run report
```

## Variables de entorno

Desde la raíz del proyecto, copie [.env.example](./.env.example) como `.env` y configure la URL:

```powershell
Copy-Item .env.example .env
```

Ejemplo de `.env`:

```dotenv
BASE_URL=https://tu-aplicacion.com
```

Las variables de `.env` se cargan automáticamente antes de iniciar Playwright. Una variable ya definida en el sistema puede conservar prioridad.


![Estructura del proyecto](./proyecto_bootcamp_snapshot_tree.png)