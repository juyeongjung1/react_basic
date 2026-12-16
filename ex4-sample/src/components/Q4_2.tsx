/* 演習 4.2. Axiosで社員一覧を取得する */

/* a. Axiosの読み込み（Q4_2.tsx）
    ファイルの先頭のコメント a の直後に、
    パッケージ axios から axios をインポートしてください。
    解説: Axiosを読み込むことでaxios.get()を呼び出せます。
 */
import axios from 'axios'

export default function Q4_2() {
  /* b. 社員情報を取得する関数（handleGetEmployees）の作成（Q4_2.tsx）
      関数コンポーネント内のコメント b の直後に、
      引数のない非同期関数（handleGetEmployees）を作成してください。
      async を使用し、次の処理を関数内に記述してください。
      1. axios.get() の第1引数にURLのパス '/api/employees' を指定し、
         GETリクエストを送信してください。
         ホスト名やポート番号は付けません。
         await で受け取ったレスポンスを定数 response に格納してください。
      2. console.log() で社員データの配列（response.data）を出力してください。
      3. 続けて、console.log() に文字列 '取得件数：' と
         配列の要素数（response.data.length）を引数として渡し、
         取得件数を出力してください。
      解説: awaitでレスポンスを受け取ってから、
            dataプロパティと配列のlengthを参照します。
   */
  async function handleGetEmployees() {
    const response = await axios.get('/api/employees')
    console.log(response.data)
    console.log('取得件数：', response.data.length)
  }

  return (
    <main className="container mt-4">
      <h1>社員情報の取得</h1>
      <p>取得した社員情報は、ブラウザーのコンソールに表示されます。</p>
      {/* c. ボタンのイベント設定（Q4_2.tsx）
          ［社員一覧を取得］ボタンの開始タグを閉じる > より前に
          onClick を追加し、
          クリック時に社員情報を取得する関数（handleGetEmployees）が
          実行されるようにしてください。
          解説: onClickには呼び出し結果ではなく関数を渡します。
       */}
      <button type="button" className="btn btn-primary mb-3" onClick={handleGetEmployees}>
        社員一覧を取得
      </button>
    </main>
  )
}
