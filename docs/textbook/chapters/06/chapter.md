:::: {#page-1 .source-page}

::: {#ch06-number .paragraph}
6
:::

::: {#ch06-title .heading}
第6章 REST API連携による<br>登録・更新・削除機能の実装
:::

::: {#ch06-goals .heading}
章の目標
:::

::: {#ch06-goal-1 .paragraph}
◼ フォームの入力内容をREST APIに送信し、<br>データベースに登録できる
:::

::: {#ch06-goal-2 .paragraph}
◼ 既存の商品情報を更新フォームに表示し、<br>変更した情報を保存できる
:::

::: {#ch06-goal-3 .paragraph}
◼ 削除対象を指定し、データベースから商品情報を削除できる
:::

::::

:::: {#page-2 .source-page}

::: {#ch06-overview-title .heading}
章の概要
:::

::: {#ch06-overview-slide .slide layout="summary"}
章の概要

■ 登録機能の実装

■ 更新機能の実装

■ 削除機能の実装
:::

::: {#ch06-overview-par-01 .paragraph}
第5章では、データベースに保存された商品情報を検索し、Reactで表示する機能を実装しました。
:::

::: {#ch06-overview-par-02 .paragraph}
この章では、商品情報を新しく登録したり、既存の商品情報を更新・削除したりする機能を実装します。
:::

::: {#ch06-overview-table-01 .table column-widths="23 38 39"}
| 操作 | HTTPメソッド | SQL文 |
|---|---|---|
| 登録 | POST | INSERT文 |
| 更新 | PUT | UPDATE文 |
| 削除 | DELETE | DELETE文 |
:::

::: {#ch06-overview-par-03 .paragraph}
登録・更新・削除では、REST APIからデータベースに変更を加えます。React側では、フォームへの入力内容や対象の商品番号をAPIへ渡し、処理の結果に応じて画面を更新したり、別の画面へ移動したりします。
:::

::: {#ch06-overview-par-04 .paragraph}
この章では、第5章までに作成した商品管理システムにこれらの機能を追加し、商品の登録・検索・更新・削除（CRUD）ができるSPAを完成させます。
:::

::::

:::: {#page-3 .source-page}

::: {#ch06-61-title .heading}
6.1. 登録機能の実装
:::

::: {#ch06-61-slide .slide layout="illustration"}
登録機能の実装

![登録機能の実装](assets/register-overview.svg)
:::

::: {#ch06-61-heading-01 .heading level="minor"}
**商品情報を登録するには**
:::

::: {#ch06-61-par-01 .paragraph}
第5章までのサンプルでは、商品一覧画面の［商品登録］から登録画面へ移動できましたが、実際の登録処理は実装していませんでした。
:::

::: {#ch06-61-par-02 .paragraph}
今回は、商品登録画面に商品名・単価・商品画像を入力するフォームを追加します。［登録］ボタンをクリックすると、入力した内容をREST APIへ送信し、データベースに新しい商品を登録します。登録が完了したら、商品一覧画面へ戻ります。
:::

::: {#ch06-61-par-03 .paragraph}
※ 商品番号はデータベースで自動採番します。商品画像は用意された画像から選択し、ファイルのアップロードは行いません。
:::

![商品登録画面と登録後の商品一覧（画面イメージ）](assets/register-screen-mock.png){#ch06-61-figure-screen}

::: {#ch06-61-figure-screen-caption .paragraph}
商品登録画面と登録後の商品一覧（画面イメージ）
:::

::: {#ch06-61-heading-02 .heading level="minor"}
**【サンプル】登録機能を実装する**
:::

::: {#ch06-61-par-04 .paragraph}
この章では、講義用の `ch06-basic` と `ch06-api` を使用します。第5章の完成サンプルと同じ検索機能、および初期商品6件を登録済みのデータベースが用意されています。
:::

::: {#ch06-61-step-01 .step keep-next="2"}
**① 登録フォームの送信処理を呼び出す（React）**
:::

::: {#ch06-61-par-05 .paragraph}
商品一覧の［商品登録］から登録画面へ移動します。`ch06-basic/src/samples/sample6_1/pages/ProductRegisterPage.tsx` を確認してください。
:::

::: {#ch06-61-states .code code-label="TSX" filename="ch06-basic/src/samples/sample6_1/pages/ProductRegisterPage.tsx" start-line="8"}
```tsx
  const [name, setName] = useState('')
  const [price, setPrice] = useState('')
  const [imagePath, setImagePath] = useState('/images/products/notebook.svg')
```
:::

::: {#ch06-61-par-06 .paragraph}
商品名、単価、商品画像のパスをstateとして管理します。商品名の入力欄では、次のようにstateとフォームの入力値を連動させています。
:::

::: {#ch06-61-field .code code-label="TSX" filename="ch06-basic/src/samples/sample6_1/pages/ProductRegisterPage.tsx" start-line="49"}
```tsx
          <input id="name" type="text" className="form-control"
            value={name} onChange={(e) => setName(e.target.value)} required />
```
:::

::: {#ch06-61-par-07 .paragraph}
単価・商品画像についても、2.7節で学習したvalue属性とonChangeを使用します。
:::

::: {#ch06-61-submit-form .code code-label="TSX" filename="ch06-basic/src/samples/sample6_1/pages/ProductRegisterPage.tsx" start-line="45"}
```tsx
      <form className="card p-4" style={{ maxWidth: '520px' }}
        onSubmit={handleRegister}>
```
:::

::: {#ch06-61-submit-button .code code-label="TSX" filename="ch06-basic/src/samples/sample6_1/pages/ProductRegisterPage.tsx" start-line="74"}
```tsx
          <button type="submit" className="btn btn-primary">登録</button>
```
:::

::: {#ch06-61-par-08 .paragraph}
フォームの送信には、form要素の **onSubmit** と、button要素の **type="submit"** を使用します。［登録］をクリックすると、フォームの送信イベントが発生し、onSubmitに指定したhandleRegister()が実行されます。入力欄で［Enter］キーを押してフォームを送信した場合も、同じ処理を利用できます。
:::

::: {#ch06-61-prevent-default .code code-label="TSX" filename="ch06-basic/src/samples/sample6_1/pages/ProductRegisterPage.tsx" start-line="13"}
```tsx
  async function handleRegister(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
```
:::

::: {#ch06-61-par-09 .paragraph}
handleRegister()の引数eventには、フォームの送信イベントに関する情報が渡されます。TypeScriptでは、その引数の型として `FormEvent<HTMLFormElement>` を指定します。FormEventはReactのフォームイベントの型、HTMLFormElementはHTMLのform要素を表す型です。
:::

::: {#ch06-61-form-event-intro .paragraph keep-next="2"}
FormEventを使用するには、Reactから次のように型をインポートします。
:::

::: {#ch06-61-form-event-import .code code-label="TSX" filename="ch06-basic/src/samples/sample6_1/pages/ProductRegisterPage.tsx" start-line="2"}
```tsx
import type { FormEvent } from 'react'
```
:::

::: {#ch06-61-form-event-type .paragraph}
これまでのimport文とは異なり、importの後ろにtypeを記述しています。**import typeは、TypeScriptで使用する型だけを読み込むための記述です。** FormEventは実行時に呼び出す関数ではなく、型チェックのために使用します。このimport文はJavaScriptへの変換時に取り除かれます。
:::

::: {#ch06-61-prevent-default-title .step level="detail" keep-next="1"}
**なぜevent.preventDefault()が必要なのか**
:::

::: {#ch06-61-form-submit-default .paragraph}
通常、type="submit"のボタンをクリックすると、submitイベントの処理に続いて、ブラウザーがフォームを送信し、ページを読み込みます。
:::

::: {#ch06-61-form-submit-async .paragraph}
今回のようにhandleRegister()内でAxiosによる非同期通信を行う場合、ブラウザーの標準のフォーム送信はAxiosの通信が完了するまで待ってくれません。そのため、Axiosの応答を受け取る前にページの読み込みが始まり、登録結果を受け取った後の処理が実行できなくなる場合があります。
:::

::: {#ch06-61-par-10 .paragraph}
そこで、**通信を開始する前にevent.preventDefault()を実行し、ブラウザーの標準のフォーム送信を止めます。** これにより、ページを再読み込みすることなく、Axiosで通信し、登録結果を受け取ってから必要な画面遷移を行えます。
:::

::: {#ch06-61-form-submit-pattern .paragraph}
ReactでフォームのonSubmitを使用し、Axiosで送信する場合は、イベントを受け取る引数の定義と、関数の先頭のevent.preventDefault()をセットで記述するようにしましょう。
:::

::: {#ch06-61-step-02 .step keep-next="2"}
**② 入力されたデータをREST APIへ送信する（React）**
:::

::: {#ch06-61-par-11 .paragraph}
handleRegister()の中で、フォームの入力値を1つのオブジェクトにまとめます。
:::

::: {#ch06-61-data .code code-label="TSX" filename="ch06-basic/src/samples/sample6_1/pages/ProductRegisterPage.tsx" start-line="17"}
```tsx
    const newProduct = {
      name: name,
      price: Number(price),
      imagePath: imagePath
    }
```
:::

::: {#ch06-61-par-12 .paragraph}
商品名と商品画像のパスには、それぞれname、imagePathの値をそのまま使用します。単価にはpriceの値を使用します。`type="number"` の入力欄でも、今回使用しているe.target.valueから取得した値は文字列です。単価は数値として送信するため、Number(price)で数値に変換します。
:::

::: {#ch06-61-par-13 .paragraph}
入力値が適切か確認した後、次のようにPOSTリクエストを送信します。
:::

::: {#ch06-61-post .code code-label="TSX" filename="ch06-basic/src/samples/sample6_1/pages/ProductRegisterPage.tsx" start-line="30"}
```tsx
      const response = await axios.post('/api/products', newProduct)
```
:::

::: {#ch06-61-par-14 .paragraph}
**axios.post()の第1引数に送信先のURL、第2引数に送信するデータを指定します。** Axiosは今回のようなオブジェクトをJSON形式に変換し、HTTPリクエストのボディに含めて送信します。
:::

::: {#ch06-61-par-15 .paragraph}
これまでの検索処理ではaxios.get()を使用しましたが、今回はデータを新しく登録するため、POSTを使用しています。URLのパスは全件検索と同じ `/api/products` です。
:::

::: {#ch06-61-table-01 .table column-widths="45 55"}
| HTTPメソッドとURL | 操作 |
|---|---|
| `GET /api/products` | 商品情報を検索する。 |
| `POST /api/products` | 新しい商品情報を登録する。 |
:::

::: {#ch06-61-par-16 .paragraph keep-next="1"}
今回送信するリクエストボディの例は次のとおりです。
:::

::: {#ch06-61-json-request .code code-label="JSONの記述例" example="true"}
```json
{
  "name": "リングノート",
  "price": 350,
  "imagePath": "/images/products/notebook.svg"
}
```
:::

::: {#ch06-61-step-03 .step keep-next="2"}
**③ 登録データを受け取る（REST API）**
:::

::: {#ch06-61-par-17 .paragraph}
ここからは、`ch06-api/server6_1.cjs` を確認してください。今回のPOSTリクエストを受け付ける処理を追加しています。
:::

::: {#ch06-61-parser .code code-label="JavaScript" filename="ch06-api/server6_1.cjs" start-line="6"}
```javascript
app.use(express.json())
```
:::

::: {#ch06-61-par-18 .paragraph}
ExpressでJSON形式のリクエストボディを扱うには、**ルートを定義する前にapp.use(express.json())を記述します。** この設定によって、送信されたJSONデータが解析され、req.bodyから値を取得できるようになります。
:::

::: {#ch06-61-receive .code code-label="JavaScript" filename="ch06-api/server6_1.cjs" start-line="42"}
```javascript
app.post('/api/products', (req, res) => {
  try {
    const name = req.body?.name
    const price = req.body?.price
    const imagePath = req.body?.imagePath
```
:::

::: {#ch06-61-par-19 .paragraph}
app.post()は、指定したURLのパスへのPOSTリクエストを受け付けるためのメソッドです。
:::

::: {#ch06-61-par-20 .paragraph}
**Reactから送信した登録データは、req.bodyから取得します。** 今回はname、price、imagePathという名前で値を送信しているため、REST API側でも同じ名前を使用します。`?.` はreq.bodyが存在しない場合にundefinedを返すための記述です。
:::

![Axiosの第2引数とExpressのreq.bodyの対応](assets/register-body.svg){#ch06-61-figure-body}

::: {#ch06-61-figure-body-caption .paragraph}
Axiosの第2引数とExpressのreq.bodyの対応
:::

::: {#ch06-61-par-21 .paragraph}
ここで、第5章までに学習した値の受け取り方と比較してみましょう。
:::

::: {#ch06-61-table-02 .table column-widths="33 28 39"}
| 値を送信する場所 | API側での取得方法 | 使用例 |
|---|---|---|
| クエリパラメータ | `req.query` | キーワード検索 |
| パスパラメータ | `req.params` | 詳細検索 |
| リクエストボディ | `req.body` | 登録データの受け取り |
:::

::: {#ch06-61-par-22 .paragraph}
※ API側でも、受け取った値が適切か確認しています。入力内容に誤りがある場合は、登録せずにHTTPステータスコード400を返します。
:::

::: {#ch06-61-step-04 .step keep-next="1"}
**④ INSERT文を実行して商品情報を登録する（REST API）**
:::

::: {#ch06-61-insert .code code-label="JavaScript" filename="ch06-api/server6_1.cjs" start-line="55"}
```javascript
    const sql = 'INSERT INTO products (name, price, imagePath) VALUES (?, ?, ?)'
    const result = db.prepare(sql).run(name, price, imagePath)
```
:::

::: {#ch06-61-par-23 .paragraph}
INSERT文では、商品名、単価、商品画像のパスを登録する3つの列を指定しています。商品番号idは自動採番されるため、INSERT文には指定していません。
:::

::: {#ch06-61-par-24 .paragraph}
5.3節と同じように、プレースホルダー `?` を使用して登録値を指定します。今回はプレースホルダーが3つあるため、**SQL文に記述された順番に合わせて、run()の引数に3つの値を指定します。**
:::

![INSERT文のプレースホルダーとrun()の引数の対応](assets/register-bind.svg){#ch06-61-figure-bind}

::: {#ch06-61-figure-bind-caption .paragraph}
INSERT文のプレースホルダーとrun()の引数の対応
:::

::: {#ch06-61-par-25 .paragraph}
これまで、検索にはall()やget()を使用しました。今回はデータを変更する処理なので、**run()を使用します。** run()は、INSERT・UPDATE・DELETEなどのSQL文を実行する際に使用できます。
:::

::: {#ch06-61-table-03 .table column-widths="19 31 50"}
| メソッド | 主な用途 | 戻り値 |
|---|---|---|
| `all()` | 複数件の検索 | 検索結果の配列 |
| `get()` | 特定の1件の検索 | 1件のオブジェクト、該当なしの場合はundefined |
| `run()` | 登録・更新・削除 | SQL文の実行結果を表すオブジェクト |
:::

::: {#ch06-61-par-26 .paragraph}
run()の戻り値resultには、実行結果に関する情報が含まれます。検索の場合とは異なり、登録した商品情報そのものが返されるわけではありません。
:::

::: {#ch06-61-step-05 .step keep-next="1"}
**⑤ 登録結果をReact側へ返す（REST API）**
:::

::: {#ch06-61-return .code code-label="JavaScript" filename="ch06-api/server6_1.cjs" start-line="57"}
```javascript
    res.status(201).json({ id: result.lastInsertRowid })
```
:::

::: {#ch06-61-par-27 .paragraph}
INSERT文を実行して登録に成功すると、result.lastInsertRowidから、自動採番された商品番号を取得できます。
:::

::: {#ch06-61-search-response .paragraph}
検索処理では、データベースから取得した検索結果をReact側で表示する必要があるため、res.json()でそのデータを返していました。
:::

::: {#ch06-61-write-response .paragraph}
一方、登録・更新・削除では、データベースの内容を変更することが目的です。処理が成功したかどうかはHTTPステータスコードで確認できるため、React側で使用する情報がなければ、商品データを返す必要はありません。
:::

::: {#ch06-61-par-28 .paragraph}
今回は、**新しく登録した商品に自動採番された商品番号をReact側でも使用したい** ため、result.lastInsertRowidの値をidというプロパティに設定し、JSON形式で返します。登録した商品情報の全体を返しているわけではありません。
:::

::: {#ch06-61-created-status .paragraph}
また、res.status(201)でHTTPステータスコード201（Created）を指定し、新しいリソースの作成に成功したことを伝えます。
:::

::: {#ch06-61-par-29 .paragraph keep-next="1"}
初期データ6件の状態からリングノートを初めて登録した場合、次のようなレスポンスが返されます。
:::

::: {#ch06-61-json-response .code code-label="JSONの記述例" example="true"}
```json
{ "id": 107 }
```
:::

::: {#ch06-61-par-30 .paragraph}
※ 登録するたびに商品番号が自動採番されるため、実際に返される番号はデータベースの状態によって異なります。SQL実行時にエラーが発生した場合は、catchブロックでHTTP 500を返します。
:::

::: {#ch06-61-step-06 .step keep-next="2"}
**⑥ 登録完了後に商品一覧画面へ移動する（React）**
:::

::: {#ch06-61-par-31 .paragraph}
再び、`ch06-basic/src/samples/sample6_1/pages/ProductRegisterPage.tsx` のhandleRegister()に戻りましょう。AxiosのPOSTリクエストが成功すると、次の処理が実行されます。
:::

::: {#ch06-61-navigate .code code-label="TSX" filename="ch06-basic/src/samples/sample6_1/pages/ProductRegisterPage.tsx" start-line="31"}
```tsx
      alert(`商品が登録されました。商品番号：${response.data.id}`)
      navigate('/sample-6-1/products')
```
:::

::: {#ch06-61-par-32 .paragraph}
REST APIが返したJSONのidの値を、response.data.idから取得します。今回は自動採番された商品番号を登録完了のメッセージに表示します。第3章で学習したnavigate()を使用して商品一覧画面へ移動します。
:::

::: {#ch06-61-par-33 .paragraph}
商品一覧画面では、第5章で実装した検索処理が画面の表示時に実行されるため、新しく登録された商品も表示されます。
:::

::: {#ch06-61-par-34 .paragraph}
このように、登録の成功を確認してから画面を切り替えることが重要です。登録に失敗した場合はcatchブロックが実行され、登録画面にエラーメッセージを表示します。
:::

::: {#ch06-61-step-07 .step keep-next="1"}
**サンプルの動作確認**
:::

::: {#ch06-61-par-35 .paragraph}
起動中のREST APIを停止し、`ch06-api` と `ch06-basic` で初回のみnpm installを実行してください。VS Codeの［Npm スクリプト］から `ch06-api` の `dev:6.1` と `ch06-basic` の `dev` を起動します。不要なReact開発サーバーは停止してください。
:::

::: {#ch06-61-par-36 .paragraph}
［6.1 登録機能の実装］の［商品一覧］から［商品登録］を開き、商品名「リングノート」、単価「350」、商品画像「ノート」を指定して登録してください。登録完了のメッセージに表示された商品番号を講義用として控え、一覧にその番号の商品が追加されたことを確認します。
:::

::: {#ch06-61-heading-03 .heading level="minor"}
**【確認演習】登録機能を実装する**
:::

::: {#ch06-61-par-37 .paragraph}
講義サンプルと同じ商品登録機能を実装します。検索処理、共通レイアウト、入力フォームの基本構成は完成しています。次の順番で対象ファイルを開き、番号付きコメントの指示に従ってください。
:::

::: {#ch06-61-step-08 .step keep-next="2"}
**1．登録データを送信する（React）**
:::

::: {#ch06-61-par-38 .paragraph}
`ch06-basic-q/src/exercises/q6_1/pages/ProductRegisterPage.tsx`
:::

::: {#ch06-61-par-39 .paragraph}
➀ form要素のonSubmitを修正し、送信時にhandleRegister()が実行されるようにしてください。
:::

::: {#ch06-61-par-40 .paragraph}
➁ handleRegister()内のaxios.post()の第2引数に、登録データを指定してください。
:::

::: {#ch06-61-step-09 .step keep-next="2"}
**2．登録処理を実装する（REST API）**
:::

::: {#ch06-61-par-41 .paragraph}
`ch06-api-q/server6_1.cjs`
:::

::: {#ch06-61-par-42 .paragraph}
➂ express.json()によってJSONのボディを扱えるようにしていることを確認してください。
:::

::: {#ch06-61-par-43 .paragraph}
➃ app.post()内で、リクエストボディから商品名・単価・商品画像のパスを取得してください。
:::

::: {#ch06-61-par-44 .paragraph}
➄ プレースホルダーを使用したINSERT文を指定してください。
:::

::: {#ch06-61-par-45 .paragraph}
➅ run()に3つの登録値を、プレースホルダーの順番に合わせて指定してください。
:::

::: {#ch06-61-par-46 .paragraph}
➆ 登録成功時にHTTP 201と自動採番された商品番号を返していることを確認してください。
:::

::: {#ch06-61-step-10 .step keep-next="2"}
**3．登録完了後の画面遷移を実装する（React）**
:::

::: {#ch06-61-par-47 .paragraph}
再び `ch06-basic-q/src/exercises/q6_1/pages/ProductRegisterPage.tsx` を開いてください。
:::

::: {#ch06-61-par-48 .paragraph}
➇ handleRegister()内で、登録成功後に商品一覧画面へ移動する処理を実装してください。
:::

::: {#ch06-61-step-11 .step keep-next="1"}
**動作確認**
:::

::: {#ch06-61-par-49 .paragraph}
起動中のREST APIを停止し、`ch06-api-q` と `ch06-basic-q` で初回のみnpm installを実行してください。`ch06-api-q` の `dev:6.1` と `ch06-basic-q` の `dev` を起動します。
:::

::: {#ch06-61-par-50 .paragraph}
［6.1 登録機能の実装］の［商品一覧］から［商品登録］を開き、講義サンプルと同じ内容を登録してください。登録完了のメッセージに表示された商品番号を演習用として控え、一覧でその番号と商品名「リングノート」、単価350円、ノートの画像を確認します。初期データ6件の状態から初めて登録すると、商品番号は107、表示件数は7件になります。
:::

::: {#ch06-61-points .section-points}
この節のポイント

● フォームのonSubmitで登録処理を呼び出し、Axiosで通信する前にevent.preventDefault()で標準のフォーム送信を止める。

● axios.post()の第2引数に登録データを指定し、REST API側ではreq.bodyから受け取る。

● INSERT文のプレースホルダーの順番に合わせてrun()に値を渡す。

● 登録成功時はHTTP 201を返す。React側で自動採番された商品番号を使用する場合は、その値もJSON形式で返す。
:::

::::

<!-- CODE id="ch06-61-states" path="ch06-basic/src/samples/sample6_1/pages/ProductRegisterPage.tsx" lines="8-10" type="TSX" highlight="none" reason="既習のstate定義全体を確認する抜粋。" -->

<!-- CODE id="ch06-61-field" path="ch06-basic/src/samples/sample6_1/pages/ProductRegisterPage.tsx" lines="49-50" type="TSX" highlight="none" reason="既習のフォーム入力を確認する抜粋。" -->

<!-- CODE id="ch06-61-submit-form" path="ch06-basic/src/samples/sample6_1/pages/ProductRegisterPage.tsx" lines="45-46" type="TSX" highlights="制作メタデータ参照" -->

<!-- CODE id="ch06-61-submit-button" path="ch06-basic/src/samples/sample6_1/pages/ProductRegisterPage.tsx" lines="74-74" type="TSX" highlights="制作メタデータ参照" -->

<!-- CODE id="ch06-61-prevent-default" path="ch06-basic/src/samples/sample6_1/pages/ProductRegisterPage.tsx" lines="13-14" type="TSX" highlights="制作メタデータ参照" -->

<!-- CODE id="ch06-61-form-event-import" path="ch06-basic/src/samples/sample6_1/pages/ProductRegisterPage.tsx" lines="2-2" type="TSX" highlight="none" reason="型のインポート1行全体が説明対象。" -->

<!-- CODE id="ch06-61-data" path="ch06-basic/src/samples/sample6_1/pages/ProductRegisterPage.tsx" lines="17-21" type="TSX" highlights="制作メタデータ参照" -->

<!-- CODE id="ch06-61-post" path="ch06-basic/src/samples/sample6_1/pages/ProductRegisterPage.tsx" lines="30-30" type="TSX" highlights="制作メタデータ参照" -->

<!-- CODE id="ch06-61-json-request" example="true" type="JSONの記述例" highlight="none" reason="送信データの例全体が説明対象。実ファイルのコードではない。" -->

<!-- CODE id="ch06-61-parser" path="ch06-api/server6_1.cjs" lines="6-6" type="JavaScript" highlight="none" reason="新規の設定1行全体が説明対象。" -->

<!-- CODE id="ch06-61-receive" path="ch06-api/server6_1.cjs" lines="42-46" type="JavaScript" highlights="制作メタデータ参照" -->

<!-- CODE id="ch06-61-insert" path="ch06-api/server6_1.cjs" lines="55-56" type="JavaScript" highlights="制作メタデータ参照" -->

<!-- CODE id="ch06-61-return" path="ch06-api/server6_1.cjs" lines="57-57" type="JavaScript" highlights="制作メタデータ参照" -->

<!-- CODE id="ch06-61-json-response" example="true" type="JSONの記述例" highlight="none" reason="登録成功レスポンスの例全体が説明対象。実ファイルではない。" -->

<!-- CODE id="ch06-61-navigate" path="ch06-basic/src/samples/sample6_1/pages/ProductRegisterPage.tsx" lines="31-32" type="TSX" highlights="制作メタデータ参照" -->

:::: {#page-4 .source-page}

::: {#ch06-62-title .heading}
6.2. 更新機能の実装
:::

::: {#ch06-62-slide .slide layout="illustration"}
更新機能の実装

![更新機能の実装](assets/update-overview.svg)
:::

::: {#ch06-62-heading-01 .heading level="minor"}
**更新機能の全体像**
:::

::: {#ch06-62-par-01 .paragraph}
前節では、フォームに入力された商品情報をデータベースに登録しました。今回は、既に登録されている商品を編集し、変更した内容をデータベースに保存します。
:::

::: {#ch06-62-par-02 .paragraph}
更新機能は、次の2つの処理で構成されます。
:::

::: {#ch06-62-table-01 .table column-widths="54 46"}
| 処理 | 利用する仕組み |
|---|---|
| ① 更新前の商品情報を編集フォームに表示する。 | 5.4の詳細検索API（GET） |
| ② 変更後の商品情報をデータベースに保存する。 | 6.1の登録処理を応用した更新API（PUT） |
:::

::: {#ch06-62-par-03 .paragraph}
登録時は商品名と単価が空欄で、商品画像には「ノート」が選択されています。更新時は、保存されている商品情報を取得し、各項目の初期値として設定します。
:::

::: {#ch06-62-heading-02 .heading level="minor"}
**【サンプル】更新機能を実装する**
:::

::: {#ch06-62-par-04 .paragraph}
今回のサンプルでは、商品詳細画面から編集画面へ移動し、商品番号101の商品名を「ノート」から「大学ノート」に、単価を250円から300円に変更します。
:::

![商品編集画面の初期表示と更新後の商品詳細（画面イメージ）](assets/update-screen.png){#ch06-62-figure-screen}

::: {#ch06-62-figure-screen-caption .paragraph}
商品編集画面の初期表示と更新後の商品詳細（画面イメージ）
:::

::: {#ch06-62-heading-03 .heading level="minor" keep-next="2"}
**【前半】既存の商品情報を編集フォームに表示する**
:::

::: {#ch06-62-step-01 .step keep-next="2"}
**① 商品詳細画面から編集画面に移動する（React）**
:::

::: {#ch06-62-par-05 .paragraph}
`ch06-basic/src/samples/sample6_2/pages/ProductDetailPage.tsx` では、商品情報を取得できた場合に［編集］のLinkを表示しています。
:::

::: {#ch06-62-detail-link .code code-label="TSX" filename="ch06-basic/src/samples/sample6_2/pages/ProductDetailPage.tsx" start-line="50"}
```tsx
            <Link to={`/sample-6-2/products/${product.id}/edit`}
              className="btn btn-primary">
              編集
            </Link>
```
:::

::: {#ch06-62-par-06 .paragraph}
［編集］をクリックすると、商品番号を含む編集画面のURLへ移動します。商品番号101の場合、通常のアプリケーションでは `/products/101/edit` に相当します。本研修の画面URLは `/sample-6-2/products/101/edit` です。
:::

::: {#ch06-62-par-07 .paragraph}
次のルートを追加して、編集画面のProductEditPageを表示できるようにしています。
:::

::: {#ch06-62-route .code code-label="TSX" filename="ch06-basic/src/samples/sample6_2/routes/AppRoutes.tsx" start-line="18"}
```tsx
        <Route path="products/:id/edit" element={<ProductEditPage />} />
```
:::

::: {#ch06-62-step-02 .step keep-next="2"}
**② 編集対象の商品情報を取得する（React）**
:::

::: {#ch06-62-par-08 .paragraph}
`ch06-basic/src/samples/sample6_2/pages/ProductEditPage.tsx` に移ります。
:::

::: {#ch06-62-useparams .code code-label="TSX" filename="ch06-basic/src/samples/sample6_2/pages/ProductEditPage.tsx" start-line="14"}
```tsx
  const { id } = useParams()
```
:::

::: {#ch06-62-effect .code code-label="TSX" filename="ch06-basic/src/samples/sample6_2/pages/ProductEditPage.tsx" start-line="38"}
```tsx
  useEffect(() => {
    if (id !== undefined) {
      loadProduct(id)
    }
  }, [id])
```
:::

::: {#ch06-62-par-09 .paragraph}
5.4と同じように、useParams()でURLから商品番号を取得し、useEffect()からloadProduct()を呼び出します。
:::

::: {#ch06-62-get .code code-label="TSX" filename="ch06-basic/src/samples/sample6_2/pages/ProductEditPage.tsx" start-line="26"}
```tsx
      const response = await axios.get<Product>(`/api/products/${productId}`)
```
:::

::: {#ch06-62-par-10 .paragraph}
商品番号101の場合、`GET /api/products/101` が送信されます。
:::

::: {#ch06-62-step-03 .step keep-next="1"}
**③ 詳細検索APIから商品情報を返す（REST API）**
:::

::: {#ch06-62-par-11 .paragraph}
`ch06-api/server6_2.cjs` の `app.get('/api/products/:id', ...)` が呼び出されます。5.4で実装した詳細検索APIをそのまま使用します。req.params.idで商品番号を取得し、get()で1件を検索して、res.json(row)で返す処理です。今回、新しい検索APIを作る必要はありません。
:::

::: {#ch06-62-step-04 .step keep-next="1"}
**④ 取得した商品情報を入力欄に設定する（React）**
:::

::: {#ch06-62-par-12 .paragraph}
再びProductEditPage.tsxのloadProduct()に戻ります。
:::

::: {#ch06-62-prefill .code code-label="TSX" filename="ch06-basic/src/samples/sample6_2/pages/ProductEditPage.tsx" start-line="27"}
```tsx
      const product = response.data
      setName(product.name)
      setPrice(String(product.price))
      setImagePath(product.imagePath)
      setLoaded(true)
```
:::

::: {#ch06-62-par-13 .paragraph}
詳細検索で取得した商品情報はresponse.dataに入ります。今回は表示用のstateに商品オブジェクトを格納するのではなく、**各入力欄に対応するstateを更新します。**
:::

::: {#ch06-62-table-02 .table column-widths="43 57"}
| 取得した商品情報 | stateに設定する値 |
|---|---|
| product.name | 'ノート' |
| product.price | '250'（文字列に変換） |
| product.imagePath | '/images/products/notebook.svg' |
:::

::: {#ch06-62-par-14 .paragraph}
6.1と同じく、フォームの単価を管理するpriceは文字列のstateです。そのため、APIから取得した数値の単価をString()で文字列に変換して設定します。
:::

::: {#ch06-62-field .code code-label="TSX" filename="ch06-basic/src/samples/sample6_2/pages/ProductEditPage.tsx" start-line="84"}
```tsx
              <input id="name" type="text" className="form-control"
                value={name} onChange={(e) => setName(e.target.value)} required />
```
:::

::: {#ch06-62-par-15 .paragraph}
入力欄のvalue属性にはstateを指定しているため、setName()などで取得した値を設定するだけで、フォームに現在の商品情報が表示されます。単価、商品画像も同じ仕組みです。
:::

::: {#ch06-62-par-16 .paragraph}
※ データが取得できてから編集できるよう、loadedというstateでフォームの表示を制御しています。商品情報の取得に失敗した場合はエラーメッセージを表示し、編集フォームは表示しません。
:::

::: {#ch06-62-heading-04 .heading level="minor" keep-next="2"}
**【後半】変更内容を保存する**
:::

::: {#ch06-62-step-05 .step keep-next="1"}
**⑤ 保存ボタンのクリックで更新処理を呼び出す（React）**
:::

::: {#ch06-62-par-17 .paragraph}
入力欄の商品名を「大学ノート」に、単価を「300」に変更します。フォームの入力内容は、6.1と同じvalue属性・onChangeによってstateと連動しています。
:::

::: {#ch06-62-submit-form .code code-label="TSX" filename="ch06-basic/src/samples/sample6_2/pages/ProductEditPage.tsx" start-line="80"}
```tsx
          <form className="card p-4" style={{ maxWidth: '520px' }}
            onSubmit={handleUpdate}>
```
:::

::: {#ch06-62-submit-button .code code-label="TSX" filename="ch06-basic/src/samples/sample6_2/pages/ProductEditPage.tsx" start-line="109"}
```tsx
              <button type="submit" className="btn btn-primary">保存</button>
```
:::

::: {#ch06-62-par-18 .paragraph}
［保存］ボタンをクリックすると、フォームのonSubmitに指定したhandleUpdate()が実行されます。event.preventDefault()でフォーム送信時の標準動作を抑止する点も6.1と同じです。
:::

::: {#ch06-62-step-06 .step keep-next="1"}
**⑥ 変更後の商品情報をREST APIへ送信する（React）**
:::

::: {#ch06-62-par-19 .paragraph}
handleUpdate()では、変更された入力値をupdatedProductというオブジェクトにまとめます。
:::

::: {#ch06-62-updated-data .code code-label="TSX" filename="ch06-basic/src/samples/sample6_2/pages/ProductEditPage.tsx" start-line="49"}
```tsx
    const updatedProduct = {
      name: name,
      price: Number(price),
      imagePath: imagePath
    }
```
:::

::: {#ch06-62-par-20 .paragraph}
入力チェックを行った後、次のように更新用のAPIを呼び出します。
:::

::: {#ch06-62-put .code code-label="TSX" filename="ch06-basic/src/samples/sample6_2/pages/ProductEditPage.tsx" start-line="62"}
```tsx
      await axios.put(`/api/products/${id}`, updatedProduct)
```
:::

::: {#ch06-62-par-21 .paragraph}
登録にはaxios.post()を使用しましたが、更新には **axios.put()** を使用します。
:::

::: {#ch06-62-par-22 .paragraph}
更新する場合は、**どの商品を更新するのか** と **どのような内容に更新するのか** の2つの情報を送る必要があります。
:::

::: {#ch06-62-table-03 .table column-widths="56 44"}
| 送信内容 | 指定する場所 |
|---|---|
| 更新対象の商品番号（101） | 第1引数：URLのパス |
| 変更後の商品名・単価・商品画像のパス | 第2引数：updatedProduct |
:::

::: {#ch06-62-par-23 .paragraph}
今回、送信されるリクエストは次のとおりです。
:::

::: {#ch06-62-par-24 .paragraph keep-next="1"}
`PUT /api/products/101`
:::

::: {#ch06-62-json-request .code code-label="JSONの記述例" example="true"}
```json
{
  "name": "大学ノート",
  "price": 300,
  "imagePath": "/images/products/notebook.svg"
}
```
:::

::: {#ch06-62-par-25 .paragraph}
商品番号はURLのパスで指定し、変更後の商品情報はリクエストボディで送信します。
:::

::: {#ch06-62-step-07 .step keep-next="2"}
**⑦ 更新対象と変更内容を受け取る（REST API）**
:::

::: {#ch06-62-par-26 .paragraph}
`ch06-api/server6_2.cjs` に移ります。5.4までの検索用APIと6.1の登録用APIに加え、次の更新用APIを追加しています。
:::

::: {#ch06-62-receive .code code-label="JavaScript" filename="ch06-api/server6_2.cjs" start-line="64"}
```javascript
app.put('/api/products/:id', (req, res) => {
  try {
    const id = req.params.id
    const name = req.body?.name
    const price = req.body?.price
    const imagePath = req.body?.imagePath
```
:::

::: {#ch06-62-par-27 .paragraph}
Expressではapp.put()を使用してPUTリクエストを受け付けます。詳細検索APIとURLのパスは同じですが、HTTPメソッドが異なるため、別の処理として定義できます。
:::

![更新対象の商品番号と変更後のデータの受け渡し](assets/update-request.svg){#ch06-62-figure-request}

::: {#ch06-62-figure-request-caption .paragraph}
更新対象の商品番号と変更後のデータの受け渡し
:::

::: {#ch06-62-table-04 .table column-widths="32 31 37"}
| 取得するデータ | 記述 | 今回の値 |
|---|---|---|
| 更新対象の商品番号 | req.params.id | '101' |
| 変更後の商品名 | req.body?.name | '大学ノート' |
| 変更後の単価 | req.body?.price | 300 |
| 変更後の商品画像 | req.body?.imagePath | ノートの画像パス |
:::

::: {#ch06-62-par-28 .paragraph}
このように、更新処理では、5.4で学習したreq.paramsと6.1で学習したreq.bodyを組み合わせて使用します。JSONの解析設定やサーバー側の入力チェックは登録処理と同じ考え方です。
:::

::: {#ch06-62-step-08 .step keep-next="1"}
**⑧ UPDATE文を実行して商品情報を更新する（REST API）**
:::

::: {#ch06-62-update .code code-label="JavaScript" filename="ch06-api/server6_2.cjs" start-line="78"}
```javascript
    const sql = 'UPDATE products SET name = ?, price = ?, imagePath = ? WHERE id = ?'
    const result = db.prepare(sql).run(name, price, imagePath, id)
```
:::

::: {#ch06-62-par-29 .paragraph}
UPDATE文では、SET句に更新する列と値を指定し、WHERE句に更新対象を指定します。
:::

::: {#ch06-62-par-30 .paragraph}
**WHERE句を指定し忘れると、すべての商品が更新される可能性があります。** 今回はWHERE id = ?で商品番号が一致する行だけを更新します。
:::

::: {#ch06-62-par-31 .paragraph}
プレースホルダーの順番に合わせて、run()の引数に値を指定します。今回は登録処理の3つの値に加えて、最後に更新対象の商品番号を指定します。
:::

::: {#ch06-62-table-05 .table column-widths="12 30 24 34"}
| 順番 | UPDATE文の指定 | run()の引数 | 今回の値 |
|---|---|---|---|
| 1 | name = ? | name | '大学ノート' |
| 2 | price = ? | price | 300 |
| 3 | imagePath = ? | imagePath | ノートの画像パス |
| 4 | WHERE id = ? | id | '101' |
:::

::: {#ch06-62-par-32 .paragraph}
更新もデータを変更する処理であるため、6.1と同じrun()を使用します。
:::

::: {#ch06-62-step-09 .step keep-next="1"}
**⑨ 更新結果をReact側へ返す（REST API）**
:::

::: {#ch06-62-return .code code-label="JavaScript" filename="ch06-api/server6_2.cjs" start-line="80"}
```javascript
    if (result.changes === 0) {
      res.status(404).json({ message: '商品が見つかりません。' })
      return
    }
    res.status(204).end()
```
:::

::: {#ch06-62-par-33 .paragraph}
登録時はresult.lastInsertRowidで自動採番された商品番号を取得しました。更新時は既存の商品番号を使用するため、新しく採番する必要はありません。
:::

::: {#ch06-62-par-34 .paragraph}
run()の戻り値のchangesから、UPDATE文の実行によって更新された行数を確認できます。0件の場合は更新対象の商品が存在しないため、HTTP 404を返します。
:::

::: {#ch06-62-par-35 .paragraph}
6.1では自動採番された商品番号をReact側で使用するため、レスポンスボディにidを指定しました。今回はReact側が更新対象の商品番号を既に持っているため、その番号を改めて返す必要はありません。
:::

::: {#ch06-62-par-36 .paragraph}
**更新に成功した場合は、res.status(204).end()で、処理が成功したことだけを返します。** HTTP 204（No Content）は、処理に成功したことと、レスポンスボディがないことを示します。end()でレスポンスを終了します。
:::

::: {#ch06-62-step-10 .step keep-next="1"}
**⑩ 更新完了後に商品詳細画面へ移動する（React）**
:::

::: {#ch06-62-par-37 .paragraph}
再びProductEditPage.tsxのhandleUpdate()に戻ります。PUTリクエストが成功すると、次の処理が実行されます。
:::

::: {#ch06-62-navigate .code code-label="TSX" filename="ch06-basic/src/samples/sample6_2/pages/ProductEditPage.tsx" start-line="63"}
```tsx
      alert('商品情報を更新しました。')
      navigate(`/sample-6-2/products/${id}`)
```
:::

::: {#ch06-62-par-38 .paragraph}
更新処理が成功すると、awaitの後続の処理が実行されます。今回はレスポンスボディを使用しないため、axios.put()の戻り値を変数に格納する必要はありません。更新完了のメッセージを表示した後、useParams()で取得済みのidを使用して、その商品の詳細画面へ移動します。
:::

::: {#ch06-62-par-39 .paragraph}
詳細画面では、5.4と同じ詳細検索が実行されるため、データベースに保存された変更後の商品情報が表示されます。更新に失敗した場合は編集画面のままエラーメッセージを表示します。
:::

::: {#ch06-62-step-11 .step keep-next="1"}
**サンプルの動作確認**
:::

::: {#ch06-62-par-40 .paragraph}
起動中のREST APIを停止し、VS Codeの［Npm スクリプト］から `ch06-api` の `dev:6.2` を起動してください。Reactは `ch06-basic` の `dev` を使用します（未起動の場合のみ起動してください）。
:::

::: {#ch06-62-par-41 .paragraph}
［6.2 更新機能の実装］の［商品一覧］から商品番号101の詳細を開き、［編集］をクリックしてください。編集画面に現在の商品情報が表示されることを確認し、商品名を「大学ノート」に、単価を300円に変更して［保存］をクリックします。詳細画面に変更後の商品情報が表示され、商品番号が101のままであることを確認してください。
:::

::: {#ch06-62-par-42 .paragraph}
※ 既に登録・更新したデータがある場合、初期表示の内容は異なります。今回の操作で、登録済みのデータを初期化する必要はありません。
:::

::: {#ch06-62-heading-05 .heading level="minor"}
**【確認演習】更新機能を実装する**
:::

::: {#ch06-62-par-43 .paragraph}
講義サンプルと同様に、商品情報を取得して編集フォームに表示し、変更内容を保存する機能を実装します。検索機能と登録機能はあらかじめ完成しています。以下の順番で対象ファイルを開き、番号付きコメントの指示に従ってください。
:::

::: {#ch06-62-step-12 .step keep-next="3"}
**【前半】既存の商品情報を表示する**
:::

::: {#ch06-62-exercise-01 .step level="detail" keep-next="2"}
**1．編集画面へ移動する（React）**
:::

::: {#ch06-62-par-44 .paragraph}
`ch06-basic-q/src/exercises/q6_2/pages/ProductDetailPage.tsx`
:::

::: {#ch06-62-par-45 .paragraph}
➀ ［編集］のLinkに、表示中の商品番号を指定していることを確認してください。
:::

::: {#ch06-62-exercise-02 .step level="detail" keep-next="2"}
**2．既存の商品情報を取得し、入力欄に設定する（React）**
:::

::: {#ch06-62-par-46 .paragraph}
`ch06-basic-q/src/exercises/q6_2/pages/ProductEditPage.tsx`
:::

::: {#ch06-62-par-47 .paragraph}
➁ useParams()・useEffect()・loadProduct()によって詳細検索APIを呼び出す処理を確認してください。詳細検索APIは既に実装済みのため、変更する必要はありません。
:::

::: {#ch06-62-par-48 .paragraph}
➂ loadProduct()内で、取得した商品情報を商品名・単価・商品画像の3つのstateに設定してください。単価は文字列に変換してください。
:::

::: {#ch06-62-step-13 .step keep-next="3"}
**【後半】変更内容を保存する**
:::

::: {#ch06-62-exercise-03 .step level="detail" keep-next="2"}
**3．変更内容を送信する（React）**
:::

::: {#ch06-62-par-49 .paragraph}
引き続き `ch06-basic-q/src/exercises/q6_2/pages/ProductEditPage.tsx` を使用します。
:::

::: {#ch06-62-par-50 .paragraph}
➃ フォームのonSubmitでhandleUpdate()が呼び出されることを確認してください。
:::

::: {#ch06-62-par-51 .paragraph}
➄ handleUpdate()内のaxios.put()のURLと第2引数を修正し、更新対象の商品番号と変更後の商品情報を送信してください。
:::

::: {#ch06-62-exercise-04 .step level="detail" keep-next="3"}
**4．更新処理を実装する（REST API）**
:::

::: {#ch06-62-par-52 .paragraph}
`ch06-api-q/server6_2.cjs`
:::

::: {#ch06-62-par-53 .paragraph}
`app.put('/api/products/:id', ...)` の処理を編集します。
:::

::: {#ch06-62-par-54 .paragraph}
➅ パスパラメータから商品番号を、リクエストボディから変更後の商品情報を取得してください。
:::

::: {#ch06-62-par-55 .paragraph}
➆ 商品番号で更新対象を限定するUPDATE文を、プレースホルダーを使用して指定してください。
:::

::: {#ch06-62-par-56 .paragraph}
➇ run()に4つの値を、プレースホルダーの順番に合わせて指定してください。
:::

::: {#ch06-62-par-57 .paragraph}
➈ 更新件数が0件の場合の処理と、成功時にHTTP 204を返す処理を確認してください。
:::

::: {#ch06-62-exercise-05 .step level="detail" keep-next="2"}
**5．更新後の画面遷移を実装する（React）**
:::

::: {#ch06-62-par-58 .paragraph}
再び `ch06-basic-q/src/exercises/q6_2/pages/ProductEditPage.tsx` を開いてください。
:::

::: {#ch06-62-par-59 .paragraph}
➉ handleUpdate()内で、取得済みの商品番号idを使用して、更新した商品の詳細画面へ移動する処理を実装してください。
:::

::: {#ch06-62-step-14 .step keep-next="1"}
**動作確認**
:::

::: {#ch06-62-par-60 .paragraph}
編集したファイルを保存してください。起動中のREST APIを停止し、`ch06-api-q` の `dev:6.2` を起動してください。Reactは `ch06-basic-q` の `dev` を使用します（未起動の場合のみ起動してください）。
:::

::: {#ch06-62-par-61 .paragraph}
［6.2 更新機能の実装］の［商品一覧］から商品番号101の詳細を開き、講義サンプルと同じ操作で更新してください。編集画面で現在の値を確認し、更新後の詳細と一覧で商品番号101・大学ノート・300円・ノート画像を確認します。商品番号102の編集画面でも、［商品画像］が「ボールペン」になっていることを確認し、［キャンセル］で戻ってください。
:::

::: {#ch06-62-points .section-points}
この節のポイント

● 更新画面では、詳細検索APIから取得した商品情報を入力用stateに設定する。

● axios.put()のURLで更新対象を指定し、第2引数に変更後のデータを指定する。

● REST API側ではreq.paramsから更新対象、req.bodyから変更後のデータを取得する。

● UPDATE文のWHERE句で更新対象を限定し、プレースホルダーの順番に合わせてrun()に値を渡す。

● 更新成功時に追加で返す情報がなければHTTP 204を返し、React側は取得済みの商品番号を使用して詳細画面へ移動する。
:::

::::

<!-- CODE id="ch06-62-detail-link" path="ch06-basic/src/samples/sample6_2/pages/ProductDetailPage.tsx" lines="50-53" type="TSX" highlights="制作メタデータ参照" -->

<!-- CODE id="ch06-62-route" path="ch06-basic/src/samples/sample6_2/routes/AppRoutes.tsx" lines="18-18" type="TSX" highlight="none" reason="3章で学習済みのルート定義1行全体が確認対象。" -->

<!-- CODE id="ch06-62-useparams" path="ch06-basic/src/samples/sample6_2/pages/ProductEditPage.tsx" lines="14-14" type="TSX" highlight="none" reason="5.4で学習済みの1行全体を確認する。" -->

<!-- CODE id="ch06-62-effect" path="ch06-basic/src/samples/sample6_2/pages/ProductEditPage.tsx" lines="38-42" type="TSX" highlights="制作メタデータ参照" -->

<!-- CODE id="ch06-62-get" path="ch06-basic/src/samples/sample6_2/pages/ProductEditPage.tsx" lines="26-26" type="TSX" highlight="none" reason="既習の詳細検索API呼び出し1行全体が確認対象。" -->

<!-- CODE id="ch06-62-prefill" path="ch06-basic/src/samples/sample6_2/pages/ProductEditPage.tsx" lines="27-31" type="TSX" highlights="制作メタデータ参照" -->

<!-- CODE id="ch06-62-field" path="ch06-basic/src/samples/sample6_2/pages/ProductEditPage.tsx" lines="84-85" type="TSX" highlights="制作メタデータ参照" -->

<!-- CODE id="ch06-62-submit-form" path="ch06-basic/src/samples/sample6_2/pages/ProductEditPage.tsx" lines="80-81" type="TSX" highlights="制作メタデータ参照" -->

<!-- CODE id="ch06-62-submit-button" path="ch06-basic/src/samples/sample6_2/pages/ProductEditPage.tsx" lines="109-109" type="TSX" highlights="制作メタデータ参照" -->

<!-- CODE id="ch06-62-updated-data" path="ch06-basic/src/samples/sample6_2/pages/ProductEditPage.tsx" lines="49-53" type="TSX" highlights="制作メタデータ参照" -->

<!-- CODE id="ch06-62-put" path="ch06-basic/src/samples/sample6_2/pages/ProductEditPage.tsx" lines="62-62" type="TSX" highlights="制作メタデータ参照" -->

<!-- CODE id="ch06-62-json-request" example="true" type="JSONの記述例" highlight="none" reason="送信するJSON全体の例。" -->

<!-- CODE id="ch06-62-receive" path="ch06-api/server6_2.cjs" lines="64-69" type="JavaScript" highlights="制作メタデータ参照" -->

<!-- CODE id="ch06-62-update" path="ch06-api/server6_2.cjs" lines="78-79" type="JavaScript" highlights="制作メタデータ参照" -->

<!-- CODE id="ch06-62-return" path="ch06-api/server6_2.cjs" lines="80-84" type="JavaScript" highlights="制作メタデータ参照" -->

<!-- CODE id="ch06-62-navigate" path="ch06-basic/src/samples/sample6_2/pages/ProductEditPage.tsx" lines="63-64" type="TSX" highlights="制作メタデータ参照" -->

:::: {#page-5 .source-page}

::: {#ch06-63-title .heading}
6.3. 削除機能の実装
:::

::: {#ch06-63-slide .slide layout="illustration"}
削除機能の実装

![削除機能の実装（画面イメージ）](assets/delete-overview-mock.png)
:::

::: {#ch06-63-heading-01 .heading level="minor"}
**商品情報を削除するには**
:::

::: {#ch06-63-par-01 .paragraph}
今回は、商品詳細画面に［削除］ボタンを追加します。削除したデータは元に戻せないため、すぐに削除するのではなく、確認ダイアログを表示し、利用者が削除を選択した場合だけREST APIを呼び出します。削除が完了したら商品一覧画面へ戻ります。
:::

::: {#ch06-63-heading-02 .heading level="minor" keep-next="2"}
**【サンプル】削除機能を実装する**
:::

::: {#ch06-63-step-01 .step keep-next="1"}
**① 削除ボタンをクリックする（React）**
:::

::: {#ch06-63-par-02 .paragraph}
`ch06-basic/src/samples/sample6_3/pages/ProductDetailPage.tsx` を確認してください。商品情報を表示する部分に［削除］ボタンを追加します。
:::

::: {#ch06-63-button .code code-label="TSX" filename="ch06-basic/src/samples/sample6_3/pages/ProductDetailPage.tsx" start-line="71"}
```tsx
            <button type="button" className="btn btn-danger ms-2"
              onClick={() => handleDelete(product.id)}>
              削除
            </button>
```
:::

::: {#ch06-63-par-03 .paragraph}
［削除］をクリックすると、表示中の商品番号product.idを引数としてhandleDelete()を呼び出します。
:::

::: {#ch06-63-step-02 .step keep-next="1"}
**② 削除の確認を行い、DELETEリクエストを送信する（React）**
:::

::: {#ch06-63-confirm .code code-label="TSX" filename="ch06-basic/src/samples/sample6_3/pages/ProductDetailPage.tsx" start-line="36"}
```tsx
  async function handleDelete(productId: number) {
    if (!window.confirm('この商品を削除してもよろしいですか？')) {
      return
    }
```
:::

::: {#ch06-63-par-04 .paragraph}
window.confirm()は、ブラウザーの確認ダイアログを表示するメソッドです。［OK］をクリックするとtrue、［キャンセル］をクリックするとfalseが返ります。今回はキャンセルの場合にreturnで関数の処理を終了するため、削除リクエストは送信されません。
:::

::: {#ch06-63-par-05 .paragraph}
［OK］をクリックした場合は、次の処理に進みます。
:::

::: {#ch06-63-request .code code-label="TSX" filename="ch06-basic/src/samples/sample6_3/pages/ProductDetailPage.tsx" start-line="43"}
```tsx
      await axios.delete(`/api/products/${productId}`)
```
:::

::: {#ch06-63-par-06 .paragraph}
削除には、**axios.delete()** を使用します。削除する商品番号だけをURLのパスで指定します。更新処理とは異なり、変更後の商品情報を送信する必要はありません。
:::

::: {#ch06-63-par-07 .paragraph}
例えば、商品番号107の商品を削除する場合、`DELETE /api/products/107` が送信されます。
:::

::: {#ch06-63-step-03 .step keep-next="1"}
**③ 削除対象の商品番号を受け取り、DELETE文を実行する（REST API）**
:::

::: {#ch06-63-par-08 .paragraph}
`ch06-api/server6_3.cjs` に移ります。DELETEリクエストを受け付けるための処理を追加しています。
:::

::: {#ch06-63-delete .code code-label="JavaScript" filename="ch06-api/server6_3.cjs" start-line="91"}
```javascript
app.delete('/api/products/:id', (req, res) => {
  try {
    const id = req.params.id
    const sql = 'DELETE FROM products WHERE id = ?'
    const result = db.prepare(sql).run(id)
```
:::

::: {#ch06-63-par-09 .paragraph}
app.delete()は、指定したURLのパスへのDELETEリクエストを受け付けます。詳細検索や更新と同じように、req.params.idで対象の商品番号を取得し、DELETE文のプレースホルダーにその値を設定してrun()で実行します。
:::

::: {#ch06-63-par-10 .paragraph}
**DELETE文では、WHERE句で削除対象を限定する必要があります。WHERE句を指定しないと、テーブル内のすべてのデータが削除されるため、注意してください。**
:::

::: {#ch06-63-step-04 .step keep-next="1"}
**④ 削除結果を返す（REST API）**
:::

::: {#ch06-63-return .code code-label="JavaScript" filename="ch06-api/server6_3.cjs" start-line="96"}
```javascript
    if (result.changes === 0) {
      res.status(404).json({ message: '商品が見つかりません。' })
      return
    }
    res.status(204).end()
```
:::

::: {#ch06-63-par-11 .paragraph}
6.2と同様に、result.changesで処理件数を確認します。削除対象が存在せず、削除件数が0件の場合はHTTP 404を返します。削除に成功した場合は、React側へ追加で返す情報がないため、HTTP 204（No Content）を返します。
:::

::: {#ch06-63-step-05 .step keep-next="1"}
**⑤ 削除完了後に商品一覧画面へ移動する（React）**
:::

::: {#ch06-63-par-12 .paragraph}
再び `ch06-basic/src/samples/sample6_3/pages/ProductDetailPage.tsx` のhandleDelete()に戻りましょう。
:::

::: {#ch06-63-navigate .code code-label="TSX" filename="ch06-basic/src/samples/sample6_3/pages/ProductDetailPage.tsx" start-line="44"}
```tsx
      alert('商品を削除しました。')
      navigate('/sample-6-3/products')
```
:::

::: {#ch06-63-par-13 .paragraph}
削除処理が成功したら、完了メッセージを表示し、useNavigate()で取得したnavigate()を使用して商品一覧画面へ移動します。商品一覧では再び検索APIが呼び出されるため、削除した商品は表示されなくなります。
:::

::: {#ch06-63-par-14 .paragraph}
削除に失敗した場合はcatchブロックでエラーメッセージを表示し、商品詳細画面にとどまります。
:::

::: {#ch06-63-step-06 .step keep-next="1"}
**サンプルの動作確認**
:::

::: {#ch06-63-par-15 .paragraph}
起動中のREST APIを停止し、VS Codeの［Npm スクリプト］から `ch06-api` の `dev:6.3` を起動してください。Reactは `ch06-basic` の `dev` を使用します（未起動の場合のみ起動してください）。
:::

::: {#ch06-63-par-16 .paragraph}
［6.3 削除機能の実装］の［商品一覧］を開きます。6.1で講義用に控えた商品番号と一致するリングノートの［詳細］を開いてください。［削除］をクリックし、［キャンセル］を選んで商品が残ることを確認します。もう一度［削除］をクリックして［OK］を選び、その番号の商品が一覧から消えたことを確認してください。
:::

::: {#ch06-63-par-17 .paragraph}
※ 番号が不明な場合や該当商品がない場合は、テスト用のリングノート（350円・ノート画像）を登録し、新たに控えた番号の商品だけを削除してください。初期商品（商品番号101〜106）は削除しないでください。
:::

::: {#ch06-63-heading-03 .heading level="minor"}
**【確認演習】削除機能を実装する**
:::

::: {#ch06-63-par-18 .paragraph}
講義サンプルと同様に、商品詳細画面に削除機能を実装します。検索・登録・更新機能は既に完成しています。次の順番で対象ファイルを開き、番号付きコメントの指示に従ってください。
:::

::: {#ch06-63-step-07 .step level="detail" keep-next="1"}
**1．削除リクエストを送信する（React）**
:::

::: {#ch06-63-par-19 .paragraph}
`ch06-basic-q/src/exercises/q6_3/pages/ProductDetailPage.tsx`
:::

::: {#ch06-63-par-20 .paragraph}
➀ ［削除］ボタンのonClickを修正し、表示中の商品番号をhandleDelete()に渡してください。
:::

::: {#ch06-63-par-21 .paragraph}
➁ handleDelete()内で、確認ダイアログのキャンセル時に処理が終了することを確認してください。
:::

::: {#ch06-63-par-22 .paragraph}
➂ axios.delete()のURLを修正し、削除対象の商品番号を送信してください。
:::

::: {#ch06-63-step-08 .step level="detail" keep-next="1"}
**2．削除処理を実装する（REST API）**
:::

::: {#ch06-63-par-23 .paragraph}
`ch06-api-q/server6_3.cjs`
:::

::: {#ch06-63-par-24 .paragraph}
`app.delete('/api/products/:id', ...)` の処理を編集します。
:::

::: {#ch06-63-par-25 .paragraph}
➃ パスパラメータから削除対象の商品番号を取得してください。
:::

::: {#ch06-63-par-26 .paragraph}
➄ 商品番号で削除対象を限定するDELETE文を指定してください。WHERE句を忘れないようにしてください。
:::

::: {#ch06-63-par-27 .paragraph}
➅ run()の引数にプレースホルダーに対応する商品番号を指定してください。
:::

::: {#ch06-63-par-28 .paragraph}
➆ 削除件数が0件の場合の処理と、成功時にHTTP 204を返す処理を確認してください。
:::

::: {#ch06-63-step-09 .step level="detail" keep-next="1"}
**3．削除完了後の画面遷移を実装する（React）**
:::

::: {#ch06-63-par-29 .paragraph}
再び `ch06-basic-q/src/exercises/q6_3/pages/ProductDetailPage.tsx` を開いてください。
:::

::: {#ch06-63-par-30 .paragraph}
➇ handleDelete()内で、削除成功後に商品一覧画面へ移動する処理を実装してください。
:::

::: {#ch06-63-step-10 .step keep-next="1"}
**動作確認**
:::

::: {#ch06-63-par-31 .paragraph}
編集したファイルを保存し、起動中のREST APIを停止してください。`ch06-api-q` の `dev:6.3` を起動します。Reactは `ch06-basic-q` の `dev` を使用します（未起動の場合のみ起動してください）。
:::

::: {#ch06-63-par-32 .paragraph}
［6.3 削除機能の実装］の［商品一覧］を開きます。6.1で演習用に控えた商品番号と一致するリングノートの［詳細］を開いてください。番号が不明な場合や該当商品がない場合は、先にテスト用の商品を登録して番号を控えます。［削除］をクリックして［キャンセル］を選び、商品が残ることを確認します。もう一度［削除］をクリックして［OK］を選びます。削除完了のメッセージが表示され、その番号の商品が一覧から消えれば演習完了です。
:::

::: {#ch06-63-points .section-points}
この節のポイント

● 確認ダイアログを表示し、利用者が削除を選択した場合だけ削除処理を実行する。

● axios.delete()のURLに削除対象の商品番号を指定し、app.delete()でDELETEリクエストを受け付ける。

● DELETE文のWHERE句で削除対象を限定し、run()で実行する。

● 削除成功時はHTTP 204を返し、React側は成功を確認して商品一覧画面へ移動する。
:::

::::

:::: {#page-6 .source-page}

::: {#ch06-summary-title .heading}
章のまとめ
:::

::: {#ch06-summary-slide .slide layout="summary"}
章のまとめ

■ 登録機能の実装

■ 更新機能の実装

■ 削除機能の実装
:::

::: {#ch06-summary-par-01 .paragraph}
この章では、ReactからREST APIへデータを送信し、データベースで商品の登録・更新・削除を行う方法を学習しました。
:::

::: {#ch06-summary-par-02 .paragraph}
登録では、フォームの入力内容をPOSTで送信し、INSERT文を実行しました。更新では、詳細検索で取得した商品情報を入力欄に表示し、変更内容と対象の商品番号をPUTで送信して、UPDATE文を実行しました。削除では、利用者の確認後にDELETEリクエストを送信し、対象の商品を削除しました。
:::

::: {#ch06-summary-par-03 .paragraph}
第5章と第6章で学習した処理を整理すると、次のようになります。
:::

::: {#ch06-summary-table-01 .table column-widths="28 24 25 23"}
| 操作 | HTTPメソッド | Express | SQLの実行 |
|---|---|---|---|
| 全件検索 | GET | `app.get()` | `all()` |
| キーワード検索 | GET | `app.get()` | `all()` |
| 詳細検索 | GET | `app.get()` | `get()` |
| 登録 | POST | `app.post()` | `run()` |
| 更新 | PUT | `app.put()` | `run()` |
| 削除 | DELETE | `app.delete()` | `run()` |
:::

::: {#ch06-summary-par-04 .paragraph}
以上で、Reactによる画面の表示・入力・画面遷移と、REST APIを介したデータベースの操作を組み合わせ、商品の登録・検索・更新・削除（CRUD）ができるSPAを完成させました。
:::

::::

<!-- CODE id="ch06-63-button" path="ch06-basic/src/samples/sample6_3/pages/ProductDetailPage.tsx" lines="71-74" type="TSX" highlights="制作メタデータ参照" -->

<!-- CODE id="ch06-63-confirm" path="ch06-basic/src/samples/sample6_3/pages/ProductDetailPage.tsx" lines="36-39" type="TSX" highlights="制作メタデータ参照" -->

<!-- CODE id="ch06-63-request" path="ch06-basic/src/samples/sample6_3/pages/ProductDetailPage.tsx" lines="43-43" type="TSX" highlight="none" reason="DELETEリクエストを送信する1行全体が新規学習対象。" -->

<!-- CODE id="ch06-63-delete" path="ch06-api/server6_3.cjs" lines="91-95" type="JavaScript" highlights="制作メタデータ参照" -->

<!-- CODE id="ch06-63-return" path="ch06-api/server6_3.cjs" lines="96-100" type="JavaScript" highlight="none" reason="6.2と同じ結果判定・204返却の確認。" -->

<!-- CODE id="ch06-63-navigate" path="ch06-basic/src/samples/sample6_3/pages/ProductDetailPage.tsx" lines="44-45" type="TSX" highlight="none" reason="既習の成功通知・navigate()の確認。" -->
