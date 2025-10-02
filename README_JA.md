# Godot Docs MCP
 MCP server for searching Godot documentation

[English](README.md) | 日本語

## 概要

Godot Docs MCPは[Godotのドキュメントサイト](https://docs.godotengine.org/en/stable/)の検索に特化したMCPサーバーです。これを利用することにより、AI Agentが最新のドキュメントから必要な情報を取得することが可能になります。

![](/assets/img-vscode-chat.png)

## 要件

- Node.js 18以上 または Deno
- VS Code、Cursor、Claude DesktopなどのMCPクライアント

## セットアップ

> [!NOTE]
> Denoを用いる場合は、コマンドを`deno run jsr:@nuskey8/godot-docs-mcp`に置き換えてください。

### Visual Studio Code (VSCode)

.vscode/mcp.jsonに以下を追加します。

```json
{
    "servers": {
        "godot-docs": {
            "command": "npx",
            "args": [
                "@nuskey8/godot-docs-mcp@latest",
                "-y"
            ]
        }
    }
}
```

### Claude Code

以下のコマンドを実行します。

```text
claude mcp add godot-docs -s project -- npx -y @nuskey8/godot-docs-mcp@latest
```

### Cursor

以下のボタンを押してインストールできます。

[![Install MCP Server](https://cursor.com/deeplink/mcp-install-dark.svg)](https://cursor.com/en/install-mcp?name=godot-docs&config=eyJjb21tYW5kIjoibnB4IEBudXNrZXk4L2dvZG90LWRvY3MtbWNwQGxhdGVzdCAteSJ9)

または、`Cursor Settings > MCP > Add new MCP Server`から`npx @nuskey8/godot-docs-mcp`コマンドを実行するMCPサーバーを追加してください。

### その他

その他のツールについては、適宜ドキュメント等を参考に`npx @nuskey8/godot-docs-mcp`コマンドを実行するMCPサーバーを追加してください。

## ツール

| 名前                   | 説明                                                                          |
| ---------------------- | ----------------------------------------------------------------------------- |
| `godot_docs_search`    | Godotドキュメントからクラス、チュートリアル、ガイドなどのページを検索します。 |
| `godot_docs_get_page`  | 特定のページの内容を取得します。                                              |
| `godot_docs_get_class` | 特定のGodotクラスに関する詳細な情報を取得します。                             |

## ライセンス

このライブラリは[MITライセンス](./LICENSE)の下で提供されています。