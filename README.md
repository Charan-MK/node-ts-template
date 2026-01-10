# ts-template

Minimal TypeScript Fastify template

## Summary

Template project scaffolded for building a Node.js + TypeScript API using Fastify.

## Package

- **Name:** ts-template
- **Version:** 1.0.0
- **Type:** module
- **License:** ISC

## Installation

Install dependencies:

```bash
npm install
```

Build the TypeScript sources:

```bash
npm run build
```

## Scripts

- `npm run build` — compile TypeScript via `tsc`
- `npm run dev:build` — run `tsc` in watch mode
- `npm run start` — run the compiled app (`node dist/index.js`)
- `npm run dev` — run `nodemon dist/index.js` for development
- `npm run test` — run tests with Jest
- `npm run mycmd` — run the app with `tsx watch`
- `npm run lint` — run ESLint on `src`

## Running

After building, start the app:

```bash
npm run build
npm start
```

For development (watch + auto-restart):

```bash
npm run dev:build
npm run dev
```

## Testing

Run tests:

```bash
npm test
```

## Linting

```bash
npm run lint
```

## Dependencies

Main runtime dependencies:

- `fastify` — web framework
- `@fastify/autoload` — plugin autoloading
- `dotenv` — environment variable loader
- `postgres` — Postgres client
- `fastify-plugin` — helper for Fastify plugins

Dev dependencies include TypeScript, Jest, ESLint, and TypeScript ESLint tooling.

## Project files

See `package.json` for project metadata and scripts.

## Contributing

Contributions welcome — open an issue or a PR with your changes.

## License

ISC
