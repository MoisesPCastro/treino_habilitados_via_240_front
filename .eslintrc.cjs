module.exports = {
    env: {
        browser: true,
        es2021: true,
        node: true,
    },
    extends: [
        'eslint:recommended',
        'plugin:react/recommended',
        'plugin:react-hooks/recommended',
        'plugin:@typescript-eslint/recommended',
        'prettier', 
    ],
    parser: '@typescript-eslint/parser',
    parserOptions: {
        ecmaFeatures: {
            jsx: true,
        },
        ecmaVersion: 'latest',
        sourceType: 'module',
    },
    plugins: [
        'react',
        'react-hooks',
        '@typescript-eslint',
    ],
    rules: {
        '@typescript-eslint/no-unused-vars': ['error', { argsIgnorePattern: '^_', varsIgnorePattern: '^_' }],
        'no-unused-vars': 'off', 
        
        'react/react-in-jsx-scope': 'off',
        
        'react/prop-types': 'off',
        
        'linebreak-style': ['error', 'unix'], 
        
        'quotes': ['error', 'single'], 
        
        'semi': ['error', 'never'], 
    },
    settings: {
        react: {
            version: 'detect',
        },
    },
};