import { Routes, Route, Navigate } from 'react-router-dom'
import Layout from './components/Layout'
import Home from './pages/Home'
import Explore from './pages/Explore'
import BasicInfoPage from './pages/BasicInfo'
import Chat from './pages/Chat'
import Profile from './pages/Profile'
import Career from './pages/Career'
import Strategy from './pages/Strategy'
import Skills from './pages/Skills'
import Tools from './pages/Tools'
import Jobs from './pages/Jobs'
import Roadmap from './pages/Roadmap'
import Report from './pages/Report'
import Settings from './pages/Settings'

export default function App() {
  return (
    <Layout>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/explore" element={<Explore />} />
        <Route path="/basic-info" element={<BasicInfoPage />} />
        <Route path="/chat" element={<Chat />} />
        <Route path="/profile" element={<Profile />} />
        <Route path="/career" element={<Career />} />
        <Route path="/strategy" element={<Strategy />} />
        <Route path="/skills" element={<Skills />} />
        <Route path="/tools" element={<Tools />} />
        <Route path="/jobs" element={<Jobs />} />
        <Route path="/roadmap" element={<Roadmap />} />
        <Route path="/report" element={<Report />} />
        <Route path="/settings" element={<Settings />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </Layout>
  )
}
