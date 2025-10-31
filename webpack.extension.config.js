const path = require('path');
const CopyPlugin = require('copy-webpack-plugin');

module.exports = {
  mode: 'production',
  entry: {
    popup: './extension/popup.js',
    content: './extension/content.js',
    background: './extension/background.js'
  },
  output: {
    path: path.resolve(__dirname, 'extension/dist'),
    filename: '[name].js',
    clean: true
  },
  plugins: [
    new CopyPlugin({
      patterns: [
        { from: 'extension/manifest.json', to: 'manifest.json' },
        { from: 'extension/popup.html', to: 'popup.html' },
        { from: 'extension/popup.css', to: 'popup.css' },
        { from: 'extension/content.css', to: 'content.css' },
        { from: 'public/icons', to: 'icons', noErrorOnMissing: true },
        { from: 'public/fonts', to: 'fonts', noErrorOnMissing: true }
      ]
    })
  ],
  optimization: {
    minimize: false // Keep readable for debugging
  }
};
