import { build, emptyDir } from "@deno/dnt";
import denoJson from "./deno.json" with { type: "json" };

await emptyDir("./npm");

await build({
  entryPoints: ["./src/index.ts"],
  outDir: "./npm",
  shims: { deno: true },
  typeCheck: false,
  test: false,
  package: {
    name: denoJson.name,
    version: denoJson.version,
    license: "MIT",
  },
});
