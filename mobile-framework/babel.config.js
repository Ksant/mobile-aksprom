module.exports = function (api) {
  api.cache(true)
  return {
    presets: [
      ['babel-preset-expo', { jsxImportSource: 'nativewind' }],
      'nativewind/babel',
    ],
    plugins: [
      'react-native-reanimated/plugin',
      [
        'module-resolver',
        {
          root: ['./'],
          alias: {
            '@': './',
            '@/components': './components',
            '@/lib': './lib',
            '@/hooks': './hooks',
            '@/stores': './stores',
            '@/types': './types',
            '@/utils': './utils',
            '@/ports': './ports',
            '@/adapters': './adapters',
          },
        },
      ],
    ],
  }
}
