// 演習 3.5. 社員番号をURLから取得する
// ヘッダー、メニュー、フッターを共有するレイアウト

import { Link, NavLink, Outlet } from 'react-router'

export default function MainLayout() {
  return (
    <>
      <header className="bg-dark text-white p-3">
        <Link className="text-reset text-decoration-none" to="/exercise-3-5">社員管理システム</Link>
      </header>
      <nav className="nav nav-pills bg-light p-3 gap-2" aria-label="社員管理システムのメニュー">
        <NavLink className="nav-link" to="/exercise-3-5" end>ホーム</NavLink>
        <NavLink className="nav-link" to="/exercise-3-5/employees">社員一覧</NavLink>
        <NavLink className="nav-link" to="/exercise-3-5/guide">ご利用案内</NavLink>
      </nav>

      <Outlet />

      <footer className="bg-light text-center p-3 mt-4">社員管理システム</footer>
    </>
  )
}
