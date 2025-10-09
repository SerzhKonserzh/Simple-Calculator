const path = require('path');
const HtmlWebpackPlugin = require('html-webpack-plugin');
const TerserPlugin = require('terser-webpack-plugin');
const CssMinimizerPlugin = require('css-minimizer-webpack-plugin');

module.exports = (env, argv) => {
  const isProd = argv.mode === 'production';

  return {
    mode: isProd ? 'production' : 'development',

    entry: './src/main.js', 

    output: {
      publicPath: isProd ? './' : '/',
      path: path.resolve(__dirname, 'dist'),
      clean: true,
    },

    devServer: {
      port: 3000,
      open: true, 
      hot: false,
      liveReload: true, 
    },

    module: {
      rules: [
        {
          test: /\.js$/,
          exclude: /node_modules/,
          use: {
            loader: 'babel-loader',
            options: {
              presets: ['@babel/preset-env'],
            },
          },
        },
        {
          test: /\.css$/,
          use: [isProd ? 'css-loader' : 'style-loader', 'css-loader'],
        },
        {
          test: /\.(png|jpe?g|gif|svg)$/i,
          type: 'asset/resource',
        },
      ],
    },

    plugins: [
      new HtmlWebpackPlugin({
        template: './src/index.html',
        filename: 'index.html',
        minify: isProd
          ? {
              removeComments: true,
              collapseWhitespace: true,
              removeRedundantAttributes: true,
              useShortDoctype: true,
              removeEmptyAttributes: true,
              removeStyleLinkTypeAttributes: true,
              keepClosingSlash: true,
              minifyJS: true,
              minifyCSS: true,
              minifyURLs: true,
            }
          : false,
      }),
    ],

    optimization: {
      minimize: isProd,
      minimizer: [
        new TerserPlugin({
          terserOptions: {
            compress: {
              drop_console: true, 
              drop_debugger: true,
              pure_funcs: ['console.log', 'console.info'], 
            },
            mangle: true, 
            keep_fnames: false,
          },
        }),
        new CssMinimizerPlugin(), 
      ],
      splitChunks: {
        chunks: 'all',
        cacheGroups: {
          default: false,
        },
      },
      runtimeChunk: false, 
    },
    
    devtool: isProd ? false : 'eval-source-map',
  };
};
