module.exports = {
  moduleFileExtensions: ['js', 'json', 'ts'],
  rootDir: 'src',
  testRegex: '.*\\.spec\\.ts$',
  transform: {
    '^.+\\.(t|j)s$': 'ts-jest',
  },
  collectCoverageFrom: [
    '**/*.(t|j)s',
    '!**/*.module.ts',         // exclude modules
    '!main.ts',                // exclude entry point
    '!**/dto/**',              // exclude DTOs
    '!**/constants/**',        // exclude constants/helpers
    '!**/interfaces/**',       // exclude interfaces
    '!**/models/**',           // optional: exclude Sequelize models
    '!**/__mocks__/**',        // exclude test mocks if any
  ],
  coverageDirectory: '../coverage',
  testEnvironment: 'node',
  coverageReporters: ['text', 'lcov'],
  coveragePathIgnorePatterns: [
    '/node_modules/',
    '/dist/',
  ],
  clearMocks: true,
  resetMocks: true,
  restoreMocks: true,
};
