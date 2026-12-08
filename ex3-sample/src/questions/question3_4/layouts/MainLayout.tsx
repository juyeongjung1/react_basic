// 演習 3.4. メニューから画面を切り替える
// ヘッダー、メニュー、フッターを共有するレイアウト

/* a. LinkとNavLinkの読み込みの確認
   React Routerから、画面を移動する Link と、現在の画面に対応する項目を強調できる NavLink を読み込んでいます。
   ヘッダーとメニューで使う2つのコンポーネントを確認してください。
   解説: Linkは移動先を指定し、NavLinkは現在のURLと一致するかどうかも判定します。
 */
import { Link, NavLink, Outlet } from 'react-router'

export default function MainLayout() {
  return (
    <>
      <header
        /* b. ヘッダーからホームへのリンク
           ヘッダーの表示文字列を Link で表示してください。
           to に '/exercise-3-4'、className に 'text-reset text-decoration-none' を指定し、リンクの表示文字列は '社員管理システム' としてください。
           解説: Linkを使うと、ヘッダーからページを再読み込みせずにホームに移動できます。
         */
        className="bg-dark text-white p-3"
      >
        <Link className="text-reset text-decoration-none" to="/exercise-3-4">社員管理システム</Link>
      </header>
      <nav
        /* c. メニューのリンク化
           3つのメニュー項目を NavLink に変更し、各 NavLink の className に 'nav-link' を指定してください。
           表示文字列と to の値は次のとおりです。
           表示文字列 / 意味 / to の値
           'ホーム' / ホーム画面へ移動 / '/exercise-3-4'
           '社員一覧' / 社員一覧画面へ移動 / '/exercise-3-4/employees'
           'ご利用案内' / ご利用案内画面へ移動 / '/exercise-3-4/guide'
           解説: NavLinkには一致する項目だけにactiveが付き、Bootstrapのメニューが強調されます。
         */
        /* d. ホームの一致条件
           表示文字列が 'ホーム' の NavLink に end 属性を指定してください。
           社員一覧・ご利用案内の画面でホームが強調されないようにします。
           解説: ホームにendを指定すると、そのパスで始まる社員一覧やご利用案内ではホームが強調されません。
         */
        className="nav nav-pills bg-light p-3 gap-2" aria-label="社員管理システムのメニュー"
      >
        <NavLink className="nav-link" to="/exercise-3-4" end>ホーム</NavLink>
        <NavLink className="nav-link" to="/exercise-3-4/employees">社員一覧</NavLink>
        <NavLink className="nav-link" to="/exercise-3-4/guide">ご利用案内</NavLink>
      </nav>

      <Outlet />

      <footer className="bg-light text-center p-3 mt-4">社員管理システム</footer>
    </>
  )
}
