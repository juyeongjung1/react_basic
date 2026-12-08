// 演習 3.2. URLに応じて画面を切り替える
// 演習内のURLと画面を対応付けるルート設定

import { Route, Routes } from 'react-router'
/* a. 画面コンポーネントの読み込みの確認
   各ルートの element で使うホーム画面（HomePage）、社員一覧画面（EmployeeListPage）、ご利用案内画面（GuidePage）が、pages フォルダーから読み込まれていることを確認してください。
 */
import HomePage from '../pages/HomePage'
import EmployeeListPage from '../pages/EmployeeListPage'
import GuidePage from '../pages/GuidePage'

export default function AppRoutes() {
  return (
    /* b. ホーム画面のルート設定
       Routes の中に、path が空文字列 ''、element がホーム画面（HomePage）のReact要素となる Route を定義してください。
     */
    /* c. 社員一覧・ご利用案内のルート設定
       Routes の中に2つの Route を定義し、path と element に次の対応関係を指定してください。
       element には、表に示す画面コンポーネントのReact要素を指定してください。
       path の値 / 意味 / element に指定するコンポーネント
       'employees' / 社員一覧画面 / EmployeeListPage
       'guide' / ご利用案内画面 / GuidePage
       ※演習の入口となるURLのパス /exercise-3-2 はあらかじめ設定されています。
       未設定のパスを開いたときのメッセージを表示するためのルートも用意されています。これらは変更する必要はありません。
     */
    <Routes>
      <Route path="*" element={
        <main className="container mt-4"><p>対象の画面はまだ設定されていません。</p></main>
      } />
    </Routes>
  )
}
