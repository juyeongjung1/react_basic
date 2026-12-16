// 演習 3.3. 共通レイアウトを作成する
// ヘッダー、メニュー、フッターを共有するレイアウト

/* a. Outletのインポート（MainLayout.tsx）
   ファイルの先頭で、'react-router' から
   Outlet を名前付きインポートしてください。
 */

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

      {/* b. Outletの配置（MainLayout.tsx）
          メニューの終了タグ（</nav>）の後に、
          Outlet をJSX要素として配置してください。
          子ルートの画面が、メニューとフッターの間に表示されます。
        */}

      <footer className="bg-light text-center p-3 mt-4">社員管理システム</footer>
    </>
  )
}
