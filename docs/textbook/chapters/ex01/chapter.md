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
研修の最初にワークスペースへ追加した `ex01` フォルダーを使用します。空のフォルダーにReactプロジェクトのひな形を作成し、ライブラリの導入、開発サーバーの起動、画面表示の変更までを同じフォルダーで行います。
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
1．研修の最初に使用した `react-basic.code-workspace` を開いてください。VS Codeのエクスプローラーに、配布された `ex01` フォルダーが表示されていることを確認してください。新しいウィンドウを開いたり、フォルダーを作成し直したりする必要はありません。
:::

::: {#ex01-setup-terminal .paragraph numbered="true"}
2．エクスプローラーの `ex01` を右クリックし、［統合ターミナルで開く］を選択してください。ターミナルのパスの末尾が `ex01` であり、そのフォルダーが空であることを確認してください。
:::

::: {#ex01-setup-versions .paragraph numbered="true"}
3．Node.jsとnpmのバージョンは、研修開始時にテキスト1.2節で確認済みです。必要に応じて、次のコマンドで確認してください。Node.jsは24系を使用します。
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

::: {#ex01-13-sample .exercise-sample}
**参考サンプル（メインテキスト）**

テキスト1.3節（32〜36ページ）

ひな形作成コマンドのドット（現在のフォルダー）と `--template react-ts` の指定方法を確認してください。
:::

::: {#ex01-13-steps-title .heading level="minor"}
作業手順
:::

::: {#ex01-13-step-01 .paragraph numbered="true"}
1．`ex01` のターミナルで、次のコマンドを実行してください。
:::

::: {#ex01-13-command .code}
```powershell
npm create vite@8.0.0 . -- --template react-ts
```
:::

::: {#ex01-13-command-args .paragraph}
ドット（`.`）は現在のフォルダーを意味します。`ex01` の直下にひな形を作成します。別のプロジェクトフォルダーを作る必要はありません。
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
`Done. Now run:` と表示されたら、VS Codeのエクスプローラーで `ex01` を展開してください。
:::

![プロジェクトを作成する前と作成した後のフォルダー構成](assets/ex01-13-comparison.png){#ex01-13-comparison}

::: {#ex01-13-check-detail .paragraph}
`ex01` の直下に `package.json` と `index.html` があり、`src` フォルダー内に `App.tsx` と `main.tsx` があることを確認してください。
:::

::::

:::: {#page-4 .source-page}

::: {#ex01-14-title .heading}
[演習 1.4. 依存ライブラリを導入する]{.s001}
:::

::: {#ex01-14-task .paragraph}
テキスト1.4節で学んだ `npm install` を使い、演習1.3で作成した `ex01` プロジェクトに依存ライブラリを導入します。
:::

::: {#ex01-14-sample .exercise-sample}
**参考サンプル（メインテキスト）**

テキスト1.4節（41〜43ページ）

`ch01-setup/package.json`

依存ライブラリを管理する `package.json` と、npmによるライブラリの導入手順を確認してください。
:::

::: {#ex01-14-steps-title .heading level="minor"}
作業手順
:::

::: {#ex01-14-step-01 .paragraph numbered="true"}
1．演習1.3で使用した `ex01` のターミナルで、次のコマンドを実行してください。`ex01/package.json` に記載されたライブラリがインストールされます。
:::

::: {#ex01-14-install .code}
```powershell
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

::: {#ex01-14-check .paragraph}
VS Codeのエクスプローラーと `package.json` を開き、インストール前と比べて、次のように変化していることを確認してください。
:::

![ライブラリを導入する前と導入した後のフォルダー構成およびpackage.json](assets/ex01-14-comparison.png){#ex01-14-comparison}

::: {#ex01-14-check-detail .paragraph}
`ex01` の直下に `node_modules` フォルダーと `package-lock.json` があり、`package.json` の `dependencies` に `bootstrap` が追加されていることを確認してください。
:::

::::

:::: {#page-5 .source-page}

::: {#ex01-15-title .heading}
[演習 1.5. 開発サーバーを起動して表示を変える]{.s001}
:::

::: {#ex01-15-task .paragraph}
テキスト1.5で学んだ操作を、自分で作ったプロジェクトで試します。開発サーバーを起動し、ボタンの操作とソースコードの変更がブラウザーの表示に反映されることを確認してください。
:::

::: {#ex01-15-target .exercise-target}
**修正対象ファイル**

`ex01/src/App.tsx`
:::

::: {#ex01-15-sample .exercise-sample}
**参考サンプル（メインテキスト）**

テキスト1.5節（45〜53ページ）

`ch01-setup/src/App.tsx`

`ch01-setup/package.json`

開発サーバーの起動方法と、App.tsxを編集して保存するとブラウザーに変更が反映されることを確認してください。演習の初期画面はViteのひな形なので、テキストの配布サンプルとは表示が異なります。
:::

::: {#ex01-15-steps-title .heading level="minor"}
作業手順
:::

::: {#ex01-15-step-01 .paragraph numbered="true"}
1．VS Codeのエクスプローラーの［Npm スクリプト］を開き、`ex01` の `package.json` を展開してください。`dev`（右側に `vite` と表示される行）の［▷］をクリックします。［Npm スクリプト］が表示されていない場合は、テキスト1.5節の手順で表示してください。
:::

::: {#ex01-15-dev .code}
```powershell
# ［▷］で起動できない場合のみ、ex01 で実行してください。
npm run dev
```
:::

::: {#ex01-15-step-02 .paragraph numbered="true"}
2．ターミナルの `Local` に表示されたURLをブラウザーで開いてください。見出しに「Vite + React」と表示されていることを確認し、［count is 0］を1回クリックしてください。
:::

::: {#ex01-15-step-03 .paragraph numbered="true"}
3．VS Codeで `ex01/src/App.tsx` を開き、19行目付近の `<h1>` の開始タグと終了タグの間にある表示テキストを `Vite + React` から `はじめてのReact` に書き換えて保存してください。
:::

::: {#ex01-15-check-title .heading level="minor"}
動作確認
:::

::: {#ex01-15-check .paragraph}
［count is 0］をクリックすると［count is 1］に変わります。ファイルを保存すると、ブラウザーを再読み込みしなくても見出しが「はじめてのReact」に変わることを確認してください。
:::

![ボタンをクリックしたときとApp.tsxを編集して保存したときの表示の変化](assets/ex01-15-comparison.png){#ex01-15-comparison}

::: {#ex01-15-stop .paragraph}
表示の変化を確認できたら、`ex01` の開発サーバーを起動したターミナルを選択し、［ターミナルの強制終了］（ごみ箱のアイコン）をクリックしてください。
:::

::::
