const { override } = require("customize-cra");

module.exports = override(
  (config) => {
    config.devServer = {
      ...config.devServer,
      allowedHosts: "all"
    };
    return config;
  }
);
