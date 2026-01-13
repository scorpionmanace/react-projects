import { HashRouter, Routes, Route } from 'react-router-dom'
import Home from './pages/Home'
import InfiniteScroll from './pages/InfiniteScroll/InfiniteScroll'
import VirtualScroll from './pages/VirtualScroll/VirtualScroll'
import ReactHooks from './pages/ReactHooks/ReactHooks'
import './App.css'

function App() {
  return (
    <HashRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/infinite-scroll" element={<InfiniteScroll />} />
        <Route path="/virtual-scroll" element={<VirtualScroll />} />
        <Route path="/react-hooks" element={<ReactHooks />} />
      </Routes>
    </HashRouter>
  )
}

export default App
