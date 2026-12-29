# miku-jtd2md-skills

Agent Skill for converting one local Ichitaro JTD document to Markdown with the bundled [miku-jtd2md](https://github.com/igapyon/miku-jtd2md) CLI. The upstream runtime is v0.5.3. Node.js 22 or later is required.

Unzip the release ZIP or build it locally, then copy the extracted `skills/igapyon-miku-jtd2md` directory into your agent's skills directory. For Codex, use `~/.codex/skills/`. Ask the agent to convert a local Ichitaro JTD file to Markdown and optionally extract images.

```sh
npm run build
```

The build runs bundle verification and writes `bundle/igapyon-miku-jtd2md-skills-0.5.3.zip`. The skill package version is in `package.json`; release tags use `v<version>`. Publishing a matching GitHub Release builds and attaches the ZIP.

Keep temporary work under `workplace/`. Git tracks only its `.gitkeep`, and local skill deployments stay outside the repository.

The skill launcher reads the runtime manifest and checks the CLI's SHA-256 before it runs. The manifest and launcher follow the structure of [miku-json2xlsx-skills](https://github.com/igapyon/miku-json2xlsx-skills). The output handling follows [miku-md2formats-skills](https://github.com/igapyon/miku-md2formats-skills), including explicit output paths, opt-in secondary files, and reporting conversion diagnostics.
