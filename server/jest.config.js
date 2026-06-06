export default {
  testEnvironment: 'node',
  testTimeout: 10000,
  testMatch: ['**/__tests__/**/*.test.js'],
  setupFilesAfterEnv: ['<rootDir>/__tests__/setup.js'],
};
