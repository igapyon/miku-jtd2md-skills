#!/usr/bin/env node

import fs from "node:fs";
import path from "node:path";
import { spawnSync } from "node:child_process";
import { createHash } from "node:crypto";
import { fileURLToPath } from "node:url";

const SKILL_ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const DEFAULT_RUNTIME_DIR = path.resolve(SKILL_ROOT, "runtime");
const MANIFEST_NAME = "runtime-manifest.json";
const RUNTIME_NAME = /^miku-jtd2md-(\d+(?:\.\d+)+)\.mjs$/;
const SHA256 = /^[a-f0-9]{64}$/;

export function findRuntimeArtifact(runtimeDir = DEFAULT_RUNTIME_DIR) {
  if (!fs.existsSync(runtimeDir)) {
    throw new Error(`miku-jtd2md runtime directory is missing: ${runtimeDir}`);
  }

  const manifest = loadRuntimeManifest(runtimeDir);
  const runtimePath = path.resolve(runtimeDir, manifest.executable.file);
  if (path.dirname(runtimePath) !== path.resolve(runtimeDir)) {
    throw new Error("Runtime manifest executable file must be a plain file name");
  }
  if (!fs.existsSync(runtimePath)) {
    throw new Error(
      `Manifest-declared miku-jtd2md runtime is missing: ${runtimePath}`
    );
  }

  const match = RUNTIME_NAME.exec(manifest.executable.file);
  if (!match || match[1] !== manifest.executable.version) {
    throw new Error(
      "Runtime manifest file name and executable version do not match"
    );
  }

  verifyRuntimeArtifact(runtimePath, manifest.executable.sha256);
  return runtimePath;
}

export function loadRuntimeManifest(runtimeDir = DEFAULT_RUNTIME_DIR) {
  const manifestPath = path.resolve(runtimeDir, MANIFEST_NAME);
  if (!fs.existsSync(manifestPath)) {
    throw new Error(`miku-jtd2md runtime manifest is missing: ${manifestPath}`);
  }

  const manifest = JSON.parse(fs.readFileSync(manifestPath, "utf8"));
  if (
    manifest.schemaVersion !== 1
    || manifest.product !== "miku-jtd2md"
    || typeof manifest.executable !== "object"
    || manifest.executable === null
    || typeof manifest.executable.file !== "string"
    || typeof manifest.executable.version !== "string"
    || manifest.executable.role !== "cli"
    || typeof manifest.executable.sha256 !== "string"
    || !SHA256.test(manifest.executable.sha256)
  ) {
    throw new Error(`Invalid miku-jtd2md runtime manifest: ${manifestPath}`);
  }
  return manifest;
}

export function verifyRuntimeArtifact(runtimePath, expectedSha256) {
  const actualSha256 = createHash("sha256")
    .update(fs.readFileSync(runtimePath))
    .digest("hex");
  if (actualSha256 !== expectedSha256) {
    throw new Error(
      `Runtime SHA-256 mismatch: expected ${expectedSha256}, got ${actualSha256}`
    );
  }
  return actualSha256;
}

export function runRuntime(args, options = {}) {
  const runtimeDir = options.runtimeDir ?? DEFAULT_RUNTIME_DIR;
  let command = process.execPath;
  let runtimeArgs = args;
  let runtimePath;
  if (args[0] === "--runtime") {
    if (!["node", "java"].includes(args[1])) throw new Error("--runtime must be node or java");
    runtimeArgs = args.slice(2);
    if (args[1] === "java") {
      const artifact = loadRuntimeManifest(runtimeDir).java;
      if (!artifact || artifact.role !== "cli" || typeof artifact.file !== "string" ||
          !/^miku-jtd2md-(\d+(?:\.\d+)+)\.jar$/.test(artifact.file) ||
          artifact.file !== `miku-jtd2md-${artifact.version}.jar` ||
          typeof artifact.sha256 !== "string" || !SHA256.test(artifact.sha256)) {
        throw new Error("Invalid Java runtime manifest");
      }
      runtimePath = path.resolve(runtimeDir, artifact.file);
      verifyRuntimeArtifact(runtimePath, artifact.sha256);
      command = "java";
    }
  }
  runtimePath ??= findRuntimeArtifact(runtimeDir);
  return spawnSync(command, command === "java" ? ["-jar", runtimePath, ...runtimeArgs] : [runtimePath, ...runtimeArgs], {
    cwd: options.cwd,
    env: options.env ?? process.env,
    stdio: options.stdio ?? "inherit",
    encoding: options.encoding
  });
}

function isMainModule() {
  if (process.argv[1] === undefined) {
    return false;
  }
  return fs.realpathSync(path.resolve(process.argv[1]))
    === fs.realpathSync(fileURLToPath(import.meta.url));
}

if (isMainModule()) {
  try {
    const result = runRuntime(process.argv.slice(2));
    if (result.error) {
      throw result.error;
    }
    if (result.signal) {
      process.stderr.write(
        `miku-jtd2md runtime stopped by signal ${result.signal}\n`
      );
      process.exitCode = 3;
    } else {
      process.exitCode = result.status ?? 3;
    }
  } catch (error) {
    process.stderr.write(
      `${error instanceof Error ? error.message : String(error)}\n`
    );
    process.exitCode = 3;
  }
}
