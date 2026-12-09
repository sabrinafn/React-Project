import { defineConfig } from 'cypress'

export default defineConfig({
  screenshotsFolder: 'tests/functional/screenshots',
  downloadsFolder: 'tests/functional/downloads',
  e2e: {
    baseUrl: 'http://127.0.0.1:4173',
    specPattern: 'tests/functional/**/*.cy.ts',
    supportFile: false,
  },
})
