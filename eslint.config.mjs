import tseslint from "typescript-eslint";

export default [
  {
    ignores: [
      "**/dist/**",
      "test-results/**",
      "playwright-report/**",
      "coverage/**",
    ],
  },
  ...tseslint.configs.recommended,
  {
    files: ["**/*.cjs"],
    rules: { "@typescript-eslint/no-require-imports": "off" },
  },
  {
    files: ["frontend/**/*.tsx", "frontend/**/*.ts", "shared/**/*.ts"],
    rules: {
      "no-restricted-imports": [
        "error",
        {
          patterns: [
            "@ups/backend",
            "@ups/database",
            "**/backend/**",
            "**/database/**",
            "@nestjs/*",
            "prisma",
            "@prisma/*",
            "node:*",
          ],
        },
      ],
    },
  },
];
