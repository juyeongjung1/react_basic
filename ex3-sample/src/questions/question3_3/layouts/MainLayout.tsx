// 演習 3.3. 共通レイアウトを作成する
// ヘッダー、メニュー、フッターを共有するレイアウト

// b. 画面の表示位置の指定（MainLayout.tsx）
// React Routerから `Outlet` をインポートし、メニューとフッターの間のコメントで示された位置に配置してください。
// 解説：Outletの位置に、一致した子ルートの画面が表示される。
import { Outlet } from 'react-router'

// a. 共通レイアウトの確認（MainLayout.tsx）
// ヘッダー、メニュー、フッターが用意されていることを確認してください。メニューの項目はこの演習ではまだリンクではありません。
// 解説：ヘッダー、メニュー、フッターをレイアウトで共有する。
export default function MainLayout() {
  return (
    <>
      <header className="bg-dark text-white p-3">
        社員管理システム
      </header>
      <nav className="nav nav-pills bg-light p-3 gap-2" aria-label="社員管理システムのメニュー">
        <span className="nav-link text-dark">ホーム</span>
        <span className="nav-link text-dark">社員一覧</span>
        <span className="nav-link text-dark">ご利用案内</span>
      </nav>

      {/* b. 画面の表示位置の指定（MainLayout.tsx）
          React Routerから `Outlet` をインポートし、メニューとフッターの間のコメントで示された位置に配置してください。
          解説：Outletの位置に、一致した子ルートの画面が表示される。 */}
      <Outlet />

      <footer className="bg-light text-center p-3 mt-4">社員管理システム</footer>
    </>
  )
}
