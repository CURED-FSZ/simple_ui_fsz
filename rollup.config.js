import {nodeResolve} from '@rollup/plugin-node-resolve';
import {terser} from 'rollup-plugin-terser';
import postcss from 'rollup-plugin-postcss';
import autoprefixer from 'autoprefixer';

export default [
    // 全量 bundle（UMD）
    {
        input: 'src/index.js',
        output: {
            file: 'dist/simple-ui.min.js',
            format: 'umd',
            name: 'SimpleUI'
        },
        plugins: [
            nodeResolve(),                 // 让你能 import 别的裸 JS
            postcss({
                plugins: [autoprefixer],
                extract: 'simple-ui.min.css'     // 把 scss 合并后单独吐出
            }),
            terser()
        ]
    },
    // ESModule 版（tree-shaking 友好）
    {
        input: 'src/index.js',
        output: {
            file: 'dist/simple-ui.esm.js',
            format: 'es'
        },
        plugins: [
            postcss({extract: false, inject: false}) // 样式抽离，只导 JS
        ]
    }
];