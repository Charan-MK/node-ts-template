import type { JestConfigWithTsJest } from 'ts-jest';

const config: JestConfigWithTsJest = {
  verbose: true,
  preset: 'ts-jest/presets/default-esm', // Use the ESM preset
  transform: {
    '^.+\\.ts$': [
      'ts-jest',
      {
        useESM: true, // Explicitly enable ESM in ts-jest options
      },
    ],
  },
  extensionsToTreatAsEsm: ['.ts'], // Treat .ts files as ESM
  moduleNameMapper: {
    '^(\\.\\.?/.*)\\.js$': '$1', // Mapper to handle file extensions in imports
  },
  testMatch: ["**/test/**/*.test.ts"], // Set the file matching pattern
  // Coverage settings 
  collectCoverage: true,
  coverageDirectory: 'coverage',
  coverageReporters: ['text', 'lcov', 'html'],
  coveragePathIgnorePatterns: ['/node_modules/', '/dist/', '/test/',],
  coverageThreshold:
    { global: { branches: 80, functions: 80, lines: 80, statements: 80, }, },
};

export default config;
