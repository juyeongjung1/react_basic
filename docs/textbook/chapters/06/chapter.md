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
フォームの送信には、form要素の **onSubmit** と、button要素の **type="submit"** を使用します。［登録］をクリックすると、フォームの送信イベントが発生し、onSubmitに指定したhandleRegister()が実行されます。入力欄でEnterキーを押してフォームを送信した場合も、同じ処理を利用できます。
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
起動中のREST APIを停止し、`ch06-api` と `ch06-basic` で初回のみnpm installを実行してください。VS Codeの［NPMスクリプト］から `ch06-api` の `dev:6.1` と `ch06-basic` の `dev` を起動します。不要なReact開発サーバーは停止してください。
:::

::: {#ch06-61-par-36 .paragraph}
［6.1 登録機能の実装］の［商品一覧］から［商品登録］を開き、商品名「リングノート」、単価「350」、商品画像「ノート」を指定して登録してください。登録完了のメッセージが表示され、商品一覧に登録した商品が追加されていることを確認します。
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
［6.1 登録機能の実装］の［商品一覧］から［商品登録］を開き、講義サンプルと同じ内容を登録してください。登録完了のメッセージが表示され、一覧に自動採番された商品番号・リングノート・350円・ノート画像が追加されれば演習完了です。初期DBで最初に登録した場合、商品番号は107、表示件数は7件になります。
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
