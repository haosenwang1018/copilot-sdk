import * as esbuild from "esbuild";
import { globSync } from "glob";
import { execSync } from "child_process";

const entryPoints = globSync("src/**/*.ts");

await esbuild.build({
    entryPoints,
    outbase: "src",
    outdir: "dist",
    format: "esm",
    platform: "node",
    target: "es2022",
    sourcemap: false,
    outExtension: { ".js": ".js" },
    // Bundle vscode-jsonrpc to avoid Node.js v24 ESM subpath import issues
    // vscode-jsonrpc@8.2.1 lacks an exports field, causing ERR_PACKAGE_PATH_NOT_EXPORTED
    bundle: true,
    external: ["@github/copilot", "zod"],
});

// Generate .d.ts files
execSync("tsc", { stdio: "inherit" });
