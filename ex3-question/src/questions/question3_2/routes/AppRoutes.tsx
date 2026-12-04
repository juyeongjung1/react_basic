// 演習 3.2. URLに応じて画面を切り替える
// 演習内のURLと画面を対応付けるルート設定

import { Route, Routes } from 'react-router'
// a. 画面コンポーネントの確認（AppRoutes.tsx）
// `pages` フォルダーに `HomePage.tsx`、`EmployeeListPage.tsx`、`GuidePage.tsx` があることを確認してください。`HomePage` はインポート済みです。
import HomePage from '../pages/HomePage'
// b. 画面コンポーネントの読み込み（AppRoutes.tsx）
// `EmployeeListPage` と `GuidePage` をインポートしてください。

export default function AppRoutes() {
  return (
    <Routes>
      <Route path="" element={<HomePage />} />
      {/* c. ルートの追加（AppRoutes.tsx）
          `Routes` の中に、次の2つのルートを追加してください。`path` と `element` を指定し、対応する画面のReact要素を表示するようにしてください。

          - `employees`：`EmployeeListPage`
          - `guide`：`GuidePage` */}
      {/* c. 社員一覧のルートをここに追加してください。 */}
      {/* c. ご利用案内のルートをここに追加してください。 */}
      <Route path="*" element={
        <main className="container mt-4"><p>対象の画面はまだ設定されていません。</p></main>
      } />
    </Routes>
  )
}
