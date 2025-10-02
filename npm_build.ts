import { build, emptyDir } from "@deno/dnt";
import denoJson from "./deno.json" with { type: "json" };

await emptyDir("./npm");

await build({
  entryPoints: [{
    kind: 'bin',
    name: 'godot-docs-mcp',
    path: './src/index.ts',
  }],
  outDir: "./npm",
  shims: { deno: true },
  typeCheck: false,
  test: false,
  package: {
    name: denoJson.name,
    version: denoJson.version,
    license: "MIT",
    bin: {
      "godot-docs-mcp": "./src/index.ts",
    },
  },
});
