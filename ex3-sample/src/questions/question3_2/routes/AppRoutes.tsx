// 演習 3.2. URLに応じて画面を切り替える
// 演習内のURLと画面を対応付けるルート設定

import { Route, Routes } from 'react-router'
// a. 画面コンポーネントの確認（AppRoutes.tsx）
// `pages` フォルダーに `HomePage.tsx`、`EmployeeListPage.tsx`、`GuidePage.tsx` があることを確認してください。`HomePage` はインポート済みです。
// 解説：各ファイルは、選択されたときに表示する画面を定義している。
import HomePage from '../pages/HomePage'
// b. 画面コンポーネントの読み込み（AppRoutes.tsx）
// `EmployeeListPage` と `GuidePage` をインポートしてください。
// 解説：Routeに渡す画面を、それぞれのファイルから読み込む。
import EmployeeListPage from '../pages/EmployeeListPage'
import GuidePage from '../pages/GuidePage'

export default function AppRoutes() {
  return (
    <Routes>
      <Route path="" element={<HomePage />} />
      {/* c. ルートの追加（AppRoutes.tsx）
          `Routes` の中に、次の2つのルートを追加してください。`path` と `element` を指定し、対応する画面のReact要素を表示するようにしてください。

          - `employees`：`EmployeeListPage`
          - `guide`：`GuidePage`
          解説：相対パスを指定すると、外側の演習パスに続く部分で画面が選ばれる。elementには表示するReact要素を渡す。 */}
      {/* c. 社員一覧のルートをここに追加してください。 */}
      <Route path="employees" element={<EmployeeListPage />} />
      {/* c. ご利用案内のルートをここに追加してください。 */}
      <Route path="guide" element={<GuidePage />} />
      <Route path="*" element={
        <main className="container mt-4"><p>対象の画面はまだ設定されていません。</p></main>
      } />
    </Routes>
  )
}
