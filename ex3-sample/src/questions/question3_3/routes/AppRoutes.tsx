// 演習 3.3. 共通レイアウトを作成する
// 演習内のURLと画面を対応付けるルート設定

import { Route, Routes } from 'react-router'
import HomePage from '../pages/HomePage'
import EmployeeListPage from '../pages/EmployeeListPage'
import GuidePage from '../pages/GuidePage'
// b. 共通レイアウトの読み込み（AppRoutes.tsx）
// layouts フォルダーにある MainLayout をインポートしてください。
// 解説：共通レイアウトを読み込み、親ルートのelementとして使います。
import MainLayout from '../layouts/MainLayout'

export default function AppRoutes() {
  return (
    <Routes>
      {/* c. 親ルートの設定（AppRoutes.tsx）
          MainLayout を表示する親ルートを定義してください。
          この親ルートにURLのパスを指定する必要はありません。
          解説：パスを持たない親ルートは、URLを変えずに子画面へ共通レイアウトを適用します。 */}
      <Route element={<MainLayout />}>
        {/* d. 子ルートの設定（AppRoutes.tsx）
            既存のホーム、社員一覧、ご利用案内のルートを、cで定義した親ルートの内側に移動してください。
            ホームのルートは index を使用するように変更し、社員一覧とご利用案内のパスはそのまま使用してください。
            未設定のパスを表示するためのルートも同じ親ルートの内側に移動します。
            解説：indexは親と同じURLに一致します。相対パスと未設定用の子ルートも同じOutletに表示されます。 */}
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
