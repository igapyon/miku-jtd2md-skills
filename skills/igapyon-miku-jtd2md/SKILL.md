---
name: igapyon-miku-jtd2md
description: Convert a local Ichitaro (.jtd) document to Markdown, optionally extracting embedded JPEG and PNG images. Use when the user asks to extract text or Markdown from an Ichitaro JTD file, or explicitly requests miku-jtd2md.
---

# miku-jtd2md

Convert one local JTD file at a time. If the user requests a runtime, use it when available. Otherwise prefer Node.js 22 or later; if it is unavailable and Java 8 or later is available, use Java. Tell the user if the requested runtime is unavailable. Do not require Node.js when using Java.

For Node.js, use the launcher, which verifies the artifact against the runtime manifest:

```sh
node "<skill-dir>/lib/run-miku-jtd2md.mjs" "<input.jtd>" --out "<output.md>"
```

For Java, verify the JAR's SHA-256 against the `java.sha256` value in `runtime/runtime-manifest.json` using an available local checksum tool before execution. If verification is unavailable or fails, do not execute the JAR; report the problem. Then run the manifest's `java.file` directly, for example:

```sh
java -jar "<skill-dir>/runtime/miku-jtd2md-0.7.1.jar" "<input.jtd>" --out "<output.md>"
```

- Use the local input and output paths requested by the user. Choose a fresh output path if needed and report where the result was saved.
- Add `--assets-dir "<new-directory>"` when extracting embedded images. Keep the Markdown and asset directory together so relative links resolve.
- Keep stdout, stderr, and the exit status available. Confirm that the Markdown exists and report its path, any requested assets, and extraction warnings.
- See [the CLI reference](references/INDEX.md) for output options and checks.
