import { cpSync, existsSync, mkdirSync, rmSync } from "node:fs";

const required = ["index.html", "assets/img/Sweb_hero1.j7s5LNTd_1TS73u.webp"];
for (const f of required) {
  if (!existsSync(f)) { console.error(`Missing required file: ${f}`); process.exit(1); }
}

rmSync("dist", { recursive: true, force: true });
mkdirSync("dist", { recursive: true });
cpSync("index.html", "dist/index.html");
cpSync("assets", "dist/assets", { recursive: true });
console.log("Build complete: dist/index.html + dist/assets/");
