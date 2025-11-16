import { defineConfig } from "tsup";

export default defineConfig({
  entry: ["src/index.ts"],
  format: ["cjs", "esm"],
  tsconfig: "tsconfig.lib.json",
  dts: true,
  clean: true,
  external: [
    "react",
    "react-dom",
    "@langchain/langgraph-sdk",
    "@radix-ui/*",
    "lucide-react",
    "class-variance-authority",
    "clsx",
    "tailwind-merge",
    "uuid",
    "date-fns",
    "use-stick-to-bottom",
    "react-markdown",
    "react-syntax-highlighter",
    "remark-gfm",
    "sonner",
    "swr",
    "nuqs",
  ],
  banner: {
    js: '"use client";',
  },
});
