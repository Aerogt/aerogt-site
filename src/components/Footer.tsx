import { Mail, Phone, MapPin, Award } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function Footer() {
  return (
    <footer className="bg-gradient-to-b from-white to-gray-50 border-t border-gray-200">
      <div className="max-w-7xl mx-auto px-4 py-16">
        <div className="mb-12 text-center max-w-4xl mx-auto">
          <div className="inline-flex items-center gap-3 mb-6">
            <Award className="text-[#E31E24]" size={32} />
            <h3 className="text-2xl font-bold text-gray-900">Our Commitment</h3>
            <Award className="text-[#E31E24]" size={32} />
          </div>

          <div className="bg-gradient-to-r from-transparent via-red-50 to-transparent border-y-2 border-[#E31E24]/30 py-8 px-6">
            <p className="text-gray-700 text-lg leading-relaxed italic">
              "AEROGT was born with a commitment to integrity, technical precision, and absolute respect
              for our clients."
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-12">
          <div>
            <Link to="/">
              <img
                src="/image copy.png"
                alt="AEROGT Logo"
                className="h-20 w-auto mb-6"
              />
            </Link>
            <p className="text-gray-600 leading-relaxed mb-4">
              Precision aerospace machining, specialized tooling, and ground support equipment
              manufactured to exacting industry standards.
            </p>
          </div>

          <div>
            <h4 className="text-gray-900 font-bold text-lg mb-4 tracking-wide">CAPABILITIES</h4>
            <ul className="space-y-2">
              <li>
                <Link to="/machining" className="text-gray-600 hover:text-[#E31E24] transition-colors">
                  Precision Machining
                </Link>
              </li>
              <li>
                <Link to="/tooling" className="text-gray-600 hover:text-[#E31E24] transition-colors">
                  Aviation Tooling
                </Link>
              </li>
              <li>
                <Link to="/gse" className="text-gray-600 hover:text-[#E31E24] transition-colors">
                  Ground Support Equipment
                </Link>
              </li>
              <li>
                <Link to="/maintenance" className="text-gray-600 hover:text-[#E31E24] transition-colors">
                  Tooling Repairs
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="text-gray-900 font-bold text-lg mb-4 tracking-wide">CONTACT</h4>
            <ul className="space-y-3">
              <li className="flex items-start gap-3 text-gray-600">
                <Mail className="text-[#E31E24] flex-shrink-0 mt-1" size={18} />
                <span>contact@aerogt.com</span>
              </li>
              <li className="flex items-start gap-3 text-gray-600">
                <Phone className="text-[#E31E24] flex-shrink-0 mt-1" size={18} />
                <span>+1 (555) 123-4567</span>
              </li>
              <li className="flex items-start gap-3 text-gray-600">
                <MapPin className="text-[#E31E24] flex-shrink-0 mt-1" size={18} />
                <span>Belo Horizonte<br />Brazil</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-300 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-gray-600 text-sm">
              © {new Date().getFullYear()} AEROGT. All rights reserved.
            </p>
            <div className="flex gap-6">
              <a href="#" className="text-gray-600 hover:text-[#E31E24] text-sm transition-colors">
                Privacy Policy
              </a>
              <a href="#" className="text-gray-600 hover:text-[#E31E24] text-sm transition-colors">
                Terms of Service
              </a>
              <a href="#" className="text-gray-600 hover:text-[#E31E24] text-sm transition-colors">
                Quality Certifications
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
