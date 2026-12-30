# CLI reference

The bundled CLI comes from [miku-jtd2md v0.7.1](https://github.com/igapyon/miku-jtd2md/releases/tag/v0.7.1). See [the runtime manifest](../runtime/runtime-manifest.json) for its checksum. Run `node "<skill-dir>/lib/run-miku-jtd2md.mjs" --help` for the CLI contract. The launcher preserves the CLI output and exit status.

- The CLI accepts one local JTD file up to 64 MiB. It writes UTF-8 Markdown to stdout by default and sends warnings and errors to stderr.
- Use `--out` for a Markdown file and `--summary-out` for a separate report. The CLI protects existing output files.
- YAML front matter is included by default. Use `--front-matter exclude` when the user wants only Markdown content.
- With `--assets-dir`, inspect the image manifest and check that the Markdown links resolve. Keep relative paths when moving the outputs.
- Extraction is experimental. Check headings, lists, tables, images, and comments against the source wherever possible. Report what could be verified and any extraction warnings.

- Version 0.7.1 warns when it recovers from a damaged table cell terminator. Compare the recovered table with the source. It reads text from a single document sheet and detects unsupported layouts such as multiple sheets.

The Java CLI is bundled from [miku-jtd2md-java v0.7.1](https://github.com/igapyon/miku-jtd2md-java/releases/tag/v0.7.1); its checksum is in the manifest. For Java 8 or later, verify the JAR SHA-256 against `java.sha256` in the manifest with an available local checksum tool, then run `java -jar "<skill-dir>/runtime/miku-jtd2md-0.7.1.jar" ...` directly. Do not run an unverified JAR. Node.js is not required for this path.
