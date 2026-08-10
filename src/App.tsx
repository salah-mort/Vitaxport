import { Route, Switch, useLocation } from 'wouter';
import { AnimatePresence } from 'framer-motion';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { Home } from './pages/Home';
import { WhatsAppButton } from './components/WhatsAppButton';
import { CartSidebar } from './components/CartSidebar';
import { useEffect, lazy, Suspense } from 'react';
import { useTranslation } from 'react-i18next';

// Split out of the main bundle: most visits land on "/" and never open these.
const StoryPage = lazy(() => import('./pages/StoryPage').then(m => ({ default: m.StoryPage })));
const Shop = lazy(() => import('./pages/Shop').then(m => ({ default: m.Shop })));
const Showcase = lazy(() => import('./pages/Showcase').then(m => ({ default: m.Showcase })));
const SpiceJourney = lazy(() => import('./pages/SpiceJourney').then(m => ({ default: m.SpiceJourney })));

const PageFallback = () => (
  <div className="min-h-screen flex items-center justify-center bg-background">
    <div className="w-10 h-10 rounded-full border-2 border-primary/20 border-t-primary animate-spin" />
  </div>
);

function App() {
  const [location] = useLocation();
  const { t } = useTranslation();

  // Scroll to top on route change
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [location]);

  useEffect(() => {
    // Correctly handle the home path logic
    const path = location === '/' ? 'home' : location.substring(1).split('/')[0];
    const pageTitle = t(`nav.${path}`);
    document.title = `VitaXport | ${pageTitle}`;
  }, [location, t]);

  return (
    <div className="min-h-screen bg-background text-foreground font-cairo overflow-x-hidden">
      <Navbar />
      <main>
        <AnimatePresence mode="wait">
          <Suspense fallback={<PageFallback />}>
            <Switch location={location}>
              <Route path="/" component={Home} />
              <Route path="/story" component={StoryPage} />
              <Route path="/shop" component={Shop} />
              <Route path="/showcase" component={Showcase} />
              <Route path="/spice-journey" component={SpiceJourney} />
              <Route>
                <Home />
              </Route>
            </Switch>
          </Suspense>
        </AnimatePresence>
      </main>
      <Footer />
      <WhatsAppButton />
      <CartSidebar />
    </div>
  );
}

export default App;
