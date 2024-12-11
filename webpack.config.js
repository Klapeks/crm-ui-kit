// // webpack.config.js
// const path = require('path');
// const MiniCssExtractPlugin = require('mini-css-extract-plugin');
// const TerserPlugin = require('terser-webpack-plugin');

// module.exports = {
//     mode: 'production', // Can switch to 'development' if needed
//     entry: './index.ts', // Main entry file (TypeScript)
//     output: {
//         filename: 'script.min.js', // Output JavaScript file
//         path: path.resolve(__dirname, 'dist'), // Output directory
//     },
//     module: {
//         rules: [
//             {
//                 test: /\.ts$/, // For TypeScript files
//                 use: 'ts-loader',
//                 exclude: /node_modules/,
//             },
//             {
//                 test: /\.scss$/, // For SCSS files
//                 use: [
//                     MiniCssExtractPlugin.loader,
//                     'css-loader',
//                     {
//                         loader: "sass-loader",
//                         options: {
//                             sassOptions: {
//                                 quietDeps: true, // Suppresses warnings from dependencies
//                             },
//                         },
//                     }
//                     //   'sass-loader',
//                 ],
//             },
//         ],
//     },
//     resolve: {
//         extensions: ['.ts', '.js'], // Resolve these extensions
//     },
//     plugins: [
//         new MiniCssExtractPlugin({
//             filename: 'styles.min.css', // Output CSS file
//         }),
//     ],
//     optimization: {
//         minimize: true,
//         minimizer: [new TerserPlugin()], // Minifies JS files
//     },
// };
