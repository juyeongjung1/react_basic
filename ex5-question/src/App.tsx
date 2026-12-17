import { NavLink, Route, Routes } from 'react-router'
import List5_2 from './questions/question5_2/pages/EmployeeListPage'
import List5_3 from './questions/question5_3/pages/EmployeeListPage'
import List5_4 from './questions/question5_4/pages/EmployeeListPage'
import Detail5_4 from './questions/question5_4/pages/EmployeeDetailPage'

export default function App() {
  return (
    <>
      <nav className="container mt-3" aria-label="第5章の演習を選ぶ">
        <p className="fw-semibold mb-2">演習ガイド 第5章の穴埋め問題</p>
        <div className="nav nav-pills gap-2 pb-3 border-bottom">
          <NavLink to="/exercise-5-2/employees" className="nav-link">
            5.2 社員を全件検索する
          </NavLink>
          <NavLink to="/exercise-5-3/employees" className="nav-link">
            5.3 氏名の一部で社員を検索する
          </NavLink>
          <NavLink to="/exercise-5-4/employees" className="nav-link">
            5.4 選択した社員の詳細を表示する
          </NavLink>
        </div>
      </nav>
      <Routes>
        <Route path="/" element={<p className="container mt-4">演習を選択してください。</p>} />
        <Route path="/exercise-5-2/employees" element={<List5_2 />} />
        <Route path="/exercise-5-3/employees" element={<List5_3 />} />
        <Route path="/exercise-5-4/employees" element={<List5_4 />} />
        <Route path="/exercise-5-4/employees/:id" element={<Detail5_4 />} />
      </Routes>
    </>
  )
}
