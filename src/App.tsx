import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import { MotionProvider } from '@/components/MotionContext';
import { ChannelsPage } from '@/pages/ChannelsPage';
import { ContactPage } from '@/pages/ContactPage';
import { DevicesPage } from '@/pages/DevicesPage';
import { FaqPage } from '@/pages/FaqPage';
import { GuideDetailPage } from '@/pages/GuideDetailPage';
import { GuidesPage } from '@/pages/GuidesPage';
import { HomePage } from '@/pages/HomePage';
import { IptvSubscriptionPage, IptvUsaPage, LegalPage } from '@/pages/InfoPages';
import { PricingPage } from '@/pages/PricingPage';
import { TutorialPage } from '@/pages/TutorialPage';

export function App() {
  return (
    <MotionProvider>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/pricing" element={<PricingPage />} />
          <Route path="/pricing/" element={<PricingPage />} />
          <Route path="/channels" element={<ChannelsPage />} />
          <Route path="/channels/" element={<ChannelsPage />} />
          <Route path="/tutorial" element={<TutorialPage />} />
          <Route path="/tutorial/" element={<TutorialPage />} />
          <Route path="/faq" element={<FaqPage />} />
          <Route path="/faq/" element={<FaqPage />} />
          <Route path="/guides" element={<GuidesPage />} />
          <Route path="/guides/" element={<GuidesPage />} />
          <Route path="/guides/:slug" element={<GuideDetailPage />} />
          <Route path="/guides/:slug/" element={<GuideDetailPage />} />
          <Route path="/contact-us" element={<ContactPage />} />
          <Route path="/contact-us/" element={<ContactPage />} />
          <Route path="/devices" element={<DevicesPage />} />
          <Route path="/devices/" element={<DevicesPage />} />
          <Route path="/iptv-subscription" element={<IptvSubscriptionPage />} />
          <Route path="/iptv-subscription/" element={<IptvSubscriptionPage />} />
          <Route path="/iptv-usa" element={<IptvUsaPage />} />
          <Route path="/iptv-usa/" element={<IptvUsaPage />} />
          <Route path="/terms.html" element={<LegalPage type="terms" />} />
          <Route path="/terms" element={<LegalPage type="terms" />} />
          <Route path="/privacy.html" element={<LegalPage type="privacy" />} />
          <Route path="/privacy" element={<LegalPage type="privacy" />} />
          <Route path="/refund.html" element={<LegalPage type="refund" />} />
          <Route path="/refund" element={<LegalPage type="refund" />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </BrowserRouter>
    </MotionProvider>
  );
}

export default App;
