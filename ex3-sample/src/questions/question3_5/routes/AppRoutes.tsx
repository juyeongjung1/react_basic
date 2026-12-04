// 演習 3.5. 社員番号をURLから取得する
// 演習内のURLと画面を対応付けるルート設定

import { Route, Routes } from 'react-router'
import HomePage from '../pages/HomePage'
import EmployeeListPage from '../pages/EmployeeListPage'
import GuidePage from '../pages/GuidePage'
import MainLayout from '../layouts/MainLayout'
// a. 詳細画面のルート設定（AppRoutes.tsx）
// `EmployeeDetailPage` をインポートし、共通レイアウトの子ルートとして詳細画面のルートを追加してください。`path` は `employees/:id`、`element` には `EmployeeDetailPage` のReact要素を指定します。
// 解説：:idはURLの可変部分を表し、同じルートで異なる社員番号を受け取れる。
import EmployeeDetailPage from '../pages/EmployeeDetailPage'

export default function AppRoutes() {
  return (
    <Routes>
      <Route element={<MainLayout />}>
        <Route index element={<HomePage />} />
        <Route path="employees" element={<EmployeeListPage />} />
        <Route path="guide" element={<GuidePage />} />
        {/* a. 詳細画面のルート設定（AppRoutes.tsx）
            `EmployeeDetailPage` をインポートし、共通レイアウトの子ルートとして詳細画面のルートを追加してください。`path` は `employees/:id`、`element` には `EmployeeDetailPage` のReact要素を指定します。
            解説：:idはURLの可変部分を表し、同じルートで異なる社員番号を受け取れる。 */}
        <Route path="employees/:id" element={<EmployeeDetailPage />} />
        <Route path="*" element={
          <main className="container mt-4"><p>対象の画面はまだ設定されていません。</p></main>
        } />
      </Route>
    </Routes>
  )
}
