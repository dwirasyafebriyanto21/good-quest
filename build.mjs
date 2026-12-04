import { cpSync, mkdirSync, rmSync, writeFileSync } from "node:fs";
import { resolve } from "node:path";

const root = process.cwd();
const output = resolve(root, "dist");
const supabaseUrl = (process.env.SUPABASE_URL || "").trim();
const supabaseAnonKey = (process.env.SUPABASE_ANON_KEY || "").trim();

if (Boolean(supabaseUrl) !== Boolean(supabaseAnonKey)) {
  throw new Error(
    "Set both SUPABASE_URL and SUPABASE_ANON_KEY, or leave both empty.",
  );
}

rmSync(output, { recursive: true, force: true });
mkdirSync(output, { recursive: true });

for (const file of ["index.html", "styles.css", "app.js", "favicon.svg"]) {
  cpSync(resolve(root, file), resolve(output, file));
}
cpSync(resolve(root, "assets"), resolve(output, "assets"), {
  recursive: true,
});
writeFileSync(
  resolve(output, "supabase-config.js"),
  `window.GOODQUEST_SUPABASE_CONFIG = Object.freeze(${JSON.stringify({
    url: supabaseUrl,
    anonKey: supabaseAnonKey,
  })});\n`,
);
