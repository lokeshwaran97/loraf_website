import { Route, Routes } from 'react-router-dom'
import { ScrollToTop } from './components/ScrollToTop'
import { DataRetentionPolicyPage } from './pages/DataRetentionPolicyPage'
import { HomePage } from './pages/HomePage'
import { KalamPage } from './pages/KalamPage'
import { PrivacyPolicyPage } from './pages/PrivacyPolicyPage'
import { SocialCrmPrivacyPolicyPage } from './pages/SocialCrmPrivacyPolicyPage'
import { TermsOfServicePage } from './pages/TermsOfServicePage'

export default function App() {
  return (
    <>
      <ScrollToTop />
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/kalam" element={<KalamPage />} />
        <Route path="/privacy-policy" element={<PrivacyPolicyPage />} />
        <Route path="/terms-of-service" element={<TermsOfServicePage />} />
        <Route path="/data-retention-policy" element={<DataRetentionPolicyPage />} />
        <Route path="/socialcrm/privacy-policy" element={<SocialCrmPrivacyPolicyPage />} />
      </Routes>
    </>
  )
}
