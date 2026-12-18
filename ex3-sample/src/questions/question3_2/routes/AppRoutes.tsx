// 演習 3.2. URLに応じて画面を切り替える
// 演習内のURLと画面を対応付けるルート設定

/* a. ルーティング用コンポーネントのインポート（AppRoutes.tsx）
   URLに応じて画面を切り替えるため、この下に 'react-router' から
   Routes と Route を名前付きインポートしてください。
   解説: Routes は、URLに一致する Route を選び、その element を表示します。
 */
import { Route, Routes } from 'react-router'

/* b. ホーム画面のインポートの確認（AppRoutes.tsx）
   各ルートの element で使う画面を pages フォルダーから読み込んでいます。
   ホーム画面（HomePage）のインポートを確認してください。
   解説: HomePage は演習の入口で表示する画面です。
 */
import HomePage from '../pages/HomePage'
/* c. 社員一覧画面のインポートの確認（AppRoutes.tsx）
   社員一覧画面（EmployeeListPage）のインポートを確認してください。
   解説: EmployeeListPage は社員カードの一覧を表示する画面です。
 */
import EmployeeListPage from '../pages/EmployeeListPage'
/* d. ご利用案内画面のインポートの確認（AppRoutes.tsx）
   ご利用案内画面（GuidePage）のインポートを確認してください。
   解説: 3画面を読み込むと、各コンポーネントをRouteのelementで使用できます。
 */
import GuidePage from '../pages/GuidePage'

export default function AppRoutes() {
  /* e. ルート設定の有効化（AppRoutes.tsx）
     この下の return <main で始まる仮表示の1行を削除してください。
     続いて、// return ( から最後の // ) までを選択し、［Ctrl］＋［/］で行コメントを解除してください。
     path="*" の Route は案内文も含めて残してください。
     解説: どの画面にも一致しないURLでは、最後の Route が案内文を表示します。
   */
  return (
    <Routes>
      {/* f. ホーム画面のルート設定（AppRoutes.tsx）
          この下に、ホーム画面の Route を追加してください。
          path に空文字列 ''、element にホーム画面（HomePage）のReact要素を指定してください。
          解説: 空の相対パスは外側で指定した演習の入口に一致します。
        */}
      <Route path="" element={<HomePage />} />

      {/* g. 社員一覧・ご利用案内のルート設定（AppRoutes.tsx）
          この下に、社員一覧、ご利用案内の順で Route を1つずつ追加してください。
          各 Route の path にパスを、element に対応する画面コンポーネントのReact要素を指定してください。
          詳細は、演習ガイドの演習3.2（手順 g）の表を参照してください。
          既存の path="*" の Route と案内文はそのまま残してください。
          解説: 入口に続く相対パスで画面を選び、指定したReact要素を表示します。
        */}
      <Route path="employees" element={<EmployeeListPage />} />
      <Route path="guide" element={<GuidePage />} />

      <Route path="*" element={
        <main className="container mt-4"><p>対象の画面はまだ設定されていません。</p></main>
      } />
    </Routes>
  )
}
