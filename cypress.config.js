const { defineConfig } = require("cypress");
const browserify = require("@cypress/browserify-preprocessor");
const {
  addCucumberPreprocessorPlugin,
} = require("@badeball/cypress-cucumber-preprocessor");
const {
  preprendTransformerToOptions,
} = require("@badeball/cypress-cucumber-preprocessor/browserify");

async function setupNodeEvents(on, config) {
  // This is required for the preprocessor to be able to generate JSON reports after each run, and more,
  await addCucumberPreprocessorPlugin(on, config);

  on(
    "file:preprocessor",
    browserify(preprendTransformerToOptions(config, browserify.defaultOptions)),
  );

  // Make sure to return the config object as it might have been modified by the plugin.
  return config;
}

module.exports = defineConfig({
  projectId: "hp9ih5",
  defaultCommandTimeout: 6000,
  video: true,
  reporter: 'cypress-mochawesome-reporter',
  env:{
    url: 'https://rahulshettyacademy.com'
  },
  retries: {
    runMode: 1,
    },


  e2e: {
    setupNodeEvents,
    specPattern: "cypress/integration//**/*.{js,jsx,ts,tsx}",
  },
});
/*(on, config) {
      // implement node event listeners here
      require('cypress-mochawesome-reporter/plugin')(on);
    }*/
//**/*.{js,jsx,ts,tsx}