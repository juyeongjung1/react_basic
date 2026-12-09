// 演習 3.2. URLに応じて画面を切り替える
// 演習内のURLと画面を対応付けるルート設定

import { Route, Routes } from 'react-router'
/* a. 画面コンポーネントの読み込みの確認
   各ルートの element で使うホーム画面（HomePage）、社員一覧画面（EmployeeListPage）、ご利用案内画面（GuidePage）が、pages フォルダーから読み込まれていることを確認してください。
   解説: 3画面を読み込むと、各コンポーネントをRouteのelementで使用できます。
 */
import HomePage from '../pages/HomePage'
import EmployeeListPage from '../pages/EmployeeListPage'
import GuidePage from '../pages/GuidePage'

export default function AppRoutes() {
  return (
    /* b. ホーム画面のルート設定
       Routes の中に、path が空文字列 ''、element がホーム画面（HomePage）のReact要素となる Route を定義してください。
       解説: 空の相対パスは外側で指定した演習の入口に一致します。
     */
    /* c. 社員一覧・ご利用案内のルート設定
       Routes の中に、社員一覧とご利用案内の Route を1つずつ定義してください。
       各 Route の path にパスを、element に対応する画面コンポーネントのReact要素を指定してください。
       詳細は、演習ガイドの演習3.2（手順 c）の表を参照してください。
       ※演習の入口となるURLのパス /exercise-3-2 はあらかじめ設定されています。
       未設定のパスを開いたときのメッセージを表示するためのルートも用意されています。これらは変更する必要はありません。
       解説: 入口に続く相対パスで画面を選び、指定したReact要素を表示します。
     */
    <Routes>
      <Route path="" element={<HomePage />} />
      <Route path="employees" element={<EmployeeListPage />} />
      <Route path="guide" element={<GuidePage />} />
      <Route path="*" element={
        <main className="container mt-4"><p>対象の画面はまだ設定されていません。</p></main>
      } />
    </Routes>
  )
}
