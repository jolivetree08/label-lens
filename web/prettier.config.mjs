/** @type {import("prettier").Config & import("prettier-plugin-tailwindcss").PluginOptions} */
const config = {
  // Prettier defaults otherwise (double quotes, semicolons, printWidth 80, trailingComma "all").
  // Only override what we have a reason to.
  endOfLine: "lf",
  plugins: ["prettier-plugin-tailwindcss"],
  // Tailwind v4 has no tailwind.config.js: the plugin reads the theme from the CSS entry point.
  tailwindStylesheet: "./app/globals.css",
};

export default config;
