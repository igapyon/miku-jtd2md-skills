# CLI reference

The bundled CLI comes from [miku-jtd2md v0.5.0](https://github.com/igapyon/miku-jtd2md/releases/tag/v0.5.0). See [the runtime manifest](../runtime/runtime-manifest.json) for its checksum. Run `node "<skill-dir>/lib/run-miku-jtd2md.mjs" --help` for the CLI contract. The launcher preserves the CLI output and exit status.

- The CLI accepts one local JTD file up to 64 MiB. It writes UTF-8 Markdown to stdout by default and sends warnings and errors to stderr.
- Use `--out` for a Markdown file and `--summary-out` for a separate report. The CLI protects existing output files.
- YAML front matter is included by default. Use `--front-matter exclude` when the user wants only Markdown content.
- With `--assets-dir`, inspect the image manifest and check that the Markdown links resolve. Keep relative paths when moving the outputs.
- Extraction is experimental. Check headings, lists, tables, images, and comments against the source wherever possible. Report what could be verified and any extraction warnings.
