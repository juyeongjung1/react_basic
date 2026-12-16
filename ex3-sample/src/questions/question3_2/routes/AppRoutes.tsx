// 演習 3.2. URLに応じて画面を切り替える
// 演習内のURLと画面を対応付けるルート設定

import { Route, Routes } from 'react-router'
/* a. ホーム画面のインポートの確認（AppRoutes.tsx）
   各ルートの element で使う画面を pages フォルダーから読み込んでいます。
   ホーム画面（HomePage）のインポートを確認してください。
   解説: HomePage は演習の入口で表示する画面です。
 */
import HomePage from '../pages/HomePage'
/* b. 社員一覧画面のインポートの確認（AppRoutes.tsx）
   社員一覧画面（EmployeeListPage）のインポートを確認してください。
   解説: EmployeeListPage は社員カードの一覧を表示する画面です。
 */
import EmployeeListPage from '../pages/EmployeeListPage'
/* c. ご利用案内画面のインポートの確認（AppRoutes.tsx）
   ご利用案内画面（GuidePage）のインポートを確認してください。
   解説: 3画面を読み込むと、各コンポーネントをRouteのelementで使用できます。
 */
import GuidePage from '../pages/GuidePage'

export default function AppRoutes() {
  return (
    <Routes>
      {/* d. ホーム画面のルート設定（AppRoutes.tsx）
          <Routes> 内のコメント d の直後に、ホーム画面の Route を追加してください。
          path に空文字列 ''、element にホーム画面（HomePage）のReact要素を指定してください。
          解説: 空の相対パスは外側で指定した演習の入口に一致します。
        */}
      <Route path="" element={<HomePage />} />

      {/* e. 社員一覧・ご利用案内のルート設定（AppRoutes.tsx）
          コメント e の直後、ホーム画面の Route と既存の path="*" の Route の間に、
          社員一覧、ご利用案内の順で Route を1つずつ追加してください。
          各 Route の path にパスを、element に対応する画面コンポーネントのReact要素を指定してください。
          詳細は、演習ガイドの演習3.2（手順 e）の表を参照してください。
          演習の入口 /exercise-3-2 は設定済みです。
          解説: 入口に続く相対パスで画面を選び、指定したReact要素を表示します。
        */}
      <Route path="employees" element={<EmployeeListPage />} />
      <Route path="guide" element={<GuidePage />} />

      {/* 以下の path="*" の Route は、未設定のURLに案内を表示します。
          中のメッセージも含めてそのまま残してください。
       */}
      <Route path="*" element={
        <main className="container mt-4"><p>対象の画面はまだ設定されていません。</p></main>
      } />
    </Routes>
  )
}
