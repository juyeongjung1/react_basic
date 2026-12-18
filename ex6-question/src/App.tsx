import { NavLink, Route, Routes } from 'react-router'
import List6_1 from './questions/question6_1/pages/EmployeeListPage'
import Register6_1 from './questions/question6_1/pages/EmployeeRegisterPage'
import Detail6_1 from './questions/question6_1/pages/EmployeeDetailPage'
import List6_2 from './questions/question6_2/pages/EmployeeListPage'
import Register6_2 from './questions/question6_2/pages/EmployeeRegisterPage'
import Detail6_2 from './questions/question6_2/pages/EmployeeDetailPage'
import Edit6_2 from './questions/question6_2/pages/EmployeeEditPage'
import List6_3 from './questions/question6_3/pages/EmployeeListPage'
import Register6_3 from './questions/question6_3/pages/EmployeeRegisterPage'
import Detail6_3 from './questions/question6_3/pages/EmployeeDetailPage'
import Edit6_3 from './questions/question6_3/pages/EmployeeEditPage'

export default function App() {
  return (
    <>
      <nav className="container mt-3" aria-label="第6章の演習を選ぶ">
        <p className="fw-semibold mb-2">演習ガイド 第6章の穴埋め問題</p>
        <div className="nav nav-pills gap-2 pb-3 border-bottom">
          <NavLink to="/exercise-6-1/employees" className="nav-link">
            6.1 社員を登録する
          </NavLink>
          <NavLink to="/exercise-6-2/employees" className="nav-link">
            6.2 社員情報を更新する
          </NavLink>
          <NavLink to="/exercise-6-3/employees" className="nav-link">
            6.3 登録した社員を削除する
          </NavLink>
        </div>
      </nav>
      <Routes>
        <Route path="/" element={<p className="container mt-4">演習を選択してください。</p>} />
        <Route path="/exercise-6-1/employees" element={<List6_1 />} />
        <Route path="/exercise-6-1/employees/new" element={<Register6_1 />} />
        <Route path="/exercise-6-1/employees/:id" element={<Detail6_1 />} />
        <Route path="/exercise-6-2/employees" element={<List6_2 />} />
        <Route path="/exercise-6-2/employees/new" element={<Register6_2 />} />
        <Route path="/exercise-6-2/employees/:id" element={<Detail6_2 />} />
        <Route path="/exercise-6-2/employees/:id/edit" element={<Edit6_2 />} />
        <Route path="/exercise-6-3/employees" element={<List6_3 />} />
        <Route path="/exercise-6-3/employees/new" element={<Register6_3 />} />
        <Route path="/exercise-6-3/employees/:id" element={<Detail6_3 />} />
        <Route path="/exercise-6-3/employees/:id/edit" element={<Edit6_3 />} />
      </Routes>
    </>
  )
}
