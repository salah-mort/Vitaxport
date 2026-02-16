import { Route, Switch, useLocation } from 'wouter';
import { AnimatePresence } from 'framer-motion';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { Home } from './pages/Home';
import { StoryPage } from './pages/StoryPage';
import { Shop } from './pages/Shop';
import { WhatsAppButton } from './components/WhatsAppButton';
import { CartSidebar } from './components/CartSidebar';
import { useEffect } from 'react';
import { useTranslation } from 'react-i18next';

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
          <Switch location={location}>
            <Route path="/" component={Home} />
            <Route path="/story" component={StoryPage} />
            <Route path="/shop" component={Shop} />
            <Route>
              <Home />
            </Route>
          </Switch>
        </AnimatePresence>
      </main>
      <Footer />
      <WhatsAppButton />
      <CartSidebar />
    </div>
  );
}

export default App;
