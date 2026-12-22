import { lazy, Suspense } from 'react';
import { Route, Routes } from 'react-router-dom';
import MainLayout from './layouts/MainLayout';
import HomePage from './pages/HomePage';

// Secondary pages are code-split so the first load stays small.
const AboutPage = lazy(() => import('./pages/AboutPage'));
const ServicesPage = lazy(() => import('./pages/ServicesPage'));
const ServiceDetailPage = lazy(() => import('./pages/ServiceDetailPage'));
const WorkSamplesPage = lazy(() => import('./pages/WorkSamplesPage'));
const TestimonialsPage = lazy(() => import('./pages/TestimonialsPage'));
const SuccessStoriesPage = lazy(() => import('./pages/SuccessStoriesPage'));
const ProcessPage = lazy(() => import('./pages/ProcessPage'));
const FaqPage = lazy(() => import('./pages/FaqPage'));
const InsightsPage = lazy(() => import('./pages/InsightsPage'));
const PostPage = lazy(() => import('./pages/PostPage'));
const BookConsultationPage = lazy(() => import('./pages/BookConsultationPage'));
const ContactPage = lazy(() => import('./pages/ContactPage'));
const LegalPage = lazy(() => import('./pages/LegalPage'));
const NotFoundPage = lazy(() => import('./pages/NotFoundPage'));

const Fallback = () => <div className="container-x py-32 text-center text-ink/60" role="status">Loading&hellip;</div>;

export default function App() {
  return (
    <Suspense fallback={<Fallback />}>
      <Routes>
        <Route element={<MainLayout />}>
          <Route index element={<HomePage />} />
          <Route path="about" element={<AboutPage />} />
          <Route path="services" element={<ServicesPage />} />
          <Route path="services/:slug" element={<ServiceDetailPage />} />
          <Route path="business-plans" element={<ServiceDetailPage slug="business-plans" />} />
          <Route path="financial-projections" element={<ServiceDetailPage slug="financial-projections" />} />
          <Route path="work-samples" element={<WorkSamplesPage />} />
          <Route path="testimonials" element={<TestimonialsPage />} />
          <Route path="success-stories" element={<SuccessStoriesPage />} />
          <Route path="process" element={<ProcessPage />} />
          <Route path="faq" element={<FaqPage />} />
          <Route path="insights" element={<InsightsPage />} />
          <Route path="insights/:slug" element={<PostPage />} />
          <Route path="book-consultation" element={<BookConsultationPage />} />
          <Route path="contact" element={<ContactPage />} />
          <Route path="privacy-policy" element={<LegalPage path="/privacy-policy" />} />
          <Route path="terms-of-service" element={<LegalPage path="/terms-of-service" />} />
          <Route path="legal-disclaimer" element={<LegalPage path="/legal-disclaimer" />} />
          <Route path="*" element={<NotFoundPage />} />
        </Route>
      </Routes>
    </Suspense>
  );
}
