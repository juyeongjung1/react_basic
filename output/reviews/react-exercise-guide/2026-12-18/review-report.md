# 『React 開発入門』演習ガイド 第1〜6章　第三者レビュー

2026年12月18日　｜　[参照ページの訂正候補27か所](reference-pages.md)　｜　[全28演習の確認結果](review-coverage.md)　｜　[手順別の照合表](evidence/steps.csv)

**配布前に優先したいのは、講義テキストへの参照ページと、演習3.2で初めて扱うルートのインポートです。** また、4.4の手順gは、指示どおりに読める書き方の一つで型エラーを再現しました。

配布版の問題と解答をそれぞれ起動し、さらに問題版の別コピーで、実装に当たる127手順を埋め、確認に当たる71手順のコードはそのまま残しました。記載された一連の操作は全28演習で最後まで進められました。解答版の基本動作を妨げる不具合、手順番号の重複、行番号のずれ、社員データの取り違え、意味が変わる明白な誤字・脱字は見つかりませんでした。

以下のページは奥付を含む全124ページ版です。ソースのリンクは配布時の内容と照合した[レビュー開始時点の版](https://github.com/juyeongjung1/react_basic/tree/3f501c9b9bad536746bae694f05857a39a2718f9)に固定しました。作業中の解答の有無で結果が変わるのを避けるためです。文案・修正案は未適用です。

## 1. 配布前に優先したい2件

### 1.1　第1〜4章の参照ページが現行版と合わない

第1〜4章の21演習にある27か所のうち、**9か所は指定した節や補足と1ページも重ならず、18か所も範囲の一部が節外**です。講義ファイルの指定は正しく、ページだけを頼りにした受講者が別のコードを読むことになります。

| 演習 | ガイド | 現在の指定 | 現行の講義テキストで探す場所 |
|---|---:|---|---|
| [1.4](https://github.com/juyeongjung1/react_basic/blob/3f501c9b9bad536746bae694f05857a39a2718f9/docs/textbook/chapters/ex01/chapter.md#L153) | p.8 | 44〜49 | 1.4節は39〜43。ライブラリの導入手順は41〜43 |
| [2.1](https://github.com/juyeongjung1/react_basic/blob/3f501c9b9bad536746bae694f05857a39a2718f9/docs/textbook/chapters/ex02/chapter.md#L158) | p.16 | 66〜69 | 2.1節は57〜65。`ch01-setup/src/App.tsx` は58から |
| [2.7](https://github.com/juyeongjung1/react_basic/blob/3f501c9b9bad536746bae694f05857a39a2718f9/docs/textbook/chapters/ex02/chapter.md#L693-L697) | p.35 | ラジオボタンの補足が154〜155 | 補足は143〜144。154〜155は第3章の商品カード |
| [4.4](https://github.com/juyeongjung1/react_basic/blob/3f501c9b9bad536746bae694f05857a39a2718f9/docs/textbook/chapters/ex04/chapter.md#L456) | p.78 | 282〜289 | 4.4節は272〜279。自動取得の例と解説は273〜277 |
| [4.5](https://github.com/juyeongjung1/react_basic/blob/3f501c9b9bad536746bae694f05857a39a2718f9/docs/textbook/chapters/ex04/chapter.md#L557) | p.81 | 290〜297 | 4.5節は280〜288。指定先は第5章 |

**修正案**　第5・6章に合わせ、節番号、講義ファイル、確認する処理を示します。印刷教材でページ番号も必要なら、[全27か所の対照表](reference-pages.md)の「参照案」を使えます。4.1は導入文と参考欄の両方が対象です。2.1の講義ファイルはそのままで構いません。

### 1.2　演習3.2で初めて学ぶルーティング部品が読み込み済み

**p.47、手順aの前**　講義の3.2節で `Routes` と `Route` を初めて学びます。[問題版の4行目](https://github.com/juyeongjung1/react_basic/blob/3f501c9b9bad536746bae694f05857a39a2718f9/ex3-question/src/questions/question3_2/routes/AppRoutes.tsx#L4)にはすでに両方があり、[手順a〜c](https://github.com/juyeongjung1/react_basic/blob/3f501c9b9bad536746bae694f05857a39a2718f9/docs/textbook/chapters/ex03/chapter.md#L279-L291)で確認するのは各画面の読み込みです。受講者が `'react-router'` から両部品を読み込む手順がありません。[初出のインポートを自分で記述するルール](https://github.com/juyeongjung1/react_basic/blob/3f501c9b9bad536746bae694f05857a39a2718f9/docs/textbook/templates/exercise-guide-rules.md#L198)と合いません。

**修正案**　先頭に「URLに応じて画面を切り替えるため、`'react-router'` から `Routes` と `Route` を名前付きインポートしてください」を独立した手順として置きます。手順の記号は両版とガイドでそろえ、ガイドの行番号を更新します。

[既存のルート枠と `path="*"`](https://github.com/juyeongjung1/react_basic/blob/3f501c9b9bad536746bae694f05857a39a2718f9/ex3-question/src/questions/question3_2/routes/AppRoutes.tsx#L19-L41)がこの2つを使っているため、先頭の1行だけを消すと未着手の画面が起動しません。例えば、配布時には同じ案内文を返す仮表示を有効にし、ルート部分は行コメントで用意します。読み込みの後に仮表示を外してルート部分を有効にする手順を設け、`path="*"` とメッセージを保持します。教材メニューや共通の起動処理は引き続き用意済みで構いません。

**初出と既習の区別**　[3.1d](https://github.com/juyeongjung1/react_basic/blob/3f501c9b9bad536746bae694f05857a39a2718f9/ex3-question/src/questions/question3_1/pages/EmployeeListPage.tsx#L4)の自作部品 `EmployeeCard` の読み込みも確認扱いです。自作の子コンポーネントの導入までを初出に含める場合は、ここも実装候補です。今回は、自作ファイルを読み込む基本操作と、初めて学ぶライブラリの部品を区別しました。以前の指定どおり、[3.5a](https://github.com/juyeongjung1/react_basic/blob/3f501c9b9bad536746bae694f05857a39a2718f9/ex3-question/src/questions/question3_5/routes/AppRoutes.tsx#L9)の `EmployeeDetailPage` と[3.5c](https://github.com/juyeongjung1/react_basic/blob/3f501c9b9bad536746bae694f05857a39a2718f9/ex3-question/src/questions/question3_5/components/EmployeeCard.tsx#L4)の既習の `Link` は確認扱いで問題ありません。

## 2. 受講者が迷いやすい手順と配布上の問題

### 2.1　4.4の手順gは、式だけのアロー関数でもよいと読める

**p.79、[手順g](https://github.com/juyeongjung1/react_basic/blob/3f501c9b9bad536746bae694f05857a39a2718f9/docs/textbook/chapters/ex04/chapter.md#L501-L502)、[Q4_4.tsx 41行目](https://github.com/juyeongjung1/react_basic/blob/3f501c9b9bad536746bae694f05857a39a2718f9/ex4-question/src/components/Q4_4.tsx#L41)**　「`loadEmployees` を呼び出す引数のないアロー関数」だけだと、`useEffect(() => loadEmployees(), [])` と書けます。この書き方で `Promise<void>` が戻り、型チェックが `TS2322` で失敗しました。[解答版](https://github.com/juyeongjung1/react_basic/blob/3f501c9b9bad536746bae694f05857a39a2718f9/ex4-sample/src/components/Q4_4.tsx#L47-L56)は関数の本体を波括弧で囲み、成功しています。

> 第1引数には、引数のないアロー関数を指定してください。関数の本体を `{ }` で囲み、その中で `loadEmployees()` を呼び出してください。戻り値は返しません。第2引数には空配列 `[]` を指定してください。

動作確認は現行の「自動で4件 → ［表示を初期化］で0件 → ［再取得］で4件」を保ちます。

### 2.2　インポートの種類を明記していない

[共通ルール](https://github.com/juyeongjung1/react_basic/blob/3f501c9b9bad536746bae694f05857a39a2718f9/docs/textbook/templates/exercise-guide-rules.md#L198)では、読み込み元、識別子、用途、インポート形式まで指示します。以下は名称が正しくても、形式を誤る余地があります。問題文と両版のコメントに同じ情報を加えます。

| 対象 | 確認したこと | 文案 |
|---|---|---|
| [2.3a](https://github.com/juyeongjung1/react_basic/blob/3f501c9b9bad536746bae694f05857a39a2718f9/ex2-question/src/components/Q2_3.tsx#L3) p.20、[2.4a](https://github.com/juyeongjung1/react_basic/blob/3f501c9b9bad536746bae694f05857a39a2718f9/ex2-question/src/components/Q2_4.tsx#L3) p.24、[2.5a](https://github.com/juyeongjung1/react_basic/blob/3f501c9b9bad536746bae694f05857a39a2718f9/ex2-question/src/components/Q2_5.tsx#L3) p.27 | 「Reactから」だけではモジュール名と形式が曖昧。デフォルトインポートした例で `TS2349` | 画面の状態を管理するため、`'react'` から `useState` を名前付きインポートしてください。 |
| [4.2a](https://github.com/juyeongjung1/react_basic/blob/3f501c9b9bad536746bae694f05857a39a2718f9/ex4-question/src/components/Q4_2.tsx#L3) p.72 | 名前付きで `axios` を読み込むと `TS2724` | 社員一覧を取得するため、`'axios'` から `axios` をデフォルトインポートしてください。 |
| [4.4a](https://github.com/juyeongjung1/react_basic/blob/3f501c9b9bad536746bae694f05857a39a2718f9/ex4-question/src/components/Q4_4.tsx#L3) p.78 | 追加先は明記済み。形式と役割を補うと、4.2との違いが明確 | 画面を開いたときに社員一覧を取得するため、`'react'` の既存の名前付きインポートに `useEffect` を追加してください。`useState` は残してください。 |

### 2.3　3.3で覚えたホームの指定が、3.4以降で `index` に変わる

**pp.50、53、56、60**　[3.3の手順e](https://github.com/juyeongjung1/react_basic/blob/3f501c9b9bad536746bae694f05857a39a2718f9/docs/textbook/chapters/ex03/chapter.md#L401-L402)はご指定どおり `path=""` です。講義テキストのp.195と[講義用3.4](https://github.com/juyeongjung1/react_basic/blob/3f501c9b9bad536746bae694f05857a39a2718f9/ch03-basic/src/samples/sample3_4/routes/AppRoutes.tsx#L11)も空文字列です。一方、演習の[3.4](https://github.com/juyeongjung1/react_basic/blob/3f501c9b9bad536746bae694f05857a39a2718f9/ex3-question/src/questions/question3_4/routes/AppRoutes.tsx#L14)、[3.5](https://github.com/juyeongjung1/react_basic/blob/3f501c9b9bad536746bae694f05857a39a2718f9/ex3-question/src/questions/question3_5/routes/AppRoutes.tsx#L19)、[3.6](https://github.com/juyeongjung1/react_basic/blob/3f501c9b9bad536746bae694f05857a39a2718f9/ex3-question/src/questions/question3_6/routes/AppRoutes.tsx#L16)は問題版・解答版とも `index` を使っています。特に3.5と3.6では受講者が同じファイルを開きます。

この配布版では画面遷移に成功しました。書き方の変更を学ぶ節ではないため、両版の3.4〜3.6でホームを `path=""` に統一すれば、3.3の実装がそのまま生きると理解できます。

### 2.4　3.6で確認だけのファイルまで「修正対象」になっている

**p.60、[対象欄](https://github.com/juyeongjung1/react_basic/blob/3f501c9b9bad536746bae694f05857a39a2718f9/docs/textbook/chapters/ex03/chapter.md#L620-L624)**　手順a・bの `routes/AppRoutes.tsx` と手順cの `pages/EmployeeListPage.tsx` は、注釈を除くと両版で一致します。実装するのは [`pages/EmployeeRegisterPage.tsx`](https://github.com/juyeongjung1/react_basic/blob/3f501c9b9bad536746bae694f05857a39a2718f9/ex3-question/src/questions/question3_6/pages/EmployeeRegisterPage.tsx#L4) の手順d〜fです。g・hも同じファイルで確認します。

**修正案**　修正対象枠には `EmployeeRegisterPage.tsx` のフルパスを残し、他の2ファイルは5.4や6.2と同様に「手順a〜cでは次のファイルを開いて確認します。変更は不要です」と案内します。仮登録アラートは維持します。

### 2.5　4.2のVite起動条件が改ページの後にある

**pp.66〜67、72〜73**　[章頭](https://github.com/juyeongjung1/react_basic/blob/3f501c9b9bad536746bae694f05857a39a2718f9/docs/textbook/chapters/ex04/chapter.md#L104-L135)に演習4.1終了後の起動手順があります。[p.72の太字](https://github.com/juyeongjung1/react_basic/blob/3f501c9b9bad536746bae694f05857a39a2718f9/docs/textbook/chapters/ex04/chapter.md#L309-L311)は再度起動を指示し、[p.73の手順1](https://github.com/juyeongjung1/react_basic/blob/3f501c9b9bad536746bae694f05857a39a2718f9/docs/textbook/chapters/ex04/chapter.md#L315-L318)で「まだ起動していない場合」と分かります。実行済みの受講者は、端末をもう一つ開くべきか迷います。

> **`ex4-api` は停止しないでください。別のターミナルで `ex4-question` のViteも起動していることを確認してください。** すでに `ex4-question` の `Local` にURLが表示されている場合は、手順2へ進んでください。

未起動時の導入・起動は現行どおり、初回の `npm install`、［Npm スクリプト］の `dev` の［▷］、起動できない場合だけ `npm run dev` とします。`http://127.0.0.1:3001/api/employees` と `Local` のURLの使い分けは残します。

### 2.6　6.3から始める人が、登録前の社員の［詳細］を探すことになる

**p.117、[演習の準備](https://github.com/juyeongjung1/react_basic/blob/3f501c9b9bad536746bae694f05857a39a2718f9/docs/textbook/chapters/ex06/chapter.md#L547-L555)**　最初に「自分が登録した社員番号の行で［詳細］をクリック」とあり、次の文で初めて、番号がない場合の登録手順が出ます。［社員登録］は一覧にあり、詳細から直接は開けません。削除対象を誤らないよう、先に条件を分けます。

> 演習6.1で控えた社員番号が分かる場合は、一覧でその番号を探してください。演習6.3から始める場合や番号が分からない場合は、まずこの演習の［社員登録］から、演習6.1の「演習の準備」と同じ内容で1名登録し、表示された番号を控えてください。
>
> 一覧で、控えた番号の行の［詳細］をクリックしてください。**社員番号101〜104の初期データは削除しないでください。**

pp.119〜121の図は6.2で更新した例です。6.3から始めると「営業部・離席中・3102」が表示されます。「図と部署や内線番号が異なる場合も、控えた社員番号で確認します」と添えれば、図を増やさずに済みます。削除前の番号照合とキャンセルの確認は残します。

### 2.7　図E3.4.2にクリック位置の赤枠がない

**p.55、[図の生成元](https://github.com/juyeongjung1/react_basic/blob/3f501c9b9bad536746bae694f05857a39a2718f9/tools/textbook/exercise-figures/ex03.cjs#L103-L109)、[図版](https://github.com/juyeongjung1/react_basic/blob/3f501c9b9bad536746bae694f05857a39a2718f9/docs/textbook/chapters/ex03/assets/ex03-34-states.png)**　49図のうち、この図だけに共通の赤枠色 `#c62a2d` がありません。青い背景は選択中の項目です。上のヘッダーと下のフッターには同じ「社員管理システム」があるため、最後のクリック先が紛らわしくなります。

**修正案**　左上の［社員一覧］、右上の［ご利用案内］、左下の黒いヘッダー内の［社員管理システム］の順に、次に押す場所を細い赤枠で示します。青地に白字の選択状態は実装どおり残します。

### 2.8　ZIPのREADMEから各章の原稿を開けない

**[READMEの49行目](https://github.com/juyeongjung1/react_basic/blob/3f501c9b9bad536746bae694f05857a39a2718f9/README.md#L49)と[57〜61行目](https://github.com/juyeongjung1/react_basic/blob/3f501c9b9bad536746bae694f05857a39a2718f9/README.md#L57-L61)**　ZIPを展開してから開くと、演習ガイド第1〜6章のリンク先がありません。教材制作向けのリンクも含め、ZIP内だけで解決できない相対リンクは25件です。GitHub上では参照できます。[配布処理](https://github.com/juyeongjung1/react_basic/blob/3f501c9b9bad536746bae694f05857a39a2718f9/tools/textbook/package_exercises.py#L18-L26)がワークスペースと各プロジェクトだけを収録し、リポジトリ用のREADMEもそのまま同梱するためです。

**修正案**　配布用には、ワークスペースの開き方、章別の対象フォルダー、起動・停止、別配布の演習ガイドPDFへの案内に絞ったREADMEを用意します。制作ツール一式を配る必要はありません。

### 2.9　両版のコメント見出しで、26手順のファイル名が省略されている

**ガイドのファイル名・行番号は198件すべて正しい**ことを確認しました。省略はソース側です。同じ手順を1組として数えています。両版を合わせると52見出しです。

| 演習 | 該当する手順 | 見出しに補う表記 | 組数 |
|---|---|---|---:|
| [2.1](https://github.com/juyeongjung1/react_basic/blob/3f501c9b9bad536746bae694f05857a39a2718f9/ex2-question/src/components/Q2_1.tsx#L4) | a〜c | （Q2_1.tsx） | 3 |
| [2.2](https://github.com/juyeongjung1/react_basic/blob/3f501c9b9bad536746bae694f05857a39a2718f9/ex2-question/src/components/Q2_2.tsx#L4) | a〜d | （Q2_2.tsx） | 4 |
| [2.4](https://github.com/juyeongjung1/react_basic/blob/3f501c9b9bad536746bae694f05857a39a2718f9/ex2-question/src/components/Q2_4.tsx#L3) | a〜g | （Q2_4.tsx） | 7 |
| [2.5](https://github.com/juyeongjung1/react_basic/blob/3f501c9b9bad536746bae694f05857a39a2718f9/ex2-question/src/components/Q2_5.tsx#L3) | a〜i | （Q2_5.tsx） | 9 |
| [3.4](https://github.com/juyeongjung1/react_basic/blob/3f501c9b9bad536746bae694f05857a39a2718f9/ex3-question/src/questions/question3_4/layouts/MainLayout.tsx#L14) | b〜d | （MainLayout.tsx） | 3 |

手順ごとにファイル名を付ける方針にそろえます。ソースには行番号を加えず、改行が動いた場合に限りガイドの行番号を数え直します。

## 3. 実装漏れがあっても動作確認を通過する6例

確認用コピーで、各行の条件だけを変えて再現しました。解答版は全項目を満たしています。確認のために未習の構文を追加したり、既習の準備をもう一度書かせたりする必要はありません。

| 演習・該当手順 | 確認用コピーで起きたこと | 追加する確認の文案 |
|---|---|---|
| **2.7** [l・m](https://github.com/juyeongjung1/react_basic/blob/3f501c9b9bad536746bae694f05857a39a2718f9/docs/textbook/chapters/ex02/chapter.md#L769-L775)、[pp.38〜39](https://github.com/juyeongjung1/react_basic/blob/3f501c9b9bad536746bae694f05857a39a2718f9/docs/textbook/chapters/ex02/chapter.md#L793-L797) | `checked` を `defaultChecked` に置き換えても、［入力をクリア］の前に勤務先とチェックを手で戻すため、現行の順序では違いが出ない。 | もう一度「在宅勤務」を選び、［Reactの経験あり］にチェックを付けたまま［入力をクリア］を押してください。勤務先が「新宿オフィス」に戻り、チェックが外れ、確認欄に「Reactの経験：なし」と表示されることを確認してください。 |
| **3.3** [e](https://github.com/juyeongjung1/react_basic/blob/3f501c9b9bad536746bae694f05857a39a2718f9/ex3-question/src/questions/question3_3/routes/AppRoutes.tsx#L21)、[pp.50〜52](https://github.com/juyeongjung1/react_basic/blob/3f501c9b9bad536746bae694f05857a39a2718f9/docs/textbook/chapters/ex03/chapter.md#L401-L410) | `path="*"` だけを親の外に残しても、ホーム、社員一覧、ご利用案内は正常。未設定のURLでだけ共通枠が消える。 | 続けて `/exercise-3-3/unknown` を開き、ヘッダー、メニュー、フッターが残り、中央に「対象の画面はまだ設定されていません。」と表示されることを確認してください。 |
| **5.1** [d](https://github.com/juyeongjung1/react_basic/blob/3f501c9b9bad536746bae694f05857a39a2718f9/ex5-api-question/server.cjs#L16)、[pp.89〜90](https://github.com/juyeongjung1/react_basic/blob/3f501c9b9bad536746bae694f05857a39a2718f9/docs/textbook/chapters/ex05/chapter.md#L208-L228) | 接続する1行を省いても、`app.listen()` の起動メッセージは同じ。5.2は別のサーバーファイルを使用する。 | サーバーを起動する前に、手順dで `DatabaseSync` に渡したパスが `'./db/employees.db'` で、作成したインスタンスを `db` に格納していることを確認してください。起動メッセージで確認できるのはサーバーの起動です。 |
| **5.3** [d](https://github.com/juyeongjung1/react_basic/blob/3f501c9b9bad536746bae694f05857a39a2718f9/ex5-api-question/server5_3.cjs#L11)、[pp.95〜97](https://github.com/juyeongjung1/react_basic/blob/3f501c9b9bad536746bae694f05857a39a2718f9/docs/textbook/chapters/ex05/chapter.md#L461-L480) | 既定値を省いても、入力欄が空なら `?keyword=` が付くため4件。クエリ自体がないと、このコピーでは0件になった。 | 演習5.3のAPIが起動中に、別のタブで `http://127.0.0.1:3001/api/employees` を開きます。検索条件を付けなくても4名分が返ることを確認してください。 |
| **5.4** [d](https://github.com/juyeongjung1/react_basic/blob/3f501c9b9bad536746bae694f05857a39a2718f9/docs/textbook/chapters/ex05/chapter.md#L563-L566)、pp.99〜102 | 依存配列を空にしても、一覧に戻るたびに詳細画面が作り直されるため、104の内線2102と103の内線3101がどちらも正しく見える。 | 手順dで、`useEffect` の第2引数の配列に社員番号（`id`）が入っていることも、コードで確認してください。 |
| **6.2** [o](https://github.com/juyeongjung1/react_basic/blob/3f501c9b9bad536746bae694f05857a39a2718f9/ex6-api-question/server6_2.cjs#L114-L118)、pp.113〜116 | 仮の `res.end()` のままなら応答は200。指定どおりなら204。更新、通知、詳細への移動、DBの内容はどちらも同じ。 | 手順oの更新成功時の応答で、ステータスに `204` を指定し、`end()` に引数を渡していないことを確認してください。 |

## 4. 誤読を避けるための校正候補

| ページ・箇所 | 現在の読みづらさ | 短い修正案 |
|---|---|---|
| [p.10　1.5](https://github.com/juyeongjung1/react_basic/blob/3f501c9b9bad536746bae694f05857a39a2718f9/docs/textbook/chapters/ex01/chapter.md#L233-L240) | ［▷］のすぐ後に「同じ起動処理をターミナルから実行する場合」があり、両方を試す余地がある。 | 「［▷］で起動できない場合のみ、`ex01` で次のコマンドを実行してください。」 |
| [p.14　第2章の概要](https://github.com/juyeongjung1/react_basic/blob/3f501c9b9bad536746bae694f05857a39a2718f9/docs/textbook/chapters/ex02/chapter.md#L44) | 「画像や文字色などの属性」では、文字色自体がHTML属性のように読める。 | 「トップ画面と社員情報画面にデータを表示し、画像のパスや文字色を指定する。」 |
| [p.14](https://github.com/juyeongjung1/react_basic/blob/3f501c9b9bad536746bae694f05857a39a2718f9/docs/textbook/chapters/ex02/chapter.md#L101-L105)・[p.42](https://github.com/juyeongjung1/react_basic/blob/3f501c9b9bad536746bae694f05857a39a2718f9/docs/textbook/chapters/ex03/chapter.md#L109-L113)　プロジェクト構成 | 「← このフォルダーで npm install」が `package.json` の行を指す。 | 矢印を `ex2-question/`、`ex3-question/` の行へ移す。直後の手順は維持する。 |
| [p.28　2.5i](https://github.com/juyeongjung1/react_basic/blob/3f501c9b9bad536746bae694f05857a39a2718f9/docs/textbook/chapters/ex02/chapter.md#L546-L547) | 「［離席する］は false」の主語をボタンの `disabled` と取り違えやすい。 | 「在席状況（`isAtDesk`）が `false` のときは［離席する］を、`true` のときは［在席に戻る］を無効にしてください。各ボタンの `disabled` 属性に条件を指定します。」 |
| [p.42　第3章の概要](https://github.com/juyeongjung1/react_basic/blob/3f501c9b9bad536746bae694f05857a39a2718f9/docs/textbook/chapters/ex03/chapter.md#L48) | 「社員一覧を氏名・部署・社員番号を表示するカード形式にし」と「を」が続く。 | 「第3章では、社員ごとに氏名・部署・社員番号をカードに表示し、複数の画面を持つSPAへ発展させます。」 |
| [p.44　3.1c](https://github.com/juyeongjung1/react_basic/blob/3f501c9b9bad536746bae694f05857a39a2718f9/docs/textbook/chapters/ex03/chapter.md#L204-L205) | 「3項目を、それぞれ仮の文字列に代えて」は置換の向きがつかみにくい。 | 「カード内の3か所の `'未設定'` を、上から順に氏名（`name`）、部署（`department`）、社員番号（`id`）を表示するJSXの式に置き換えてください。」 |
| [pp.47〜48　3.2e](https://github.com/juyeongjung1/react_basic/blob/3f501c9b9bad536746bae694f05857a39a2718f9/docs/textbook/chapters/ex03/chapter.md#L300-L312) | `path="*"` を残す注意が表の次ページにある。ソースにはすでに記載済み。 | 「既存の `path="*"` のルートと案内文は残してください」を表の前に移す。 |
| [p.50　3.3d](https://github.com/juyeongjung1/react_basic/blob/3f501c9b9bad536746bae694f05857a39a2718f9/ex3-question/src/questions/question3_3/routes/AppRoutes.tsx#L17) | 既存の `Route` のどれかを親に変えるのか、新たに加えるのかが不明瞭。 | 「この下に、開始タグと終了タグを持つ親の `Route` を1つ追加してください。`path` は指定せず、`element` に共通レイアウト（`MainLayout`）のReact要素を指定してください。」ガイドでは「コメント d の直後に」とする。 |
| [p.75　4.3d](https://github.com/juyeongjung1/react_basic/blob/3f501c9b9bad536746bae694f05857a39a2718f9/docs/textbook/chapters/ex04/chapter.md#L386-L388) | stateの定義は24行目付近だが、続けて行うコメント解除は下の手順h近くにある。 | 「次に、[手順hの直下の `<tbody>`](https://github.com/juyeongjung1/react_basic/blob/3f501c9b9bad536746bae694f05857a39a2718f9/ex4-question/src/components/Q4_3.tsx#L64-L83) で、`employees.map()` を囲む `{/*` と `*/}` の2行だけを削除してください。」手順hの短い確認文は維持する。 |
| [5.2a](https://github.com/juyeongjung1/react_basic/blob/3f501c9b9bad536746bae694f05857a39a2718f9/ex5-question/src/questions/question5_2/pages/EmployeeListPage.tsx#L37-L40)・[5.2e](https://github.com/juyeongjung1/react_basic/blob/3f501c9b9bad536746bae694f05857a39a2718f9/ex5-api-question/server5_2.cjs#L21)・[5.4i](https://github.com/juyeongjung1/react_basic/blob/3f501c9b9bad536746bae694f05857a39a2718f9/ex5-api-question/server5_4.cjs#L44)・[6.2f](https://github.com/juyeongjung1/react_basic/blob/3f501c9b9bad536746bae694f05857a39a2718f9/ex6-question/src/questions/question6_2/pages/EmployeeEditPage.tsx#L111-L114)のソースコメント | 「取得／する」が3か所、「確認／してください」が1か所ある。 | 両版で「取得する」「確認してください」を同じ行に置き、長い場合は主語や読点の後で改行する。6.2fは「編集フォームの `onSubmit` に更新用関数（`handleUpdate`）を指定していることを確認してください。」と短くできる。 |
| [p.108　6.1k](https://github.com/juyeongjung1/react_basic/blob/3f501c9b9bad536746bae694f05857a39a2718f9/ex6-api-question/server6_1.cjs#L70)・[p.113　6.2l](https://github.com/juyeongjung1/react_basic/blob/3f501c9b9bad536746bae694f05857a39a2718f9/ex6-api-question/server6_2.cjs#L93) | 一続きで転記しやすいSQLの列名が読点区切り。 | 列の並びは `name, department, isAtDesk, extension` と半角カンマと空白で示す。UPDATE文では各列に代入式が必要なことも残す。 |

## 5. 配布前の取り違え防止

- 手元の `chapter-01-06-exercise-guide.pdf` は122ページで終わり、奥付がありません。今回確認した `chapter-01-06-exercise-guide-colophon.pdf` は124ページで、p.123は白紙、p.124は2026年12月18日発行の第1版の奥付です。先頭122ページは描画結果が一致します。[通常の出力名](https://github.com/juyeongjung1/react_basic/blob/3f501c9b9bad536746bae694f05857a39a2718f9/README.md#L89-L96)と同じファイルを選ぶ際は、最終ページも確認してください。手元の成果物の版の違いです。
- 目次ページの34リンクはすべて正しい位置に移動します。PDFビューアーのしおりは表紙と章の7件です。演習別に移動できるようにするなら、[しおりの抽出条件](https://github.com/juyeongjung1/react_basic/blob/3f501c9b9bad536746bae694f05857a39a2718f9/tools/textbook/assemble.py#L202-L208)が数字で始まる見出しだけを拾う点を見直し、「演習 3.2.」などにも対応させます。これは利便性の改善案です。

具体的な試験、意図どおりと判断した仕様、未検証の操作は[全28演習の確認結果](review-coverage.md)にまとめています。
