import antfu from '@antfu/eslint-config'

export default antfu({
    vue: {
        a11y: true,
    },
    ignores: [
        'src/components/ui',
    ],
    stylistic: {
        indent: 4, // 4, or 'tab'
        quotes: 'single', // or 'double'
    },
})
