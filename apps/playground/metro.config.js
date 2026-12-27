const path = require('node:path');
const { getDefaultConfig } = require('expo/metro-config');
const { withUniwindConfig } = require('uniwind/metro');

const config = getDefaultConfig(__dirname);
// Expo watches the workspace's packages. The registry is not one, so edits there would go unnoticed.
config.watchFolders.push(path.resolve(__dirname, '../../registry'));

module.exports = withUniwindConfig(config, {
  cssEntryFile: './src/global.css',
  dtsFile: './src/uniwind-types.d.ts',
});
