import Header from '../components/Header';
import Footer from '../components/Footer';
import WhatsAppButton from '../components/WhatsAppButton';
import GSE from '../components/GSE';

export default function GSEPage() {
  return (
    <div className="min-h-screen bg-white text-gray-900">
      <Header />
      <div className="pt-20">
        <GSE />
      </div>
      <Footer />
      <WhatsAppButton />
    </div>
  );
}
