import Header from '../components/Header';
import References from '../components/References';
import Footer from '../components/Footer';
import FloatingContactForm from '../components/FloatingContactForm';
import IntelligenceMatrix from '../components/IntelligenceMatrix';
import { useIntersectionObserver } from '../hooks/useIntersectionObserver';

const ReferencesPage = () => {
  const { addToRefs } = useIntersectionObserver();

  return (
    <div className="app">
      <IntelligenceMatrix />
      <Header />
      <main>
        <References addToRefs={addToRefs} />
      </main>
      <Footer />
      <FloatingContactForm />
    </div>
  );
};

export default ReferencesPage;
