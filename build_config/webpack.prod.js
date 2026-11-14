const { mergeWithRules } = require("webpack-merge");

const commonConfig = require("./webpack.common.js");

const prodConfig = {
  mode: "production",
  devtool: false,
  target: "browserslist",
  optimization: {
    emitOnErrors: false,
    runtimeChunk: { name: (entrypoint) => `runtime-${entrypoint.name}` },
    splitChunks: {
      automaticNameDelimiter: "-",
      chunks: "async",
    },
  },
  output: {
    filename: "[name].[chunkhash].js",
    chunkFilename: "[name].[chunkhash].js",
    cssFilename: "[name].[contenthash].css",
    cssChunkFilename: "[name].[contenthash].css",
  },
};

module.exports = mergeWithRules({
  output: "merge",
})(commonConfig, prodConfig);
