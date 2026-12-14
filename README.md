# smm2-data

『スーパーマリオメーカー 2』で2020年に投稿されたコースを対象に、未クリアのコース数やプレイヤー別のクリア数を集計するスクリプトです。

コースIDと職人IDの一覧を収録しています。**Discordのクリア報告ログと取得済みのJSONは含まれていません。**

## クリア報告を集計する

[2020-last10000](2020-last10000/) を例に、通信せずにランキングを作る手順です。
`main.pl` はWindowsのパス区切りを使います。

1. [input/level-ids.txt](2020-last10000/input/level-ids.txt) と同じフォルダに、UTF-8の `discord-log.txt` を置きます。
2. `2020-last10000` に移動し、`output` フォルダを作成します。
3. `perl main.pl` を実行します。

ログは次のように、クリア報告と残りコース数が続く形式を想定しています。

```text
Example has cleared "Sample" (83H-5KK-8JG)! The clear rate is now 1/100. This is their 1st clear.
There are 9,999 uncleared 2020 courses!
```

`output/` にランキング（`ranking.txt`）、クリア済み（`cleared-levels.txt`）と未クリア（`uncleared-levels.txt`）のID一覧が出力されます。
この例ではクリア済みが1件、未クリアが9,999件になります。ここでの「未クリア」は、読み込んだログにクリア報告が見つからなかったコースです。

## コース情報の取得と集計

以下は `2020-last10000` での操作です。取得にはNode.jsを使い、`tgrcode.com` にコースIDを送信します。

| コマンド | 処理内容 |
| --- | --- |
| `node get-jsons.mjs` | 未クリア一覧の全件を取得し、`json/` の既存ファイルも更新します。 |
| `node get-json.mjs` | クリア済み一覧のうち、`json_cleared/` に未保存の分だけ取得します。 |
| `node main.mjs` | 未クリア一覧と `json/` を照合し、国・ゲームスキン・シーンなどの内訳を表示します。 |

[maker-level-num](maker-level-num/) では、職人IDから投稿コースを取得し、職人ごとに2020年の未クリアコース数を数えます。

リポジトリ直下の `make` はESLintによる検査用です。
`2020-last10000` で `make` を実行すると、クリア報告の集計に加えてクリア済みコースの情報も取得します。
