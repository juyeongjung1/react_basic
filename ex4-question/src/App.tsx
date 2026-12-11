import { Navigate, Route, Routes, useMatch } from 'react-router'
import Q4_2 from './components/Q4_2'
import Q4_3 from './components/Q4_3'
import Q4_4 from './components/Q4_4'
import Q4_5 from './components/Q4_5'

const axiosPath = '/exercise-4-2'
const employeeListPath = '/exercise-4-3'
const effectSamplePath = '/exercise-4-4'
const errorSamplePath = '/exercise-4-5'

export default function App() {
  const active = Boolean(useMatch(axiosPath))
  const employeeListActive = Boolean(useMatch(employeeListPath))
  const effectSampleActive = Boolean(useMatch(effectSamplePath))
  const errorSampleActive = Boolean(useMatch(errorSamplePath))

  return (
    <>
      <nav className="container mt-3" aria-label="第4章の演習を選ぶ">
        <p className="fw-semibold mb-2">演習ガイド 第4章の穴埋め問題</p>
        <ul className="nav nav-pills gap-2 pb-3 border-bottom">
          <li className="nav-item">
            <button
              type="button"
              className={active ? 'nav-link active' : 'nav-link'}
              aria-pressed={active}
              onClick={() => window.location.assign(axiosPath)}
            >
              4.2 Axiosで社員一覧を取得する
            </button>
          </li>
          <li className="nav-item">
            <button
              type="button"
              className={employeeListActive ? 'nav-link active' : 'nav-link'}
              aria-pressed={employeeListActive}
              onClick={() => window.location.assign(employeeListPath)}
            >
              4.3 取得した社員情報を一覧表示する
            </button>
          </li>
          <li className="nav-item">
            <button
              type="button"
              className={effectSampleActive ? 'nav-link active' : 'nav-link'}
              aria-pressed={effectSampleActive}
              onClick={() => window.location.assign(effectSamplePath)}
            >
              4.4 社員一覧を自動的に表示する
            </button>
          </li>
          <li className="nav-item">
            <button
              type="button"
              className={errorSampleActive ? 'nav-link active' : 'nav-link'}
              aria-pressed={errorSampleActive}
              onClick={() => window.location.assign(errorSamplePath)}
            >
              4.5 通信エラーを表示し、再取得できるようにする
            </button>
          </li>
        </ul>
      </nav>
      <Routes>
        <Route path="/" element={<Navigate to={axiosPath} replace />} />
        <Route path={axiosPath} element={<Q4_2 />} />
        <Route path={employeeListPath} element={<Q4_3 />} />
        <Route path={effectSamplePath} element={<Q4_4 />} />
        <Route path={errorSamplePath} element={<Q4_5 />} />
      </Routes>
    </>
  )
}
