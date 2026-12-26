import Header from '../components/Header';
import Hero from '../components/Hero';
import Footer from '../components/Footer';
import FloatingContactForm from '../components/FloatingContactForm';
import IntelligenceMatrix from '../components/IntelligenceMatrix';
import { useIntersectionObserver } from '../hooks/useIntersectionObserver';

const HomePage = () => {
  const { addToRefs } = useIntersectionObserver();

  return (
    <div className="app home-page-app">
      <IntelligenceMatrix />
      <Header />
      <main className="home-main-content">
        <Hero addToRefs={addToRefs} />
      </main>
      <Footer />
      <FloatingContactForm />
      <style>{`
        .home-page-app {
          width: 100%;
          max-width: 100vw;
          min-height: 100vh;
          min-height: 100svh;
          min-height: 100dvh;
          overflow-x: hidden;
          display: flex;
          flex-direction: column;
          justify-content: space-between;
          position: relative;
        }
        .home-main-content {
          width: 100%;
          max-width: 100%;
          flex: 1;
          min-height: 0;
          display: flex;
          flex-direction: column;
          justify-content: center;
          align-items: center;
          overflow-x: hidden;
          box-sizing: border-box;
        }
      `}</style>
    </div>
  );
};

export default HomePage;
