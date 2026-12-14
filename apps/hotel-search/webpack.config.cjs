const path = require('node:path');
const HtmlWebpackPlugin = require('html-webpack-plugin');
const { ModuleFederationPlugin } = require('@module-federation/enhanced/webpack');

module.exports = {
  entry: './src/index.tsx',
  output: { path: path.resolve(__dirname, 'dist'), publicPath: 'auto', clean: true },
  resolve: { extensions: ['.tsx', '.ts', '.js'] },
  module: {
    rules: [{
      test: /\.tsx?$/, exclude: /node_modules/,
      use: { loader: 'swc-loader', options: { jsc: { parser: { syntax: 'typescript', tsx: true }, transform: { react: { runtime: 'automatic', development: false } } } } },
    }],
  },
  devServer: { port: 3001, headers: { 'Access-Control-Allow-Origin': '*' }, hot: false, client: false },
  plugins: [
    new HtmlWebpackPlugin({ title: 'hotel-search remote', templateContent: '<div id="root"></div>' }),
    new ModuleFederationPlugin({
      name: 'hotel_search',
      library: { type: 'var', name: 'hotel_search' },
      filename: 'remoteEntry.js',
      exposes: { './HotelSearch': './src/HotelSearch.tsx' },
      shared: {
        react: { singleton: true, requiredVersion: '^19.0.0' },
        'react-dom': { singleton: true, requiredVersion: '^19.0.0' },
        'react/jsx-runtime': { singleton: true, requiredVersion: '^19.0.0' },
      },
      dts: false,
    }),
  ],
};
