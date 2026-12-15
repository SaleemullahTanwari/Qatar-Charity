/** @type {import('i18next-cli').I18nextToolkitConfig} */
export default {
  locales: [
    "en",
    "ur"
  ],
  extract: {
    input: "src/**/*.{js,jsx,mjs,ts,tsx}",
    output: "public/locales/{{language}}/{{namespace}}.json"
  }
}