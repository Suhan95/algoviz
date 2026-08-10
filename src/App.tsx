import { Routes, Route } from 'react-router-dom'
import Home from './pages/Home'
import VisualizerPage from './pages/VisualizerPage'
import Learn from './pages/Learn'

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/visualizer" element={<VisualizerPage />} />
      <Route path="/learn" element={<Learn />} />
    </Routes>
  )
}
