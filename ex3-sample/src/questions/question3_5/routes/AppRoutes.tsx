// 演習 3.5. 社員番号をURLから取得する
// 演習内のURLと画面を対応付けるルート設定

import { Route, Routes } from 'react-router'
import HomePage from '../pages/HomePage'
import EmployeeListPage from '../pages/EmployeeListPage'
import GuidePage from '../pages/GuidePage'
import MainLayout from '../layouts/MainLayout'
/* a. 詳細画面のルート設定（AppRoutes.tsx）
   社員詳細画面（EmployeeDetailPage）は読み込み済みです。
   共通レイアウトの子ルートの path に 'employees/:id'、element に社員詳細画面（EmployeeDetailPage）のReact要素を指定してください。
   解説: ルートに対応する画面をelementに指定するために読み込みます。
 */
import EmployeeDetailPage from '../pages/EmployeeDetailPage'

export default function AppRoutes() {
  return (
    <Routes>
      <Route
        /* a. 詳細画面のルート設定（AppRoutes.tsx）
           社員詳細画面（EmployeeDetailPage）は読み込み済みです。
           共通レイアウトの子ルートの path に 'employees/:id'、element に社員詳細画面（EmployeeDetailPage）のReact要素を指定してください。
           解説: :idは社員番号で変わるURLの一部分を表します。
         */
        element={<MainLayout />}
      >
        <Route index element={<HomePage />} />
        <Route path="employees" element={<EmployeeListPage />} />
        <Route path="guide" element={<GuidePage />} />
        <Route path="employees/:id" element={<EmployeeDetailPage />} />
        <Route path="*" element={
          <main className="container mt-4"><p>対象の画面はまだ設定されていません。</p></main>
        } />
      </Route>
    </Routes>
  )
}
