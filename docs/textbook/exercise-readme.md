# React 開発入門　配布プロジェクト

ZIPを展開し、VS Codeで [react-basic.code-workspace](react-basic.code-workspace) を開きます。研修ではNode.js 24系を使います。手順と動作確認は、別途配布される「React 開発入門」メインテキストと演習ガイドを参照してください。

## 使用するフォルダー

講義では `ch` で始まるプロジェクトを、メインテキストの確認演習では末尾が `-q` のプロジェクトを使います。演習ガイドでは下表の問題版を開きます。解答版は完成した動作とコードを確認するときに使えます。

| 章 | 問題版 | 解答版 | 起動するスクリプト |
|---|---|---|---|
| 1 | [ex01](ex01/)（配布時は空） | — | ひな形作成後に `dev` |
| 2 | [ex2-question](ex2-question/) | [ex2-sample](ex2-sample/) | `dev` |
| 3 | [ex3-question](ex3-question/) | [ex3-sample](ex3-sample/) | `dev` |
| 4 | [ex4-question](ex4-question/) | [ex4-sample](ex4-sample/) | 4.1で共通の [ex4-api](ex4-api/) を `npm start` で起動。4.2からReact側の `dev` も起動 |
| 5 | [ex5-api-question](ex5-api-question/)・[ex5-question](ex5-question/) | [ex5-api-sample](ex5-api-sample/)・[ex5-sample](ex5-sample/) | APIは `dev:5.1` 〜 `dev:5.4` の該当する1つ。5.2からReact側の `dev` も起動 |
| 6 | [ex6-api-question](ex6-api-question/)・[ex6-question](ex6-question/) | [ex6-api-sample](ex6-api-sample/)・[ex6-sample](ex6-sample/) | APIは `dev:6.1` 〜 `dev:6.3` の該当する1つ。React側は `dev` |

## 準備・起動・停止

1. 第1章では演習1.3の指示に従い、空の `ex01` 直下で `npm create vite@8.0.0 . -- --template react-ts` を実行します。演習1.4・1.5でも同じフォルダーを使います。
2. VS Codeで使用するフォルダーを右クリックし、［統合ターミナルで開く］を選びます。パスの末尾が対象のフォルダー名であることを確認し、初回のみ `npm install` を実行してください。APIとReactを使う章では、それぞれのフォルダーで実行します。
3. ［Npm スクリプト］で対象の `package.json` を展開し、上表のスクリプトの［▷］をクリックします。［▷］で起動できない場合のみ、対象フォルダーで `npm run dev` や `npm run dev:5.2` など、対応するコマンドを実行してください。Reactの画面はViteの `Local` に表示されたURLで開きます。
4. 第4〜6章のAPIはポート3001を使うため、講義や直前の演習のAPIを停止してから次のAPIを起動してください。APIとReactは別々のターミナルで動かします。同じ章でAPIを切り替える間も、Reactは起動したままにします。演習5.1の問題版は、起動設定を有効にするまで起動メッセージが表示されません。
5. 章の終了時は、起動した各ターミナルで［ターミナルの強制終了］をクリックします。

第5・6章の社員データベースには4名分の初期データが入っています。SQLファイルの実行は不要です。第6章は自分で登録したときに表示された社員番号を控え、その社員だけを更新・削除してください。社員番号101〜104は変更しません。
