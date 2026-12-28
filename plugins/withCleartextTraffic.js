const { withAndroidManifest } = require('expo/config-plugins');

/** Allows plain HTTP (cleartext) traffic to the local API for the emulator/LAN demo. */
module.exports = function withCleartextTraffic(config) {
  return withAndroidManifest(config, (config) => {
    const manifest = config.modResults;
    const application = manifest['application'][0];
    application.usesCleartextTraffic = 'true';
    return config;
  });
};
