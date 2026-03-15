module.exports = {
  preset: 'jest-puppeteer',
  testMatch: ['**/tests/integration/**/*.test.js'],
  testTimeout: 60000,
  reporters: [
    'default',
    ['<rootDir>/tests/integration/reporters/integration-json-reporter.cjs', {}]
  ]
};
