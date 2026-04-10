import Header from './components/Header';
import HomePage from './components/HomePage';
import Footer from './components/Footer';
import WhatsAppButton from './components/WhatsAppButton';

function App() {
  return (
    <div className="min-h-screen bg-white text-gray-900">
      <Header />
      <HomePage />
      <Footer />
      <WhatsAppButton />
    </div>
  );
}

export default App;
