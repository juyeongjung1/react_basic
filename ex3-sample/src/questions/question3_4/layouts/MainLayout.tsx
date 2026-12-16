// 演習 3.4. メニューから画面を切り替える
// ヘッダー、メニュー、フッターを共有するレイアウト

/* a. LinkとNavLinkのインポート（MainLayout.tsx）
   既存の 'react-router' のインポート文に、
   ヘッダーからホームへ移動する Link と、
   現在の画面に対応するメニュー項目を強調する NavLink を
   名前付きインポートとして追加してください。
   Outlet はそのまま残してください。
   解説: Linkは移動先を指定し、
         NavLinkは現在のURLと一致するかどうかも判定します。
 */
import { Link, NavLink, Outlet } from 'react-router'

export default function MainLayout() {
  return (
    <>
      {/* b. ヘッダーからホームへのリンク
          ヘッダーの表示文字列 '社員管理システム' を Link 要素で囲ってください。
          Link の to に '/exercise-3-4'、
          className に 'text-reset text-decoration-none' を指定してください。
          解説: Linkを使うと、
                ヘッダーからページを再読み込みせずにホームに移動できます。
      */}
      <header className="bg-dark text-white p-3">
        <Link className="text-reset text-decoration-none" to="/exercise-3-4">社員管理システム</Link>
      </header>
      {/* c. メニューのリンク化
          3つのメニュー項目を NavLink に変更し、
          各 NavLink の className に 'nav-link' を指定してください。
          各リンクに表示文字列と移動先（to）を設定してください。
          詳細は、演習ガイドの演習3.4（手順 c）の表を参照してください。
          解説: NavLinkには一致する項目だけにactiveが付き、
                Bootstrapのメニューが強調されます。
      */}
      <nav className="nav nav-pills bg-light p-3 gap-2" aria-label="社員管理システムのメニュー">
        {/* d. ホームの一致条件
            表示文字列が 'ホーム' の NavLink に end 属性を指定してください。
            社員一覧・ご利用案内の画面でホームが強調されないようにします。
            解説: ホームにendを指定すると、
                  そのパスで始まる社員一覧やご利用案内では
                  ホームが強調されません。
        */}
        <NavLink className="nav-link" to="/exercise-3-4" end>ホーム</NavLink>
        <NavLink className="nav-link" to="/exercise-3-4/employees">社員一覧</NavLink>
        <NavLink className="nav-link" to="/exercise-3-4/guide">ご利用案内</NavLink>
      </nav>

      <Outlet />

      <footer className="bg-light text-center p-3 mt-4">社員管理システム</footer>
    </>
  )
}
