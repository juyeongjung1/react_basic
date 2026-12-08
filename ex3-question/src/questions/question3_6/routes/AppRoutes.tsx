// 演習 3.6. 登録ボタンから社員一覧へ移動する
// 演習内のURLと画面を対応付けるルート設定

import { Route, Routes } from 'react-router'
import HomePage from '../pages/HomePage'
import EmployeeListPage from '../pages/EmployeeListPage'
import GuidePage from '../pages/GuidePage'
import MainLayout from '../layouts/MainLayout'
import EmployeeDetailPage from '../pages/EmployeeDetailPage'
/* a. 社員登録画面のルート設定（AppRoutes.tsx）
   EmployeeRegisterPage をインポートし、共通レイアウトの子ルートの path に 'employees/new'、element に社員登録画面（EmployeeRegisterPage）のReact要素を指定してください。
 */

export default function AppRoutes() {
  return (
    <Routes>
      <Route
        /* a. 社員登録画面のルート設定（AppRoutes.tsx）
           EmployeeRegisterPage をインポートし、共通レイアウトの子ルートの path に 'employees/new'、element に社員登録画面（EmployeeRegisterPage）のReact要素を指定してください。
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
