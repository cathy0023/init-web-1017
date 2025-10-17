import { BrowserRouter, Routes, Route } from 'react-router-dom'
import Home from '../features/home/Home'
import About from '../features/about/About'
import Layout from '../components/layout/Layout'

function App() {
  return (
    <BrowserRouter>
      <Layout>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
        </Routes>
      </Layout>
    </BrowserRouter>
  )
}

export default App
