---
name: igapyon-miku-jtd2md
description: Convert a local Ichitaro (.jtd) document to Markdown, optionally extracting embedded JPEG and PNG images. Use when the user asks to extract text or Markdown from an Ichitaro JTD file, or explicitly requests miku-jtd2md.
---

# miku-jtd2md

Convert one local JTD file at a time using the bundled Node.js CLI. Use Node.js 22 or later. The launcher resolves the CLI from the installed skill's runtime manifest and verifies its SHA-256 before execution.

```sh
node "<skill-dir>/lib/run-miku-jtd2md.mjs" "<input.jtd>" --out "<output.md>"
```

- Use the local input and output paths requested by the user. Choose a fresh output path if needed and report where the result was saved.
- Add `--assets-dir "<new-directory>"` when extracting embedded images. Keep the Markdown and asset directory together so relative links resolve.
- Keep stdout, stderr, and the exit status available. Confirm that the Markdown exists and report its path, any requested assets, and extraction warnings.
- See [the CLI reference](references/INDEX.md) for output options and checks.
