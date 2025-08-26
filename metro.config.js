const { getDefaultConfig } = require("expo/metro-config");
const { withNativeWind } = require("nativewind/metro");

const config = getDefaultConfig(__dirname);

// Add support for .svg files
config.transformer.babelTransformerPath = require.resolve(
  "react-native-svg-transformer"
);

config.resolver.assetExts = config.resolver.assetExts.filter(
  (ext) => ext !== "svg"
);
config.resolver.sourceExts.push("svg");

config.resolver.sourceExts.push("cjs");
config.resolver.unstable_enablePackageExports = false;

// Wrap with NativeWind
module.exports = withNativeWind(config, { input: "./app/global.css" });
