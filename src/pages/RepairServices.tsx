import { RotateCcw, CheckCircle } from 'lucide-react';

export default function RepairServices() {
  return (
    <section id="repair" className="py-20 px-4 bg-white">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <span className="text-[#E31E24] text-sm font-bold tracking-[0.3em] mb-4 block">
            SERVICEABILITY
          </span>
          <h2 className="text-4xl md:text-5xl font-bold text-[#E31E24] mb-4">
            Repair & Maintenance Services
          </h2>
          <p className="text-gray-600 text-lg max-w-2xl mx-auto">
            Extend the operational life of your aviation tools and ground support equipment
            through professional restoration and overhaul services.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-12">
          <div className="bg-white border-2 border-gray-200 hover:border-[#E31E24] transition-all p-10 group shadow-sm hover:shadow-md">
            <div className="flex items-start gap-6 mb-6">
              <div className="bg-gradient-to-br from-[#E31E24] to-[#B8141A] p-5 flex-shrink-0 group-hover:scale-110 transition-transform shadow-md">
                <RotateCcw className="text-white" size={40} />
              </div>
              <div>
                <h3 className="text-2xl font-bold text-gray-900 mb-2">Tool Recovery</h3>
                <p className="text-[#E31E24] text-sm font-semibold tracking-wide mb-4">
                  Damaged Tool Restoration
                </p>
              </div>
            </div>

            <p className="text-gray-700 leading-relaxed mb-6">
              Professional recovery and repair of damaged aviation tools and GSE. We restore tools to
              original specifications through precision machining, surface treatment, and recalibration.
            </p>

            <ul className="space-y-3 mb-6">
              <li className="flex items-start gap-3 text-gray-600">
                <CheckCircle className="text-[#E31E24] flex-shrink-0 mt-1" size={18} />
                <span>Dimensional restoration through precision machining</span>
              </li>
              <li className="flex items-start gap-3 text-gray-600">
                <CheckCircle className="text-[#E31E24] flex-shrink-0 mt-1" size={18} />
                <span>Surface treatment and protective coating renewal</span>
              </li>
              <li className="flex items-start gap-3 text-gray-600">
                <CheckCircle className="text-[#E31E24] flex-shrink-0 mt-1" size={18} />
                <span>Calibration and functionality verification</span>
              </li>
            </ul>
            <a
              href="https://wa.me/1555123456?text=Hello%20AEROGT,%20I%20have%20tools%20that%20need%20repair"
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#E31E24] text-sm font-semibold hover:underline transition-colors"
            >
              Request Quote →
            </a>
          </div>

          <div className="bg-white border-2 border-gray-200 hover:border-[#E31E24] transition-all p-10 group shadow-sm hover:shadow-md">
            <div className="flex items-start gap-6 mb-6">
              <div className="bg-gradient-to-br from-[#E31E24] to-[#B8141A] p-5 flex-shrink-0 group-hover:scale-110 transition-transform shadow-md">
                <RotateCcw className="text-white" size={40} />
              </div>
              <div>
                <h3 className="text-2xl font-bold text-gray-900 mb-2">General Overhauls</h3>
                <p className="text-[#E31E24] text-sm font-semibold tracking-wide mb-4">
                  Preventive Maintenance Revisions
                </p>
              </div>
            </div>

            <p className="text-gray-700 leading-relaxed mb-6">
              Scheduled overhaul and revision services to maintain GSE reliability and compliance
              with aviation maintenance standards. Comprehensive inspections and refurbishment programs.
            </p>

            <ul className="space-y-3 mb-6">
              <li className="flex items-start gap-3 text-gray-600">
                <CheckCircle className="text-[#E31E24] flex-shrink-0 mt-1" size={18} />
                <span>Complete disassembly and component inspection</span>
              </li>
              <li className="flex items-start gap-3 text-gray-600">
                <CheckCircle className="text-[#E31E24] flex-shrink-0 mt-1" size={18} />
                <span>Replacement of worn components and consumables</span>
              </li>
              <li className="flex items-start gap-3 text-gray-600">
                <CheckCircle className="text-[#E31E24] flex-shrink-0 mt-1" size={18} />
                <span>Testing, certification, and documentation</span>
              </li>
            </ul>
            <a
              href="https://wa.me/1555123456?text=Hello%20AEROGT,%20I%20need%20GSE%20maintenance%20services"
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#E31E24] text-sm font-semibold hover:underline transition-colors"
            >
              Request Quote →
            </a>
          </div>
        </div>

        <div className="bg-gradient-to-r from-red-50 to-white border-2 border-gray-200 p-10 shadow-sm">
          <div className="max-w-4xl mx-auto">
            <h4 className="text-2xl font-bold text-gray-900 mb-6 text-center">
              Serviceability Philosophy
            </h4>
            <p className="text-gray-700 text-lg leading-relaxed text-center mb-8">
              We believe in maximizing the operational life of aviation equipment through proactive
              maintenance and expert restoration. Our services ensure your tools and GSE maintain
              peak performance while meeting all regulatory requirements.
            </p>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="text-center">
                <div className="text-3xl font-bold text-[#E31E24] mb-2">100%</div>
                <div className="text-sm text-gray-600">Quality Inspection</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-[#E31E24] mb-2">±0.001"</div>
                <div className="text-sm text-gray-600">Machining Tolerance</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-[#E31E24] mb-2">24/7</div>
                <div className="text-sm text-gray-600">Support Available</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
