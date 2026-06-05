const { defineConfig } = require('@playwright/test');

module.exports = defineConfig({

  testDir: './tests',

  timeout: 30000,

  use: {

    headless: false,

    screenshot: 'on',

    video: 'retain-on-failure',

    viewport: {
      width: 1280,
      height: 720
    }

  },

  reporter: [
    ['html']
  ]

});