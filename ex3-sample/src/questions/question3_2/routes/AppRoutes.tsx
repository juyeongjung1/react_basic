// 演習 3.2. URLに応じて画面を切り替える
// 演習内のURLと画面を対応付けるルート設定

import { Route, Routes } from 'react-router'
// a. 画面コンポーネントの読み込み
// pages フォルダーにある HomePage、EmployeeListPage、GuidePage の3つのコンポーネントをインポートしてください。
// 解説：3画面を読み込むと、各コンポーネントをRouteのelementで使用できます。
import HomePage from '../pages/HomePage'
import EmployeeListPage from '../pages/EmployeeListPage'
import GuidePage from '../pages/GuidePage'

export default function AppRoutes() {
  return (
    <Routes>
      {/* b. ホーム画面のルート設定
          Routes の中に、この演習の入口のパス（空文字列）と HomePage を対応付けるルートを定義してください。
          解説：空の相対パスは外側で指定した演習の入口に一致します。 */}
      <Route path="" element={<HomePage />} />
      {/* c. 社員一覧・ご利用案内のルート設定
          Routes の中に、次の2つのパスと画面コンポーネントを対応付けるルートを定義してください。
          | path | 表示するコンポーネント |
          | --- | --- |
          | employees | EmployeeListPage |
          | guide | GuidePage |
          ※演習の入口となるURLのパス /exercise-3-2 はあらかじめ設定されています。
          未設定のパスを開いたときのメッセージを表示するためのルートも用意されています。
          これらは変更する必要はありません。
          解説：入口に続く相対パスで画面を選び、指定したReact要素を表示します。 */}
      <Route path="employees" element={<EmployeeListPage />} />
      <Route path="guide" element={<GuidePage />} />
      <Route path="*" element={
        <main className="container mt-4"><p>対象の画面はまだ設定されていません。</p></main>
      } />
    </Routes>
  )
}
