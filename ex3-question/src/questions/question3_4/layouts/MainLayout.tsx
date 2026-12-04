// 演習 3.4. メニューから画面を切り替える
// ヘッダー、メニュー、フッターを共有するレイアウト

// a. LinkとNavLinkの読み込み（MainLayout.tsx）
// React Routerから `Link` と `NavLink` をインポートしてください。
import { Outlet } from 'react-router'

export default function MainLayout() {
  return (
    <>
      <header className="bg-dark text-white p-3">
        {/* b. ヘッダーからホームへのリンク（MainLayout.tsx）
            ヘッダーの「社員管理システム」を `Link` で表示し、移動先を `/exercise-3-4` にしてください。コメントで指定した文字色・下線のクラスを使用します。
            文字色と下線は `className="text-reset text-decoration-none"` で指定します。 */}
        社員管理システム
      </header>
      <nav className="nav nav-pills bg-light p-3 gap-2" aria-label="社員管理システムのメニュー">
        {/* c. メニューのリンク化（MainLayout.tsx）
            3つのメニュー項目を `NavLink` に変更してください。`className` に `nav-link` を指定し、それぞれ次の移動先を指定してください。

            - ホーム：`/exercise-3-4`
            - 社員一覧：`/exercise-3-4/employees`
            - ご利用案内：`/exercise-3-4/guide` */}
        {/* d. ホームの一致条件（MainLayout.tsx）
            ホームの `NavLink` に `end` を指定し、社員一覧やご利用案内の表示中にホームのメニューが強調されないようにしてください。 */}
        <span className="nav-link text-dark">ホーム</span>
        <span className="nav-link text-dark">社員一覧</span>
        <span className="nav-link text-dark">ご利用案内</span>
      </nav>

      <Outlet />

      <footer className="bg-light text-center p-3 mt-4">社員管理システム</footer>
    </>
  )
}
