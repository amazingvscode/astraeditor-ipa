// Patched copy of AstraEditor/mobile/webpack.config.cjs for CI.
// The upstream config assumes the author's local layout (mobile/node_modules
// contains every package, and scratch-gui's build-time generated files exist).
// In a clean CI checkout we need to help webpack locate packages that pnpm
// hoists to the desktop workspace root, and stub scratch-gui generated files.
//
// Changes vs upstream:
//   1. font assets: ttf/woff/otf/eot added to the file-loader rule
//      (monaco-editor ships codicon.ttf, the upstream rule only covered woff2)
//   2. resolvePkgDir() walks up node_modules instead of hard-coding
//      ./node_modules/<pkg>; resolve.modules also gets absolute workspace roots
//      so packages imported from ../AstraEditor/packages/* can be resolved
//   3. node-core fallbacks (events/stream/buffer/util/process/fs...) so scratch
//      packages that expect a bundler-polyfilled Node environment still build
//   4. optimization.concatenateModules = false, avoids the webpack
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

const tryResolve = (request) => {
    for (const root of searchRoots) {
        try {
            return require.resolve(request, {paths: [root]});
        } catch (e) {
            /* keep looking */
        }
    }
    return false;
};

const reactDir = resolvePkgDir('react');
const reactDomDir = resolvePkgDir('react-dom');
const scratchGuiDir = resolvePkgDir('scratch-gui');
const scratchBlocksDir = resolvePkgDir('scratch-blocks');
const processDir = resolvePkgDir('process');
const processBrowserPath = fs.existsSync(path.join(processDir, 'browser.js'))
    ? path.join(processDir, 'browser.js')
    : 'process/browser';

const moduleDirs = Array.from(new Set([
    'node_modules',
    ...searchRoots.map((root) => path.join(root, 'node_modules'))
].filter((dir) => dir === 'node_modules' || fs.existsSync(dir))));

const fallback = {
    path: tryResolve('path-browserify'),
    url: tryResolve('url'),
    process: processBrowserPath,
    events: tryResolve('events/'),
    stream: tryResolve('stream-browserify'),
    buffer: tryResolve('buffer/'),
    util: tryResolve('util/'),
    assert: tryResolve('assert/'),
    os: tryResolve('os-browserify/browser'),
    fs: false,
    child_process: false,
    net: false,
    tls: false,
    crypto: false,
    http: false,
    https: false,
    zlib: false
};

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
        modules: moduleDirs,
        fallback
    },
    plugins: [
        new ProvidePlugin({
            process: processBrowserPath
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
        alias: {
            'react': reactDir,
            'react-dom': reactDomDir,
            'process/browser': processBrowserPath,
            'process/browser.js': processBrowserPath,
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
