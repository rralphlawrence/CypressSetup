const report = require("multiple-cucumber-html-reporter");

report.generate({
  jsonDir: "./cypress/cucumberReports",
  reportPath: "./cypress/cucumberReports/cucuber-html-reports.html",
  metadata: {
    browser: {
      name: "chrome",
      version: "130",
    },
    device: "Local test machine",
    platform: {
      name: "ubuntu",
      version: "16.04",
    },
  },
  customData: {
    title: "Run info",
    data: [
      { label: "Project", value: "RSA project" },
      { label: "Release", value: "1.2.3" },
      { label: "Cycle", value: "B11221.34321" },
      { label: "Execution Start Time", value: "Jan 2nd 2025, 02:31 PM EST" },
      { label: "Execution End Time", value: "Jan 2nd 2025, 02:56 PM EST" },
    ],
  },
});