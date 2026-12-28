const { withAndroidManifest } = require('expo/config-plugins');

/** Allows plain HTTP (cleartext) traffic to the local API for the emulator/LAN demo. */
module.exports = function withCleartextTraffic(config) {
  return withAndroidManifest(config, (config) => {
    const manifest = config.modResults;
    const applications = manifest.application || (manifest.manifest && manifest.manifest.application);
    if (!applications || !applications.length) return config;
    const application = applications[0];
    application.$ = application.$ || {};
    application.$['android:usesCleartextTraffic'] = 'true';
    return config;
  });
};
