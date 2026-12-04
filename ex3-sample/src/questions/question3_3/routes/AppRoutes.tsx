// 演習 3.3. 共通レイアウトを作成する
// 演習内のURLと画面を対応付けるルート設定

import { Route, Routes } from 'react-router'
import HomePage from '../pages/HomePage'
import EmployeeListPage from '../pages/EmployeeListPage'
import GuidePage from '../pages/GuidePage'
// c. 共通レイアウトの読み込み（AppRoutes.tsx）
// `MainLayout` をインポートしてください。
// 解説：ルートから共通レイアウトを参照するために読み込む。
import MainLayout from '../layouts/MainLayout'

export default function AppRoutes() {
  return (
    <Routes>
      {/* d. 親ルートと子ルートの設定（AppRoutes.tsx）
          既存の3つの画面のルートが、`MainLayout` を `element` に指定した親ルートの子ルートになるように記述してください。ホームのルートは `index` に変更し、社員一覧・ご利用案内のパスはそのまま使用します。未設定のパスを表示するルートも同じ親ルートの子にしてください。
          解説：パスを持たない親ルートで共通レイアウトを適用する。indexは親と同じURLで表示する子ルートを表す。 */}
      <Route element={<MainLayout />}>
        <Route index element={<HomePage />} />
        <Route path="employees" element={<EmployeeListPage />} />
        <Route path="guide" element={<GuidePage />} />
        <Route path="*" element={
          <main className="container mt-4"><p>対象の画面はまだ設定されていません。</p></main>
        } />
      </Route>
    </Routes>
  )
}
