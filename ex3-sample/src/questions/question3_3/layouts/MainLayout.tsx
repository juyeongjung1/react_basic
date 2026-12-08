// 演習 3.3. 共通レイアウトを作成する
// ヘッダー、メニュー、フッターを共有するレイアウト

/* a. 画面の表示位置の指定（MainLayout.tsx）
   子ルートの画面を表示するための Outlet はReact Routerから読み込み済みです。
   メニューとフッターの間に Outlet をJSX要素として配置してください。
   解説: Outletは親レイアウトから子ルートの描画位置を指定するための部品です。
 */
import { Outlet } from 'react-router'

export default function MainLayout() {
  return (
    /* a. 画面の表示位置の指定（MainLayout.tsx）
       子ルートの画面を表示するための Outlet はReact Routerから読み込み済みです。
       メニューとフッターの間に Outlet をJSX要素として配置してください。
       解説: 一致した子ルートの画面をメニューとフッターの間に表示します。
     */
    <>
      <header className="bg-dark text-white p-3">
        社員管理システム
      </header>
      <nav className="nav nav-pills bg-light p-3 gap-2" aria-label="社員管理システムのメニュー">
        <span className="nav-link text-dark">ホーム</span>
        <span className="nav-link text-dark">社員一覧</span>
        <span className="nav-link text-dark">ご利用案内</span>
      </nav>

      <Outlet />

      <footer className="bg-light text-center p-3 mt-4">社員管理システム</footer>
    </>
  )
}
