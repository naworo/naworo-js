import fs from "node:fs";
import path from "node:path";

const rootDir = process.cwd();
const rootPackagePath = path.join(rootDir, "package.json");
const rootPackage = JSON.parse(
    fs.readFileSync(rootPackagePath, "utf8")
);

const version = rootPackage.version;

if (!version || typeof version !== "string") {
    throw new Error("Root package.json is missing a valid version");
}

const packageConfigs = [
    {
        file: path.join(rootDir, "packages/data-base/package.json"),
        updateDependencies: true
    },
    {
        file: path.join(rootDir, "packages/tool/package.json"),
        updateDependencies: true
    },
    {
        file: path.join(rootDir, "packages/user/package.json"),
        updateDependencies: true
    },
    {
        file: path.join(rootDir, "packages/ui-js/package.json"),
        updateDependencies: true
    },
    {
        file: path.join(rootDir, "packages/ui-vue/package.json"),
        updateDependencies: true
    }
];

const internalPackages = new Set([
    "@naworo-js/data-base",
    "@naworo-js/tool",
    "@naworo-js/user",
    "@naworo-js/ui-js",
    "@naworo-js/ui-vue"
]);

for (const config of packageConfigs) {
    const packageJson = JSON.parse(
        fs.readFileSync(config.file, "utf8")
    );

    packageJson.version = version;

    if (config.updateDependencies) {
        for (const field of [
            "dependencies",
            "devDependencies",
            "peerDependencies",
            "optionalDependencies"
        ]) {
            const deps = packageJson[field];

            if (!deps) {
                continue;
            }

            for (const dependencyName of Object.keys(deps)) {
                if (internalPackages.has(dependencyName)) {
                    if (typeof deps[dependencyName] === "string"
                        && deps[dependencyName].startsWith("workspace:")) {
                        continue;
                    }
                    deps[dependencyName] = version;
                }
            }
        }
    }

    fs.writeFileSync(
        config.file,
        `${JSON.stringify(packageJson, null, 2)}\n`,
        "utf8"
    );
}

console.log(`Synchronized workspace package versions to ${version}`);
