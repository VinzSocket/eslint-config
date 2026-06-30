import { defineConfig, globalIgnores } from "eslint/config";
import typescriptEslint from "@typescript-eslint/eslint-plugin";
import simpleImportSort from "eslint-plugin-simple-import-sort";
import tsParser from "@typescript-eslint/parser";
import security from "eslint-plugin-security";
import sonarjs from "eslint-plugin-sonarjs";
import unicorn from "eslint-plugin-unicorn";
import promise from "eslint-plugin-promise";
import noSecrets from "eslint-plugin-no-secrets";
import unusedImports from "eslint-plugin-unused-imports";
import nodePlugin from "eslint-plugin-n";
import globals from "globals";
import stylistic from "@stylistic/eslint-plugin";
import regexpPlugin from "eslint-plugin-regexp";
import jsdoc from "eslint-plugin-jsdoc";

export default defineConfig([
    globalIgnores([
        "**/dist/**",
        "**/build/**",
        "**/node_modules/**",
        "**/*.min.js",
        "**/coverage/**",
        "**/baileys_auth_info/**",
        "**/auth_info_baileys/**",
        "**/session/**" // Tambahan folder session umum
    ]),
    {
        plugins: {
            "@typescript-eslint": typescriptEslint,
            "simple-import-sort": simpleImportSort,
            security,
            sonarjs,
            unicorn,
            promise,
            "no-secrets": noSecrets,
            "unused-imports": unusedImports,
            "n": nodePlugin,
            "@stylistic": stylistic,
            "regexp": regexpPlugin,
            "jsdoc": jsdoc
        },

        languageOptions: {
            globals: {
                ...globals.node,
                ...globals.es2021
            },
            parser: tsParser,
            parserOptions: {
                project: true, 
            },
            ecmaVersion: "latest", 
            sourceType: "module",
        },

        rules: {
            // --- Core & TypeScript Logic Rules ---
            "max-depth": ["error", 4],
            "eqeqeq": "error",
            "no-var": "error",
            "no-eval": "error",
            "no-implied-eval": "error",
            "no-new-func": "error",
            "no-self-compare": "error",
            "no-template-curly-in-string": "error",
            "no-unmodified-loop-condition": "error",
            "no-promise-executor-return": "error",
            "require-atomic-updates": "error",
            "no-async-promise-executor": "error",
            "max-params": ["warn", 5],
            "no-console": ["warn", { allow: ["warn", "error", "info"] }],
            "camelcase": ["error", { ignoreGlobals: true, ignoreImports: true }],
            "no-unneeded-ternary": ["error"],
            "no-constant-condition": ["error"],
            "no-constant-binary-expression": "error",
            "func-names": ["error", "never"],
            "func-style": ["error", "declaration", { allowArrowFunctions: true }],
            "prefer-const": "error",
            "prefer-arrow-callback": "error",

            "@typescript-eslint/no-misused-promises": ["error", {
                checksSpreads: true,
                checksVoidReturn: false,
                checksConditionals: true,
            }],
            "@typescript-eslint/prefer-optional-chain": ["error"],
            "@typescript-eslint/no-unnecessary-type-assertion": ["error"],
            "@typescript-eslint/no-unnecessary-type-constraint": ["error"],
            "@typescript-eslint/no-redundant-type-constituents": ["error"],
            "@typescript-eslint/no-inferrable-types": ["error"],
            "@typescript-eslint/no-explicit-any": ["warn", { ignoreRestArgs: true }],
            "@typescript-eslint/return-await": ["error", "in-try-catch"],
            "@typescript-eslint/no-floating-promises": ["error", { ignoreVoid: true }],
            "@typescript-eslint/await-thenable": "error",
            "@typescript-eslint/no-misused-spread": "error",
            "@typescript-eslint/no-unused-vars": "off", // Dihandle oleh unused-imports
            "no-unused-vars": "off",

            "no-restricted-syntax": ["error", {
                selector: "TSEnumDeclaration",
                message: "Don't declare enums, use literals instead",
            }],

            // --- Stylistic Rules (Modern Replacement for deprecated core rules) ---
            "@stylistic/indent": ["error", "tab"],
            "@stylistic/quotes": ["error", "single", { avoidEscape: true }],
            "@stylistic/semi": ["error", "never"],
            "@stylistic/object-curly-spacing": ["error", "always"],
            "@stylistic/space-in-parens": ["error", "never"],
            "@stylistic/brace-style": ["error", "1tbs"],
            "@stylistic/linebreak-style": ["error", "unix"],
            "@stylistic/space-before-function-paren": ["error", "never"],
            "@stylistic/no-trailing-spaces": "error",
            "@stylistic/no-multi-spaces": "error",
            "@stylistic/space-infix-ops": "error",
            "@stylistic/arrow-spacing": ["error"],
            "@stylistic/implicit-arrow-linebreak": ["error", "beside"],
            "@stylistic/no-multiple-empty-lines": ["error", { max: 1, maxEOF: 0 }],
            "@stylistic/space-before-blocks": "error",
            "@stylistic/comma-spacing": "error",
            "@stylistic/jsx-quotes": ["error", "prefer-single"],
            "@stylistic/keyword-spacing": ["error", {
                overrides: {
                    if: { after: false },
                    for: { after: false },
                    while: { after: false },
                    catch: { after: false },
                },
            }],
            "@stylistic/padding-line-between-statements": ["error", 
                { blankLine: "always", prev: "function", next: "*" },
                { blankLine: "always", prev: "block-like", next: "*" },
                { blankLine: "always", prev: "import", next: "block-like" }
            ],

            // --- Imports Management ---
            "simple-import-sort/imports": ["error", {
                groups: [[
                    "^@?\\w",
                    "^(components|modules|utils|handlers|commands)(/.*|$)", // Ditambah folder standar bot
                    "^\\u0000",
                    "^\\.\\.(?!/?$)",
                    "^\\.\\./?$",
                    "^\\./(?=.*/)(?!/?$)",
                    "^\\.(?!/?$)",
                    "^\\./?$",
                ]],
            }],
            "unused-imports/no-unused-imports": "error",
            "unused-imports/no-unused-vars": ["warn", {
                vars: "all",
                varsIgnorePattern: "^_",
                args: "after-used",
                argsIgnorePattern: "^_",
            }],

            // --- Bot Specific: RegExp Optimization & Safety ---
            ...regexpPlugin.configs.recommended.rules,
            "regexp/no-super-linear-backtracking": "error", // Cegah ReDoS attack via command bot
            "regexp/prefer-w": "error",
            "regexp/prefer-d": "error",

            // --- Bot Specific: JSDoc (Dokumentasi Handler) ---
            "jsdoc/require-jsdoc": ["warn", {
                publicOnly: true,
                require: { ArrowFunctionExpression: true, ClassDeclaration: true, FunctionDeclaration: true, MethodDefinition: true }
            }],
            "jsdoc/require-param": "warn",
            "jsdoc/require-returns": "warn",

            // --- Security Hardening ---
            "security/detect-object-injection": "off",
            "security/detect-non-literal-fs-filename": "warn",
            "security/detect-non-literal-regexp": "warn",
            "security/detect-unsafe-regex": "error", // Diperkuat dengan plugin-regexp di atas
            "security/detect-eval-with-expression": "error",
            "security/detect-no-csrf-before-method-override": "error",
            "security/detect-buffer-noassert": "error",
            "security/detect-child-process": "warn",
            "security/detect-disable-mustache-escape": "error",
            "security/detect-new-buffer": "error",
            "security/detect-possible-timing-attacks": "warn",
            "security/detect-pseudoRandomBytes": "error",
            "no-secrets/no-secrets": ["error", {
                tolerance: 4.2,
                ignoreContent: ["^[A-Za-z]+$"],
            }],

            // --- Promise Hygiene ---
            "promise/always-return": "off",
            "promise/no-return-wrap": "error",
            "promise/param-names": "error",
            "promise/catch-or-return": ["error", { allowFinally: true }],
            "promise/no-nesting": "warn",
            "promise/no-promise-in-callback": "warn",
            "promise/no-callback-in-promise": "warn",
            "promise/no-new-statics": "error",
            "promise/no-return-in-finally": "warn",
            "promise/valid-params": "warn",

            // --- Cognitive Complexity ---
            "sonarjs/cognitive-complexity": ["warn", 20],
            "sonarjs/no-identical-functions": "warn",
            "sonarjs/no-duplicate-string": "off",
            "sonarjs/no-collapsible-if": "warn",
            "sonarjs/no-redundant-boolean": "error",
            "sonarjs/no-small-switch": "warn",
            "sonarjs/no-all-duplicated-branches": "error",
            "sonarjs/no-element-overwrite": "error",
            "sonarjs/no-extra-arguments": "error",
            "sonarjs/no-identical-conditions": "error",
            "sonarjs/no-identical-expressions": "error",
            "sonarjs/no-one-iteration-loop": "error",
            "sonarjs/no-use-of-empty-return-value": "error",

            // --- Unicorn Modern Best Practices ---
            "unicorn/no-array-push-push": "error",
            "unicorn/no-instanceof-array": "error",
            "unicorn/no-unnecessary-await": "error",
            "unicorn/no-useless-fallback-in-spread": "error",
            "unicorn/no-useless-promise-resolve-reject": "error",
            "unicorn/no-useless-spread": "error",
            "unicorn/prefer-array-find": "warn",
            "unicorn/prefer-array-some": "warn",
            "unicorn/prefer-includes": "warn",
            "unicorn/prefer-optional-catch-binding": "error",
            "unicorn/prefer-regexp-test": "warn",
            "unicorn/prefer-string-starts-ends-with": "warn",
            "unicorn/throw-new-error": "error",
            "unicorn/no-process-exit": "warn",
            "unicorn/error-message": "error",

            // --- Node.js API Checks ---
            "n/no-deprecated-api": "warn",
            "n/no-extraneous-import": "error",
            "n/no-process-exit": "off", 
        },
    },
]);
          
