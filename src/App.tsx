import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { Toaster } from '@/components/ui/toaster';
import { TooltipProvider } from '@/components/ui/tooltip';
import { WhatsAppFloatButton } from '@/components/WhatsAppFloatButton';
import { Redirect, Route, Switch, Router as WouterRouter, useLocation } from 'wouter';
import { ThemeProvider } from '@/components/theme-provider';
import { lazy, Suspense, useEffect } from 'react';
import { Loader2 } from 'lucide-react';

// Route-level code splitting: each page is loaded on demand
const Home = lazy(() => import('@/pages/Home'));
const About = lazy(() => import('@/pages/About'));
const Resources = lazy(() => import('@/pages/Resources'));
const Careers = lazy(() => import('@/pages/Careers'));
const Contact = lazy(() => import('@/pages/Contact'));
const PrivacyPolicy = lazy(() => import('@/pages/PrivacyPolicy'));
const TermsOfService = lazy(() => import('@/pages/TermsOfService'));
const DigitalSolutions = lazy(() => import('@/pages/solutions/WebSoftwareDevelopment'));
const AIAutomation = lazy(() => import('@/pages/solutions/AIAutomation'));
const Cybersecurity = lazy(() => import('@/pages/solutions/Cybersecurity'));
const ServicesDigitalSolutions = lazy(() => import('@/pages/services/DigitalSolutions'));
const ServicesAIAutomation = lazy(() => import('@/pages/services/AIAutomation'));
const ServicesCloudSolutions = lazy(() => import('@/pages/services/CloudSolutions'));
const ServicesCybersecurity = lazy(() => import('@/pages/services/Cybersecurity'));
const ServicesTechnologyConsulting = lazy(() => import('@/pages/services/TechnologyConsulting'));
const BlogPost = lazy(() => import('@/pages/BlogPost'));
const WorkDetail = lazy(() => import('@/pages/WorkDetail'));
const NotFound = lazy(() => import('@/pages/not-found'));

function ScrollToTop() {
  const [location] = useLocation();
  useEffect(() => {
    if (window.location.hash) return;
    window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
  }, [location]);
  return null;
}

const queryClient = new QueryClient();

function PageLoader() {
  return (
    <div className="min-h-[60vh] w-full flex items-center justify-center bg-background">
      <Loader2 className="h-8 w-8 animate-spin text-primary" />
    </div>
  );
}

function Router() {
  return (
    <Suspense fallback={<PageLoader />}>
      <Switch>
        <Route path="/" component={Home} />
        <Route path="/about" component={About} />
        <Route path="/projects">
          <Redirect to="/resources#our-work" />
        </Route>
        <Route path="/digital-solutions" component={DigitalSolutions} />
        <Route path="/ai-automation" component={AIAutomation} />
        <Route path="/cyber-security" component={Cybersecurity} />
        <Route path="/solutions/digital-solutions" component={DigitalSolutions} />
        <Route path="/solutions/ai-automation" component={AIAutomation} />
        <Route path="/solutions/cybersecurity" component={Cybersecurity} />
        <Route path="/services/digital-solutions" component={ServicesDigitalSolutions} />
        <Route path="/services/ai-automation" component={ServicesAIAutomation} />
        <Route path="/services/cloud-solutions" component={ServicesCloudSolutions} />
        <Route path="/services/cybersecurity" component={ServicesCybersecurity} />
        <Route path="/services/technology-consulting" component={ServicesTechnologyConsulting} />
        <Route path="/resources" component={Resources} />
        <Route path="/resources/work/:slug" component={WorkDetail} />
        <Route path="/resources/:slug" component={BlogPost} />
        <Route path="/careers" component={Careers} />
        <Route path="/contact" component={Contact} />
        <Route path="/privacy-policy" component={PrivacyPolicy} />
        <Route path="/terms-of-service" component={TermsOfService} />
        <Route component={NotFound} />
      </Switch>
    </Suspense>
  );
}

function App() {
  return (
    <ThemeProvider defaultTheme="light" storageKey="nexio-theme">
      <QueryClientProvider client={queryClient}>
        <TooltipProvider>
          <a
            href="#main-content"
            className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[200] focus:bg-primary focus:text-white focus:px-5 focus:py-3 focus:rounded-full focus:text-sm focus:font-semibold focus:shadow-lg"
          >
            Skip to main content
          </a>
          <WouterRouter base={import.meta.env.BASE_URL.replace(/\/$/, '')}>
            <ScrollToTop />
            <Router />
            <WhatsAppFloatButton />
          </WouterRouter>
          <Toaster />
        </TooltipProvider>
      </QueryClientProvider>
    </ThemeProvider>
  );
}

export default App;


