import js from "@eslint/js";
import tsPlugin from "@typescript-eslint/eslint-plugin";
import stylisticPlugin from "@stylistic/eslint-plugin";
import reactPlugin from 'eslint-plugin-react';
import reactHooksPlugin from 'eslint-plugin-react-hooks';
import reactRefreshPlugin from "eslint-plugin-react-refresh";
import tsParser from "@typescript-eslint/parser";
import globals from "globals";
import prettierPlugin from 'eslint-plugin-prettier';
import eslintConfigPrettier from 'eslint-config-prettier';
import jestPlugin from 'eslint-plugin-jest';

export default [
  {
    ignores: [
      "**/node_modules/",
      "**/dist/",
      "**/vite-env.d.ts",
      "**/vite.config.ts",
      "**/.pnp.cjs",
      "**/.pnp.loader.mjs",
      "**/eslint.config.js",
      "**/jest.config.ts",
      "**/setupTests.ts",
      "**/jest.polyfills.ts",
      "**/.yarn/*",
      "**/*.test.*",
    ],
  },
  js.configs.recommended,
  {
    files: ['**/*.{ts,tsx}', '**/*.test.js', '**/*.test.ts', '**/*.test.tsx'],
    languageOptions: {
      ecmaVersion: 2021,
      sourceType: 'module',
      parser: tsParser,
      parserOptions: {
        project: "./tsconfig.json",
        ecmaFeatures: { jsx: true },
      },
      globals: {
        ...globals.browser,
        ...globals.es2025,
        ...globals.node,
        ...globals.jest,
      },
    },
    plugins: {
      "@typescript-eslint": tsPlugin,
      "@stylistic": stylisticPlugin,
      "react": reactPlugin,
      "react-hooks": reactHooksPlugin,
      "react-refresh": reactRefreshPlugin,
      "prettier": prettierPlugin,
      "jest": jestPlugin,
    },
    settings: {
      react: { version: "detect" },
      "import/resolver": {
        alias: {
          map: [
            ["@src", "./src"],
            ["@features", "./src/features"],
            ["@store", "./src/store"],
            ["@api", "./src/api"],
            ["@hooks", "./src/hooks"],
            ["@components", "./src/components"],
            ["@utils", "./src/utils"],
            ["@assets", "./src/assets"],
            ["@routes", "./src/routes"],
            ["@pages", "./src/pages"],
          ],
          extensions: [".ts", ".tsx", ".js", ".jsx", ".json"],
        },
      },
    },
    rules: {
      ...tsPlugin.configs['recommended'].rules,
      ...tsPlugin.configs['recommended-requiring-type-checking'].rules,
      ...reactPlugin.configs.recommended.rules,
      ...jestPlugin.configs.recommended.rules,
      "react/react-in-jsx-scope": "off",
      "react-hooks/rules-of-hooks": "error",
      "react-hooks/exhaustive-deps": "error",
      "no-empty-function": "off",
      "@typescript-eslint/no-empty-function": "off",
      "no-unused-vars": "off",
      "@typescript-eslint/consistent-type-definitions": "off",
      "@typescript-eslint/restrict-template-expressions": "off",
      "@typescript-eslint/no-unnecessary-condition": "off",
      "@typescript-eslint/prefer-nullish-coalescing": "off",
      "@typescript-eslint/no-unused-vars": ["error", { 
            argsIgnorePattern: "^_",
            varsIgnorePattern: "^_",
            caughtErrorsIgnorePattern: "^_"
        }],

        "@stylistic/explicit-module-boundary-types": "off",
        "no-underscore-dangle": "off",
        "prefer-const": "error",
        "@typescript-eslint/consistent-type-imports": "error",
        "@stylistic/type-annotation-spacing": "error",

        "react/jsx-handler-names": ["error", {
            eventHandlerPrefix: "handle",
            eventHandlerPropPrefix: "on",
        }],

        "react/function-component-definition": [2, {
            namedComponents: "arrow-function",
        }],

        "@stylistic/jsx-pascal-case": [2, {
            allowAllCaps: true,
        }],

        "@typescript-eslint/naming-convention": ["error", {
            selector: "typeLike",
            format: ["PascalCase"],
        }],

        "@stylistic/no-empty-function": "off",

        // "no-param-reassign": ["error", {
        //     props: true,
        //     ignorePropertyModificationsFor: ["state"],
        // }],

        "react/hook-use-state": ["error", {
            allowDestructuredState: false,
        }],

        "@stylistic/jsx-curly-brace-presence": ["error", "always"],
        "@stylistic/jsx-closing-bracket-location": "error",

        "react/jsx-key": ["error", {
            checkFragmentShorthand: true,
            checkKeyMustBeforeSpread: true,
        }],

        "react/jsx-uses-react": "off",

        "react/jsx-filename-extension": [2, {
            extensions: [".ts", ".tsx"],
        }],

        "no-console": "warn",
        "@typescript-eslint/promise-function-async": "error",
        "@typescript-eslint/non-nullable-type-assertion-style": "off",

        "prettier/prettier": "error",
        ...eslintConfigPrettier.rules,

        "jest/no-disabled-tests": "off",
        "jest/no-focused-tests": "error",
        "jest/no-identical-title": "error",
        "jest/prefer-to-have-length": "warn",
        "jest/valid-expect": "error",
        "@typescript-eslint/no-explicit-any": "off",
        "@typescript-eslint/no-unsafe-assignment": "off", //Enable later
        "@typescript-eslint/no-unsafe-member-access": "off",  //Enable later
        "@typescript-eslint/no-floating-promises": "off",  //Enable later
        "@typescript-eslint/no-unsafe-arg": "off",  //Enable later
        "@typescript-eslint/no-unsafe-argument": "off",  //Enable later
        "@typescript-eslint/no-unsafe-call": "off",  //Enable later
        "@typescript-eslint/no-unsafe-return": "off",  //Enable later
    },
  },
];