# miku-jtd2md-skills

一太郎をインストールせずに、手元の一太郎文書（`.jtd`）を Markdown に変換できます。エージェントに「報告書.jtd を Markdown にして、画像も取り出して」と頼むだけで、同梱の [miku-jtd2md](https://github.com/igapyon/miku-jtd2md) CLI が変換します。

昔の一太郎文書を検索したいときや、報告書の表を新しい原稿に取り込みたいときに使えます。文書の読み取り、表やルビの復元、画像の抽出はすべて CLI が担当します。**このスキルは、エージェントが依頼に合わせて CLI を起動し、結果を確認するためのガイドです。**

ローカルでコマンドを実行できるエージェントと **Node.js 22 以降または Java 8 以降** があれば使えます。配布 ZIP には CLI と JTD の読み取りに必要なライブラリが含まれているので、追加のライブラリのインストールや `npm install` は不要です。スキルの起動処理と CLI による変換は手元の端末で完結し、外部サービスへの文書のアップロードや追加のネットワーク通信も不要です。エージェント自体の通信は、利用するサービスや設定によります。

## 最初の 1 件を変換する

1. [GitHub Releases](https://github.com/igapyon/miku-jtd2md-skills/releases) から `igapyon-miku-jtd2md-skills-<version>.zip` をダウンロードして展開します。
2. 展開した `skills/igapyon-miku-jtd2md` をフォルダーごとエージェントのスキル置き場にコピーします。Codex での配置先は `~/.codex/skills/igapyon-miku-jtd2md/` です。
3. エージェントから読める場所に文書を置き、次のように頼みます。

> 報告書.jtd を Markdown に変換して、報告書.md に保存してください。変換中に警告が出たら教えてください。

スキルの手順に沿って、エージェントが出力ファイルを確認し、保存先と警告を知らせます。CLI が一度に扱うのはローカルの JTD 1 件（最大 64 MiB）です。既存のファイルを保護するため、再実行するときは新しい出力先を指定してください。

## 画像と変換レポートも保存する

> 報告書.jtd を result/報告書.md に変換してください。埋め込み画像は result/images/ に取り出し、変換レポートは result/summary.txt に保存してください。

| 出力先 | 内容 |
| --- | --- |
| `result/報告書.md` | 本文と、画像を参照する相対リンク |
| `result/images/` | 抽出できた JPEG・PNG と、画像の一覧を記録した `manifest.json` |
| `result/summary.txt` | Markdown のバイト数、警告件数、注意事項、個別の警告 |

画像の保存先には新しいディレクトリを指定します。Markdown と画像を一緒に共有するときは、`result/` ごと渡すと画像リンクを保てます。

## CLI が復元できるもの

保存形式や文書の作り方によって、読み取れる要素が変わります。

| 一太郎の文書にあるもの | Markdown での表現 |
| --- | --- |
| 本文と段落 | テキストと改行。見出しやリストも一部復元 |
| 文字装飾 | 太字・斜体・下線・取り消し線を一部復元 |
| ルビ | 親文字と読みを HTML の `<ruby>` 要素で表示 |
| 外部リンクとコメント | Markdown のリンクと脚注 |
| 文字枠や罫線で区切った表 | 行と列を Markdown の表に変換。位置を特定できた表は本文中に、それ以外は末尾に配置 |
| 結合セル | 左のセルとの結合は `←M←`、上のセルとの結合は `↑M↑` で表示 |

同梱 CLI 0.7.1 では罫線表の復元範囲が広がり、破損したセル終端からの復旧時には警告が出ます。単一の文書シートから本文を読み取れます。複数シートなどの未対応構成は検出されます。

表の位置や画像、文字の並びが重要な文書では、警告とあわせて元文書と変換結果を照合してください。詳しい変換例や対応範囲は [CLI の README](https://github.com/igapyon/miku-jtd2md/blob/v0.7.1/README.md) にあります。

## Java 版 CLI を使う

[Java 版 CLI 0.7.1](https://github.com/igapyon/miku-jtd2md-java/releases/tag/v0.7.1) も同梱しています。エージェントは Java 8 以降があれば、Node.js を使わずに JAR を直接実行できます。実行前に manifest の SHA-256 と照合します。利用者が実行環境を指定しない場合、Node.js 22 以降を優先し、使えなければ Java を選びます。利用者が Java 版を指定した場合も Java を使います。

## スキルから CLI を起動する仕組み

[SKILL.md](skills/igapyon-miku-jtd2md/SKILL.md) は、依頼に応じた出力先やオプションの選び方と、変換後に確認する項目をエージェントに伝えます。Node.js 版の起動スクリプトは CLI の SHA-256 を [runtime-manifest.json](skills/igapyon-miku-jtd2md/runtime/runtime-manifest.json) と照合し、CLI の出力と終了コードをエージェントに渡します。

Codex の配置先から同じ処理を直接実行する例です。

```sh
node "$HOME/.codex/skills/igapyon-miku-jtd2md/lib/run-miku-jtd2md.mjs" ./報告書.jtd \
  --out ./result/報告書.md \
  --assets-dir ./result/images \
  --summary-out ./result/summary.txt
```

利用できるオプションと出力の確認方法は [CLI リファレンス](skills/igapyon-miku-jtd2md/references/INDEX.md) を参照してください。

## ビルドと配布

リポジトリのルートで `npm run build` を実行すると、テストと配布物の検証を行い、`bundle/igapyon-miku-jtd2md-skills-0.7.1.zip` を生成します。`npm test` でテストだけを実行できます。CI では Node.js 22 と 24 でビルドします。

スキルの版数は 0.7.1、同梱 Node.js 版および Java 版 CLI は 0.7.1 です。`package.json` の版数に `v` を付けたタグ（例 `v0.7.1`）で GitHub Release を公開すると、ワークフローが ZIP をビルドして添付します。

- `skills/igapyon-miku-jtd2md/` に配布するスキルと CLI を収めています。
- `scripts/` にビルドと検証用のスクリプト、`tests/` に配布物のテストがあります。
- 一時作業には `workplace/` を使います。Git で管理するのは直下の `.gitkeep` のみです。

## ライセンス

[LICENSE](LICENSE)
