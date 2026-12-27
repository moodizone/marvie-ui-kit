// The published demo lives in a folder of the site, such as /marvie-ui-kit. Set BASE_URL for that build.
module.exports = ({ config }) => ({
  ...config,
  experiments: { ...config.experiments, baseUrl: process.env.BASE_URL ?? '' },
});
