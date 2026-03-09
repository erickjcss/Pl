import path from 'path';
import HtmlWebPackPlugin from 'html-webpack-plugin';
import MiniCssExtractPlugin from 'mini-css-extract-plugin';

export default {
    entry: './src/index.js',
    output: {
        path: path.resolve('dist'),
        filename: 'bundle.js',
    },
    resolve: {
        extensions: ['.js', '.jsx'],
    },
    module: {
        rules: [
            {
                test: /.(js|jsx)$/, // Corregido para incluir el punto antes de la expresión
                exclude: /node_modules/,
                use: {
                    loader: 'babel-loader',
                },
            },
            {
                test: /.html$/, // Asegúrate de que esto esté correcto
                use: [
                    {
                        loader: 'html-loader',
                    },
                ],
            },
            {
                test: /.scss$/, // Corregido para detectar archivos SCSS
                use: [
                    MiniCssExtractPlugin.loader, // No es necesario envolverlo en un objeto
                    'css-loader',
                    'sass-loader',
                ],
            },
        ],
    },
    plugins: [
        new HtmlWebPackPlugin({
            template: './public/index.html',
            filename: './index.html',
        }),
        new MiniCssExtractPlugin({
            filename: 'assets/[name].css',
        }),
    ],
};
