const path = require('path');
const { getDefaultConfig } = require('expo/metro-config');

const config = getDefaultConfig(__dirname);

// @javierkonpo/design-system lives outside this project root (file: reference).
const dsRealPath = path.resolve(
  __dirname,
  '../ComPsych-Design-System/packages/design-system',
);

// @compsych/mobile-ui lives in the expo-test-app monorepo (file: reference).
const mobileUiPath = path.resolve(
  __dirname,
  '../expo-test-app/packages/mobile-ui',
);

config.watchFolders = [
  ...(config.watchFolders ?? []),
  dsRealPath,
  mobileUiPath,
];

// Map @javierkonpo/design-system/themes/<name> directly to the .ts file on disk.
// Metro doesn't support wildcard subpath exports.
config.resolver.resolveRequest = (context, moduleName, platform) => {
  if (moduleName.startsWith('@javierkonpo/design-system/themes/')) {
    const themeName = moduleName.replace('@javierkonpo/design-system/themes/', '');
    const filePath = path.resolve(dsRealPath, 'themes', `${themeName}.ts`);
    return { filePath, type: 'sourceFile' };
  }
  return context.resolveRequest(context, moduleName, platform);
};

// Allow Metro to transform TypeScript source from @javierkonpo and @compsych packages.
config.transformer.transformIgnorePatterns = [
  'node_modules/(?!((jest-)?react-native|@react-native(-community)?|expo(nent)?|@expo(nent)?(/.*)?|@expo-google-fonts(/.*)?|react-navigation|@react-navigation(/.*)?|@unimodules(/.*)?|sentry-expo|native-base|react-native-svg|@javierkonpo(/.*)?|@compsych(/.*)?))',
];

module.exports = config;
