// 演習 3.4. メニューから画面を切り替える
// ヘッダー、メニュー、フッターを共有するレイアウト

/* a. LinkとNavLinkのインポート（MainLayout.tsx）
   既存の 'react-router' のインポート文に、ヘッダーからホームへ移動する Link と、
   現在の画面に対応するメニュー項目を強調する NavLink を名前付きインポートとして追加してください。
   Outlet はそのまま残してください。
 */
import { Outlet } from 'react-router'

export default function MainLayout() {
  return (
    <>
      {/* b. ヘッダーからホームへのリンク（MainLayout.tsx）
          ヘッダーの表示文字列 '社員管理システム' を Link 要素で囲ってください。
          Link の to に '/exercise-3-4'、className に 'text-reset text-decoration-none' を指定してください。
      */}
      <header className="bg-dark text-white p-3">
        社員管理システム
      </header>
      {/* c. メニューのリンク化（MainLayout.tsx）
          3つのメニュー項目を NavLink に変更し、各 NavLink の className に 'nav-link' を指定してください。
          各リンクに表示文字列と移動先（to）を設定してください。
          詳細は、演習ガイドの演習3.4（手順 c）の表を参照してください。
      */}
      <nav className="nav nav-pills bg-light p-3 gap-2" aria-label="社員管理システムのメニュー">
        {/* d. ホームの一致条件（MainLayout.tsx）
            表示文字列が 'ホーム' の NavLink に end 属性を指定してください。
            社員一覧・ご利用案内の画面でホームが強調されないようにします。
        */}
        <span className="nav-link">ホーム</span>
        <span className="nav-link">社員一覧</span>
        <span className="nav-link">ご利用案内</span>
      </nav>

      <Outlet />

      <footer className="bg-light text-center p-3 mt-4">社員管理システム</footer>
    </>
  )
}
