import Header from '../components/Header';
import Footer from '../components/Footer';
import WhatsAppButton from '../components/WhatsAppButton';
import AviationTooling from '../components/AviationTooling';

export default function AviationToolingPage() {
  return (
    <div className="min-h-screen bg-white text-gray-900">
      <Header />
      <div className="pt-20">
        <AviationTooling />
      </div>
      <Footer />
      <WhatsAppButton />
    </div>
  );
}
