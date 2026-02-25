import { BrowserRouter, Routes, Route } from 'react-router-dom'
import Layout from '@/components/Layout'
import Dashboard from '@/pages/Dashboard'
import ScannerResults from '@/pages/ScannerResults'
import Report from '@/pages/Report'
import Remediation from '@/pages/Remediation'

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<Layout />}>
          <Route index element={<Dashboard />} />
          <Route path="scanner" element={<ScannerResults />} />
          <Route path="report" element={<Report />} />
          <Route path="remediation" element={<Remediation />} />
        </Route>
      </Routes>
    </BrowserRouter>
  )
}
