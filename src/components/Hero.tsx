import { Shield, Award, Zap } from 'lucide-react';

export default function Hero() {
  return (
    <section className="relative pt-32 pb-20 px-4 overflow-hidden bg-white">
      <div
        className="absolute inset-0 opacity-3"
        style={{
          backgroundImage: `
            linear-gradient(rgba(227, 30, 36, 0.08) 1px, transparent 1px),
            linear-gradient(90deg, rgba(227, 30, 36, 0.08) 1px, transparent 1px)
          `,
          backgroundSize: '50px 50px'
        }}
      />

      <div className="max-w-7xl mx-auto relative z-10">
        <div className="text-center max-w-4xl mx-auto mb-16">
          <div className="mb-8 flex justify-center">
            <img
              src="/logo_fundo_branco.png"
              alt="AEROGT Logo"
              className="h-32 w-auto"
            />
          </div>

          <div className="inline-block mb-6">
            <span className="text-[#E31E24] text-sm font-bold tracking-[0.3em] border border-[#E31E24] px-4 py-2">
              AEROSPACE ENGINEERING EXCELLENCE
            </span>
          </div>

          <h1 className="text-5xl md:text-7xl font-bold mb-6 tracking-tight text-[#E31E24]">
            PRECISION ENGINEERING
          </h1>

          <p className="text-xl text-gray-600 mb-12 leading-relaxed max-w-2xl mx-auto">
            Advanced CNC machining, specialized aviation tooling, and ground support equipment
            manufactured to the exacting standards of the aerospace industry.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href="https://wa.me/5531999891162?text=Hello%20AEROGT,%20I'd%20like%20to%20request%20a%20quote"
              target="_blank"
              rel="noopener noreferrer"
              className="bg-[#E31E24] hover:bg-[#C11A1F] text-white px-8 py-4 text-sm font-semibold tracking-wide transition-all hover:shadow-lg hover:shadow-red-500/30 flex items-center justify-center gap-2"
            >
              <span>GET A QUOTE</span>
              <Award className="text-[#D4AF37]" size={20} />
            </a>
            <button className="border-2 border-[#E31E24] hover:bg-[#E31E24] text-[#E31E24] hover:text-white px-8 py-4 text-sm font-semibold tracking-wide transition-all">
              VIEW CAPABILITIES
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-5xl mx-auto">
          <div className="bg-gradient-to-br from-gray-50 to-white border-2 border-gray-200 p-8 hover:border-[#E31E24] transition-all group shadow-sm hover:shadow-md">
            <Shield className="text-[#E31E24] mb-4 group-hover:scale-110 transition-transform" size={40} />
            <h3 className="text-xl font-bold mb-2 text-gray-900">Certified Quality</h3>
            <p className="text-gray-600 text-sm leading-relaxed">
              All components meet stringent aerospace safety and quality standards.
            </p>
          </div>

          <div className="bg-gradient-to-br from-gray-50 to-white border-2 border-gray-200 p-8 hover:border-[#E31E24] transition-all group shadow-sm hover:shadow-md">
            <Zap className="text-[#E31E24] mb-4 group-hover:scale-110 transition-transform" size={40} />
            <h3 className="text-xl font-bold mb-2 text-gray-900">Rapid Turnaround</h3>
            <p className="text-gray-600 text-sm leading-relaxed">
              Advanced CNC capabilities ensure fast, precise delivery of critical parts.
            </p>
          </div>

          <div className="bg-gradient-to-br from-gray-50 to-white border-2 border-gray-200 p-8 hover:border-[#E31E24] transition-all group shadow-sm hover:shadow-md">
            <Award className="text-[#E31E24] mb-4 group-hover:scale-110 transition-transform" size={40} />
            <h3 className="text-xl font-bold mb-2 text-gray-900">Custom Solutions</h3>
            <p className="text-gray-600 text-sm leading-relaxed">
              Tailored engineering for unique aviation maintenance and GSE requirements.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
