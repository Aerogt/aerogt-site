import Header from '../components/Header';
import Footer from '../components/Footer';
import WhatsAppButton from '../components/WhatsAppButton';
import PrecisionMachining from '../components/PrecisionMachining';

export default function PrecisionMachiningPage() {
  return (
    <div className="min-h-screen bg-white text-gray-900">
      <Header />
      <div className="pt-20">
        <PrecisionMachining />
      </div>
      <Footer />
      <WhatsAppButton />
    </div>
  );
}
