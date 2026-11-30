import { Navigate, NavLink, Route, Routes } from 'react-router'
import Sample5_2 from './components/Sample5_2'
import Sample5_3 from './components/Sample5_3'
import Sample5_4 from './components/Sample5_4'

const samplePath = '/sample-5-2'
const samplePath53 = '/sample-5-3'
const samplePath54 = '/sample-5-4'

export default function App() {
  return (
    <>
      <nav className="container mt-3" aria-label="第5章の節を選ぶ">
        <p className="fw-semibold mb-2">第5章の完成サンプル</p>
        <ul className="nav nav-pills gap-2 pb-3 border-bottom">
          <li className="nav-item">
            <NavLink to={samplePath} className="nav-link">
              5.2 全件検索機能の実装
            </NavLink>
          </li>
          <li className="nav-item">
            <NavLink to={samplePath53} className="nav-link">
              5.3 キーワード検索機能の実装
            </NavLink>
          </li>
          <li className="nav-item">
            <NavLink to={samplePath54} className="nav-link">
              5.4 詳細検索機能の実装
            </NavLink>
          </li>
        </ul>
      </nav>
      <Routes>
        <Route path="/" element={<Navigate to={samplePath} replace />} />
        <Route path={samplePath + '/*'} element={<Sample5_2 />} />
        <Route path={samplePath53 + '/*'} element={<Sample5_3 />} />
        <Route path={samplePath54 + '/*'} element={<Sample5_4 />} />
      </Routes>
    </>
  )
}
