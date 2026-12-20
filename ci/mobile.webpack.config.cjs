// Patched copy of AstraEditor/mobile/webpack.config.cjs for CI (pnpm hoisted layout).
// Changes vs upstream:
//   1. font assets: ttf/woff/otf/eot added to the file-loader rule
//      (monaco-editor ships codicon.ttf, upstream rule only covered woff2)
//   2. package locations resolved by walking node_modules instead of hard-coded
//      ./node_modules/<pkg>, because pnpm hoists scratch-blocks/scratch-gui to the
//      workspace root (desktop/node_modules)
//   3. optimization.concatenateModules = false, avoids the webpack
//      ModuleConcatenationPlugin crash "Cannot read properties of undefined
//      (reading 'module')" on scratch-paint/scratch-gui box.jsx
const path = require('path');
const fs = require('fs');
const { DefinePlugin, ProvidePlugin } = require('webpack');
const CopyWebpackPlugin = require('copy-webpack-plugin');

const searchRoots = [
    __dirname,
    path.resolve(__dirname, '..'),
    path.resolve(__dirname, '..', '..'),
    path.resolve(__dirname, '..', '..', '..')
];

const resolvePkgDir = (name) => {
    for (const root of searchRoots) {
        const candidate = path.join(root, 'node_modules', name);
        if (fs.existsSync(path.join(candidate, 'package.json'))) {
            return candidate;
        }
    }
    return path.join(__dirname, 'node_modules', name);
};

const reactDir = resolvePkgDir('react');
const reactDomDir = resolvePkgDir('react-dom');
const scratchGuiDir = resolvePkgDir('scratch-gui');
const scratchBlocksDir = resolvePkgDir('scratch-blocks');

const base = {
    mode: process.env.NODE_ENV === 'production' ? 'production' : 'development',
    devtool: process.env.NODE_ENV === 'production' ? false : 'cheap-source-map',
    target: 'web',
    module: {
        rules: [
            {
                test: /\.jsx?$/,
                type: 'javascript/auto',
                loader: 'babel-loader',
                options: {
                    presets: ['@babel/preset-env', '@babel/preset-react']
                }
            },
            {
                test: /\.(svg|png|wav|gif|jpg|mp3|woff2|woff|ttf|otf|eot|hex)$/,
                loader: 'file-loader',
                options: {
                    outputPath: 'static/assets/',
                    esModule: false
                }
            },
            {
                test: /\.(vert|frag|glsl)$/,
                loader: 'raw-loader',
                options: {
                    esModule: false
                }
            },
            {
                test: /\.css$/,
                use: [
                    {
                        loader: 'style-loader'
                    },
                    {
                        loader: 'css-loader',
                        options: {
                            importLoaders: 1,
                            modules: {
                                localIdentName: '[name]_[local]_[hash:base64:5]',
                                exportLocalsConvention: 'camelCase'
                            },
                            esModule: false
                        }
                    },
                    {
                        loader: 'postcss-loader',
                        options: {
                            postcssOptions: {
                                plugins: [
                                    'postcss-import',
                                    'postcss-simple-vars',
                                    'autoprefixer'
                                ]
                            }
                        }
                    }
                ]
            }
        ]
    },
    resolve: {
        fallback: {
            "path": require.resolve("path-browserify"),
            "url": require.resolve("url")
        }
    },
    plugins: [
        new ProvidePlugin({
            process: 'process/browser'
        })
    ],
    optimization: {
        concatenateModules: false
    }
};

module.exports = {
    ...base,
    output: {
        path: path.resolve(__dirname, 'dist'),
        filename: '[name].js',
        chunkFilename: '[name].js',
        publicPath: '/',
        clean: true
    },
    entry: {
        index: './src/main.jsx'
    },
    plugins: [
        ...base.plugins,
        new DefinePlugin({
            'process.env.ROUTING_STYLE': JSON.stringify('hash'),
            'process.env.ROOT': JSON.stringify('')
        }),
        new CopyWebpackPlugin({
            patterns: [
                {
                    from: path.join(scratchBlocksDir, 'media'),
                    to: 'static/blocks-media/default'
                },
                {
                    from: path.join(scratchBlocksDir, 'media'),
                    to: 'static/blocks-media/high-contrast'
                },
                {
                    from: path.join(scratchGuiDir, 'src/lib/themes/blocks/high-contrast-media/blocks-media'),
                    to: 'static/blocks-media/high-contrast',
                    force: true
                },
                {
                    from: 'index.html',
                    to: '.'
                },
                {
                    from: 'public',
                    to: '.',
                    noErrorOnMissing: true
                }
            ]
        })
    ],
    resolve: {
        ...base.resolve,
        modules: [
            'node_modules'
        ],
        alias: {
            'react': reactDir,
            'react-dom': reactDomDir,
            'scratch-gui$': path.join(scratchGuiDir, 'src/index.js'),
            'scratch-gui/': path.join(scratchGuiDir, 'src') + path.sep,
            'scratch-render-fonts$': path.join(scratchGuiDir, 'src/lib/tw-scratch-render-fonts'),
            '../reducers/gui': path.join(scratchGuiDir, 'src/reducers/gui.js'),
            './tw-scratch-paint': path.join(scratchGuiDir, 'src/lib/tw-scratch-paint.js')
        }
    },
    devServer: {
        port: 1949,
        hot: true,
        static: {
            directory: path.resolve(__dirname, 'public')
        },
        headers: {
            'Access-Control-Allow-Origin': '*'
        }
    }
};
