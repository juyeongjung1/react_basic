import { Navigate, NavLink, Route, Routes } from 'react-router'
import EmployeeListPage from './questions/question3_1/pages/EmployeeListPage'
import Question3_2 from './questions/question3_2/routes/AppRoutes'
import Question3_3 from './questions/question3_3/routes/AppRoutes'
import Question3_4 from './questions/question3_4/routes/AppRoutes'
import Question3_5 from './questions/question3_5/routes/AppRoutes'
import Question3_6 from './questions/question3_6/routes/AppRoutes'

const lessons = [
  { label: '3.1 社員カードをコンポーネントに分割する', path: '/exercise-3-1' },
  { label: '3.2 URLに応じて画面を切り替える', path: '/exercise-3-2' },
  { label: '3.3 共通レイアウトを作成する', path: '/exercise-3-3' },
  { label: '3.4 メニューから画面を切り替える', path: '/exercise-3-4' },
  { label: '3.5 社員番号をURLから取得する', path: '/exercise-3-5' },
  { label: '3.6 登録ボタンから社員一覧へ移動する', path: '/exercise-3-6' },
]

export default function App() {
  return (
    <>
      <nav className="container mt-3" aria-label="第3章の演習を選ぶ">
        <p className="fw-semibold mb-2">演習ガイド 第3章の穴埋め問題</p>
        <ul className="nav nav-pills gap-2 pb-3 border-bottom">
          {lessons.map((lesson) => (
            <li className="nav-item" key={lesson.path}>
              <NavLink className="nav-link" to={lesson.path}>{lesson.label}</NavLink>
            </li>
          ))}
        </ul>
      </nav>
      <Routes>
        <Route path="/" element={<Navigate to="/exercise-3-1" replace />} />
        <Route path="/exercise-3-1" element={<EmployeeListPage />} />
        <Route path="/exercise-3-2/*" element={<Question3_2 />} />
        <Route path="/exercise-3-3/*" element={<Question3_3 />} />
        <Route path="/exercise-3-4/*" element={<Question3_4 />} />
        <Route path="/exercise-3-5/*" element={<Question3_5 />} />
        <Route path="/exercise-3-6/*" element={<Question3_6 />} />
      </Routes>
    </>
  )
}
