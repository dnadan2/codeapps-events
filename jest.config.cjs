module.exports = {
  testEnvironment: 'jsdom',
  testMatch: ['<rootDir>/tests/**/*.test.tsx'],
  transform: {
    '^.+\\.tsx?$': ['ts-jest', {
      diagnostics: false,
      tsconfig: {
        module: 'CommonJS',
        target: 'ES2020',
        esModuleInterop: true,
        jsx: 'react-jsx',
      },
    }],
  },
}
