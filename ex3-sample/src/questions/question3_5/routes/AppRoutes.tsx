// 演習 3.5. 社員番号をURLから取得する
// 演習内のURLと画面を対応付けるルート設定

import { Route, Routes } from 'react-router'
import HomePage from '../pages/HomePage'
import EmployeeListPage from '../pages/EmployeeListPage'
import GuidePage from '../pages/GuidePage'
import MainLayout from '../layouts/MainLayout'
/* a. 社員詳細画面のインポートの確認（AppRoutes.tsx）
   社員詳細画面（EmployeeDetailPage）が
   '../pages/EmployeeDetailPage' から読み込まれていることを確認してください。
   解説: ルートに対応する画面をelementに指定するために読み込みます。
 */
import EmployeeDetailPage from '../pages/EmployeeDetailPage'

export default function AppRoutes() {
  return (
    <Routes>
      <Route element={<MainLayout />}>
        <Route index element={<HomePage />} />
        <Route path="employees" element={<EmployeeListPage />} />
        <Route path="guide" element={<GuidePage />} />
        {/* b. 詳細画面のルート設定（AppRoutes.tsx）
            共通レイアウト内で path が '*' のルートの直前に、
            社員詳細画面の子ルートを追加してください。
            追加する子ルートの path に 'employees/:id'、
            element に社員詳細画面（EmployeeDetailPage）の
            React要素を指定してください。
            解説: :idは社員番号で変わるURLの一部分を表します。
        */}
        <Route path="employees/:id" element={<EmployeeDetailPage />} />
        <Route path="*" element={
          <main className="container mt-4"><p>対象の画面はまだ設定されていません。</p></main>
        } />
      </Route>
    </Routes>
  )
}
