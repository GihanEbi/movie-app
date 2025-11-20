// metro.config.js
const { getDefaultConfig } = require("expo/metro-config");
const { withNativeWind } = require("nativewind/metro");

const config = getDefaultConfig(__dirname, {
  isCSSEnabled: true,
});

module.exports = withNativeWind(config, { 
  input: "./app/global.css",
  // Optional: Add projectRoot if needed
  // projectRoot: __dirname
});