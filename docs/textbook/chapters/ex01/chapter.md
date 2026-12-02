:::: {#page-1 .source-page}

::: {#ex01-chapter-number .paragraph}
1
:::

::: {#ex01-chapter-title .heading}
第1章 React の開発環境と動作確認
:::

::: {#ex01-goals-title .heading}
演習の目標
:::

::: {#ex01-goal-create .paragraph}
◼ ReactとTypeScriptのプロジェクトを作成できる
:::

::: {#ex01-goal-install .paragraph}
◼ npmで必要なライブラリを導入できる
:::

::: {#ex01-goal-verify .paragraph}
◼ 開発サーバーを起動し、変更を画面で確認できる
:::

::::

:::: {#page-2 .source-page}

::: {#ex01-overview-title .heading}
[演習の概要]{.s001}
:::

::: {#ex01-overview .paragraph}
配布された `ch01-setup-q` を作業場所に使います。Viteでその中に `vite-demo` を作り、ライブラリの導入、起動、画面の変更までを同じプロジェクトで行います。
:::

::: {#ex01-time-title .heading}
[予想所要時間]{.s001}
:::

::: {#ex01-13-time .paragraph}
演習 1.3 10分
:::

::: {#ex01-14-time .paragraph}
演習 1.4 5分
:::

::: {#ex01-15-time .paragraph}
演習 1.5 10分
:::

::: {#ex01-setup-title .heading}
[作業フォルダーと準備]{.s001}
:::

::: {#ex01-setup-folder .paragraph numbered="true"}
1．VS Codeの［ファイル］→［フォルダーを開く...］で、配布された `ch01-setup-q` フォルダーを開いてください。
:::

::: {#ex01-setup-terminal .paragraph numbered="true"}
2．［ターミナル］→［新しいターミナル］を選択してください。PowerShellのプロンプトに表示されるパスの末尾が `ch01-setup-q` であることを確認してください。
:::

::: {#ex01-setup-versions .paragraph numbered="true"}
3．次のコマンドを1行ずつ実行し、Node.jsは `v24.` で始まるバージョン、npmはバージョン番号が表示されることを確認してください。準備の手順はテキスト1.2を参照してください。
:::

::: {#ex01-setup-version-commands .code}
```powershell
node -v
npm -v
```
:::

::::

:::: {#page-3 .source-page}

::: {#ex01-13-title .heading}
[演習 1.3. Viteでプロジェクトを作成する]{.s001}
:::

::: {#ex01-13-task .paragraph}
テキスト1.3で学んだ `create-vite` を使い、ReactとTypeScriptのプロジェクトのひな形を作ります。
:::

::: {#ex01-13-steps-title .heading level="minor"}
作業手順
:::

::: {#ex01-13-step-01 .paragraph numbered="true"}
1．`ch01-setup-q` で開いたターミナルで、次のコマンドを実行してください。
:::

::: {#ex01-13-command .code}
```powershell
npm create vite@8.0.0 vite-demo -- --template react-ts
```
:::

::: {#ex01-13-command-args .paragraph}
`vite-demo` は作成先のフォルダー名です。`react-ts` はReactとTypeScriptを組み合わせたひな形を指定します。
:::

::: {#ex01-13-step-02 .paragraph numbered="true"}
2．`Ok to proceed? (y)` が表示された場合は、`y` を入力して［Enter］を押してください。
:::

::: {#ex01-13-step-03 .paragraph numbered="true"}
3．`Use rolldown-vite (Experimental)?` と `Install with npm and start now?` が表示された場合は、それぞれ `No` を選んで［Enter］を押してください。
:::

::: {#ex01-13-check-title .heading level="minor"}
動作確認
:::

::: {#ex01-13-check .paragraph}
`Done. Now run:` と表示されたら、VS Codeのエクスプローラーで `vite-demo` を展開し、作成されたファイルを確認してください。
:::

::: {#ex01-13-check-table .table}
| 確認する場所 | 期待する結果 |
| --- | --- |
| `vite-demo` の直下 | `package.json` と `index.html` がある |
| `vite-demo/src` | `App.tsx` と `main.tsx` がある |
:::

::::

:::: {#page-4 .source-page}

::: {#ex01-14-title .heading}
[演習 1.4. 依存ライブラリを導入する]{.s001}
:::

::: {#ex01-14-task .paragraph}
テキスト1.4で学んだ `npm install` を使い、自分で作った `vite-demo` の依存ライブラリを導入します。
:::

::: {#ex01-14-steps-title .heading level="minor"}
作業手順
:::

::: {#ex01-14-step-01 .paragraph numbered="true"}
1．演習1.3で使ったターミナルで、次のコマンドを1行ずつ実行してください。`vite-demo` に移動し、`package.json` に記載されたライブラリをインストールします。
:::

::: {#ex01-14-install .code}
```powershell
cd vite-demo
npm install
```
:::

::: {#ex01-14-step-02 .paragraph numbered="true"}
2．インストールが終わったら、同じターミナルで次のコマンドを実行し、Bootstrapを追加してください。
:::

::: {#ex01-14-bootstrap .code}
```powershell
npm install bootstrap
```
:::

::: {#ex01-14-check-title .heading level="minor"}
動作確認
:::

::: {#ex01-14-check-table .table}
| 確認する場所 | 期待する結果 |
| --- | --- |
| `vite-demo` の直下 | `node_modules` フォルダーと `package-lock.json` がある |
| `vite-demo/package.json` | `dependencies` に `bootstrap` が追加されている |
:::

::::

:::: {#page-5 .source-page}

::: {#ex01-15-title .heading}
[演習 1.5. 開発サーバーを起動して表示を変える]{.s001}
:::

::: {#ex01-15-task .paragraph}
テキスト1.5で学んだ操作を、自分で作ったプロジェクトで試します。
:::

::: {#ex01-15-steps-title .heading level="minor"}
作業手順
:::

::: {#ex01-15-step-01 .paragraph numbered="true"}
1．`vite-demo` にいることを確認し、次のコマンドで開発サーバーを起動してください。
:::

::: {#ex01-15-dev .code}
```powershell
npm run dev
```
:::

::: {#ex01-15-step-02 .paragraph numbered="true"}
2．ターミナルの `Local` に表示されたURLをブラウザーで開き、下の表で初期画面とボタンの動作を確認してください。
:::

::: {#ex01-15-step-03 .paragraph numbered="true"}
3．VS Codeで `vite-demo/src/App.tsx` を開き、`<h1>` 内の `Vite + React` を `はじめてのReact` に書き換えて保存してください。
:::

::: {#ex01-15-check-title .heading level="minor"}
動作確認
:::

::: {#ex01-15-check-table .table}
| 操作 | 期待する結果 |
| --- | --- |
| `Local` のURLを開く | 見出しに「Vite + React」と表示される |
| ［count is 0］を1回クリックする | ボタンの表示が［count is 1］に変わる |
| `App.tsx` を編集して保存する | 再読み込みの操作をせずに見出しが「はじめてのReact」に変わる |
:::

::: {#ex01-15-stop .paragraph}
表示の変化を確認できたら、開発サーバーを起動したターミナルを選び、［Ctrl］+［C］を押して停止してください。
:::

::::
