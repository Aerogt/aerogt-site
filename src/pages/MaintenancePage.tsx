import Header from '../components/Header';
import Footer from '../components/Footer';
import WhatsAppButton from '../components/WhatsAppButton';
import RepairServices from '../components/RepairServices';

export default function MaintenancePage() {
  return (
    <div className="min-h-screen bg-white text-gray-900">
      <Header />
      <div className="pt-20">
        <RepairServices />
      </div>
      <Footer />
      <WhatsAppButton />
    </div>
  );
}
