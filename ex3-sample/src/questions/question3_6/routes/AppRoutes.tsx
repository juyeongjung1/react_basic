// 演習 3.6. 登録ボタンから社員一覧へ移動する
// 演習内のURLと画面を対応付けるルート設定

import { Route, Routes } from 'react-router'
import HomePage from '../pages/HomePage'
import EmployeeListPage from '../pages/EmployeeListPage'
import GuidePage from '../pages/GuidePage'
import MainLayout from '../layouts/MainLayout'
import EmployeeDetailPage from '../pages/EmployeeDetailPage'
import EmployeeRegisterPage from '../pages/EmployeeRegisterPage'

export default function AppRoutes() {
  return (
    <Routes>
      <Route element={<MainLayout />}>
        <Route path="" element={<HomePage />} />
        <Route path="employees" element={<EmployeeListPage />} />
        <Route path="guide" element={<GuidePage />} />
        {/* a. 社員登録画面のパスの確認（AppRoutes.tsx）
            共通レイアウトの子ルートで、社員登録画面の path が 'employees/new' であることを確認してください。
            解説: newの静的なルートが社員番号用の動的ルートより優先して一致します。
        */}
        {/* b. 社員登録画面のコンポーネントの確認（AppRoutes.tsx）
            element に社員登録画面（EmployeeRegisterPage）のReact要素が指定されていることを確認してください。
            解説: URLが一致したとき、共通レイアウト内に登録画面が表示されます。
        */}
        <Route path="employees/new" element={<EmployeeRegisterPage />} />
        <Route path="employees/:id" element={<EmployeeDetailPage />} />
        <Route path="*" element={
          <main className="container mt-4"><p>対象の画面はまだ設定されていません。</p></main>
        } />
      </Route>
    </Routes>
  )
}
