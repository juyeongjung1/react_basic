// 演習 3.6. 登録ボタンから社員一覧へ移動する
// 演習内のURLと画面を対応付けるルート設定

import { Route, Routes } from 'react-router'
import HomePage from '../pages/HomePage'
import EmployeeListPage from '../pages/EmployeeListPage'
import GuidePage from '../pages/GuidePage'
import MainLayout from '../layouts/MainLayout'
import EmployeeDetailPage from '../pages/EmployeeDetailPage'
/* a. 社員登録画面のルートの確認（AppRoutes.tsx）
   登録画面を開けるよう、共通レイアウトの子ルートを設定してあります。
   path が 'employees/new' で、element に社員登録画面（EmployeeRegisterPage）のReact要素が指定されていることを確認してください。
 */
import EmployeeRegisterPage from '../pages/EmployeeRegisterPage'

export default function AppRoutes() {
  return (
    <Routes>
      <Route
        /* a. 社員登録画面のルートの確認（AppRoutes.tsx）
           登録画面を開けるよう、共通レイアウトの子ルートを設定してあります。
           path が 'employees/new' で、element に社員登録画面（EmployeeRegisterPage）のReact要素が指定されていることを確認してください。
         */
        element={<MainLayout />}
      >
        <Route index element={<HomePage />} />
        <Route path="employees" element={<EmployeeListPage />} />
        <Route path="guide" element={<GuidePage />} />
        <Route path="employees/new" element={<EmployeeRegisterPage />} />
        <Route path="employees/:id" element={<EmployeeDetailPage />} />
        <Route path="*" element={
          <main className="container mt-4"><p>対象の画面はまだ設定されていません。</p></main>
        } />
      </Route>
    </Routes>
  )
}
