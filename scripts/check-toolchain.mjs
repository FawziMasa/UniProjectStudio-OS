import { readFileSync } from "node:fs";
import assert from "node:assert/strict";

const read = (path) => readFileSync(path, "utf8");
const root = JSON.parse(read("package.json"));
const lock = JSON.parse(read("package-lock.json"));

assert.equal(
  process.versions.node,
  root.engines.node,
  "Use the pinned Node version",
);
assert.equal(read(".node-version").trim(), root.engines.node);
assert.equal(root.packageManager, `npm@${root.engines.npm}`);
assert.equal(
  process.env.npm_config_user_agent?.split(" ")[0],
  `npm/${root.engines.npm}`,
  "Use the pinned npm version",
);
assert.equal(lock.lockfileVersion, 3);

for (const folder of [".", ...root.workspaces]) {
  const manifest = JSON.parse(read(`${folder}/package.json`));
  assert.equal(manifest.private, true, `${folder} should not be publishable`);
  for (const field of ["dependencies", "devDependencies", "overrides"]) {
    for (const [name, version] of Object.entries(manifest[field] ?? {})) {
      assert.match(version, /^\d+\.\d+\.\d+$/, `Pin ${name} in ${folder}`);
    }
  }
}

const inventory = new Map();
for (const [path, pkg] of Object.entries(lock.packages)) {
  if (!path.includes("node_modules/")) continue;
  if (pkg.link) {
    assert.ok(
      root.workspaces.includes(pkg.resolved),
      `Unexpected link in ${path}`,
    );
    continue;
  }
  assert.equal(
    new URL(pkg.resolved).origin,
    "https://registry.npmjs.org",
    `Check package source for ${path}`,
  );
  assert.match(pkg.integrity, /^sha512-[A-Za-z0-9+/]{86}==$/);
  const license = pkg.license ?? "See package LICENSE";
  inventory.set(license, (inventory.get(license) ?? 0) + 1);
  if (!pkg.license)
    console.log(`Check bundled license for ${path}@${pkg.version}`);
}
console.log(
  "Lockfile license metadata (includes optional targets)",
  Object.fromEntries(inventory),
);
