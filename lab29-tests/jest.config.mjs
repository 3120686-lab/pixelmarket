import nextJest from 'next/jest.js';
export default nextJest({ dir: './' })({
  testEnvironment: 'jsdom',
  setupFilesAfterEnv: ['<rootDir>/jest.setup.js'],
  testMatch: ['<rootDir>/tests/unit/**/*.test.[jt]s?(x)'],
});
