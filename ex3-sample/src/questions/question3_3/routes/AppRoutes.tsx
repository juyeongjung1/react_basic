// 演習 3.3. 共通レイアウトを作成する
// 演習内のURLと画面を対応付けるルート設定

import { Route, Routes } from 'react-router'
import HomePage from '../pages/HomePage'
import EmployeeListPage from '../pages/EmployeeListPage'
import GuidePage from '../pages/GuidePage'
/* c. 共通レイアウトの読み込みの確認（AppRoutes.tsx）
   親ルートの element に使う共通レイアウト（MainLayout）が、
   layouts フォルダーから読み込まれていることを確認してください。
   解説: 共通レイアウトを読み込み、親ルートのelementとして使います。
 */
import MainLayout from '../layouts/MainLayout'

export default function AppRoutes() {
  return (
    <Routes>
      {/* d. 親ルートの設定（AppRoutes.tsx）
          Route の element に
          共通レイアウト（MainLayout）のReact要素を指定してください。
          親ルートには path を指定しません。
          解説: パスを持たない親ルートは、
                URLを変えずに子画面へ共通レイアウトを適用します。
      */}
      <Route element={<MainLayout />}>
        {/* e. 子ルートの設定（AppRoutes.tsx）
            既存のホーム、社員一覧、ご利用案内のルートを、
            手順 d で定義した親ルートの内側に移動してください。
            ホーム画面（HomePage）の path は
            空文字列（path=""）のままにしてください。
            社員一覧画面（EmployeeListPage）の path は 'employees'、
            ご利用案内画面（GuidePage）の path は 'guide' のままとします。
            未設定のパスを表示する path が '*' のルートも
            同じ親ルートの内側に移動してください。
            解説: 空のパスは親ルートと同じURLに対応します。
                  相対パスと未設定用の子ルートも同じOutletに表示されます。
        */}
        <Route path="" element={<HomePage />} />
        <Route path="employees" element={<EmployeeListPage />} />
        <Route path="guide" element={<GuidePage />} />
        <Route path="*" element={
          <main className="container mt-4"><p>対象の画面はまだ設定されていません。</p></main>
        } />
      </Route>
    </Routes>
  )
}
