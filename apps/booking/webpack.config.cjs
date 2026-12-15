const path = require('node:path');
const HtmlWebpackPlugin = require('html-webpack-plugin');
const { ModuleFederationPlugin } = require('@module-federation/enhanced/webpack');

module.exports = {
  entry: './src/index.ts',
  output: { path: path.resolve(__dirname, 'dist'), publicPath: 'auto', clean: true },
  resolve: { extensions: ['.tsx', '.ts', '.js'] },
  module: {
    rules: [{
      test: /\.tsx?$/, exclude: /node_modules/,
      use: { loader: 'swc-loader', options: { jsc: { parser: { syntax: 'typescript', tsx: true }, transform: { react: { runtime: 'automatic', development: false } } } } },
    }],
  },
  devServer: { port: 3002, headers: { 'Access-Control-Allow-Origin': '*' }, hot: false, client: false },
  plugins: [
    new HtmlWebpackPlugin({ title: 'booking remote', templateContent: '<div id="root"></div>' }),
    new ModuleFederationPlugin({
      name: 'booking',
      library: { type: 'var', name: 'booking' },
      filename: 'remoteEntry.js',
      exposes: {'./BookingForm': './src/BookingForm.tsx' },
      shared: {
        react: { singleton: true, requiredVersion: '^19.0.0' },
        'react-dom': { singleton: true, requiredVersion: '^19.0.0' },
        'react/jsx-runtime': { singleton: true, requiredVersion: '^19.0.0' },
      },
      dts: false,
    }),
  ],
};
