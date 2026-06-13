import { Routes, Route } from 'react-router-dom'
import Layout from './components/layout/Layout'
import Home from './pages/Home'
import Tools from './pages/Tools'

/**
 * Root router — all pages share the layout shell.
 */
export default function App() {
  return (
    <Layout>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/araclar" element={<Tools />} />
      </Routes>
    </Layout>
  )
}
