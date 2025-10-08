const path = require('path');
const HtmlWebpackPlugin = require('html-webpack-plugin');
const TerserPlugin = require('terser-webpack-plugin');
const CssMinimizerPlugin = require('css-minimizer-webpack-plugin');

module.exports = (env, argv) => {
  const isProd = argv.mode === 'production';

  return {
    mode: isProd ? 'production' : 'development',

    entry: './src/main.js', // точка входа

    output: {
      path: path.resolve(__dirname, 'dist'),
      clean: true, // очищает папку dist перед сборкой
    },

    module: {
      rules: [
        // Babel (опционально, но рекомендуется для поддержки старых браузеров)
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
        // Если есть CSS
        {
          test: /\.css$/,
          use: [isProd ? 'css-loader' : 'style-loader', 'css-loader'],
        },
        // Для изображений и других ассетов
        {
          test: /\.(png|jpe?g|gif|svg)$/i,
          type: 'asset/resource',
        },
      ],
    },

    plugins: [
      new HtmlWebpackPlugin({
        template: './src/index.html', // если есть шаблон
        // Если шаблона нет — удалите строку выше, и будет создан базовый HTML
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
              drop_console: true, // удаляет console.log в продакшене
              drop_debugger: true,
              pure_funcs: ['console.log', 'console.info'], // можно расширить
            },
            mangle: true, // переименовывает переменные
            keep_fnames: false,
          },
        }),
        new CssMinimizerPlugin(), // если есть CSS
      ],
      splitChunks: {
        chunks: 'all',
        // Но чтобы получить ОДИН JS-файл — отключим сплиттинг:
        cacheGroups: {
          default: false,
        },
      },
      runtimeChunk: false, // не создаём отдельный runtime-файл
    },

    // Отключаем source maps в продакшене (опционально)
    devtool: isProd ? false : 'eval-source-map',
  };
};