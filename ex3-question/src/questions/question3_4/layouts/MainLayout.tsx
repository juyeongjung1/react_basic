// 演習 3.4. メニューから画面を切り替える
// ヘッダー、メニュー、フッターを共有するレイアウト

// a. LinkとNavLinkの読み込み
// React Routerから Link と NavLink をインポートしてください。
import { Outlet } from 'react-router'

export default function MainLayout() {
  return (
    <>
      <header
        /* b. ヘッダーからホームへのリンク
         * ヘッダーの「社員管理システム」を Link で表示し、移動先を /exercise-3-4 にしてください。
         * 既存のヘッダーと同じ文字色で下線なしにするため、クラス名 text-reset text-decoration-none を指定してください。
         */
        className="bg-dark text-white p-3"
      >
        社員管理システム
      </header>
      <nav
        /* c. メニューのリンク化
         * 3つのメニュー項目を NavLink に変更し、className に nav-link を指定してください。
         * 移動先は次のとおりです。
         * | メニュー | 移動先 |
         * | --- | --- |
         * | ホーム | /exercise-3-4 |
         * | 社員一覧 | /exercise-3-4/employees |
         * | ご利用案内 | /exercise-3-4/guide |
         */
        /* d. ホームの一致条件
         * 社員一覧やご利用案内の表示中にホームのメニューが強調されないよう、ホームの NavLink にパスの完全一致を指定してください。
         */
        className="nav nav-pills bg-light p-3 gap-2" aria-label="社員管理システムのメニュー"
      >
        <span className="nav-link text-dark">ホーム</span>
        <span className="nav-link text-dark">社員一覧</span>
        <span className="nav-link text-dark">ご利用案内</span>
      </nav>

      <Outlet />

      <footer className="bg-light text-center p-3 mt-4">社員管理システム</footer>
    </>
  )
}
