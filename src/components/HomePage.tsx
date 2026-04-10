import { Shield, Award, Wrench } from 'lucide-react';

export default function HomePage() {
  return (
    <div>
      <section className="relative pt-40 pb-32 px-4 overflow-hidden bg-white">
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

        <div className="max-w-5xl mx-auto relative z-10 text-center">
          <div className="flex justify-center mb-8">
            <img
              src="/logo_fundo_branco.png"
              alt="AEROGT Logo"
              className="h-52 w-auto drop-shadow-lg"
            />
          </div>
          <h2 className="text-2xl md:text-3xl font-semibold text-gray-800 tracking-wide">
            Aviation Tooling and GSE
          </h2>
        </div>
      </section>

      <section className="py-32 px-4 bg-white">
        <div className="max-w-4xl mx-auto">
          <div className="mb-6">
            <h2 className="text-4xl font-bold text-[#E31E24] mb-8">Identity</h2>
            <div className="h-px bg-gray-200 mb-12"></div>
          </div>
          <p className="text-gray-700 text-xl leading-relaxed">
            AEROGT is a specialized aviation manufacturing company dedicated to delivering precision-engineered components, custom tooling, and ground support equipment. We combine advanced CNC capabilities with deep technical expertise to facilitate maintenance tasks and solve complex aeronautical manufacturing challenges.
          </p>
        </div>
      </section>

      <section className="py-32 px-4 bg-white">
        <div className="max-w-4xl mx-auto">
          <div className="mb-6">
            <h2 className="text-4xl font-bold text-[#E31E24] mb-8">Precision Focus</h2>
            <div className="h-px bg-gray-200 mb-12"></div>
          </div>
          <p className="text-gray-700 text-xl leading-relaxed mb-12">
            Our manufacturing capabilities span high-precision CNC machining, custom aviation tooling design, ground support equipment fabrication, and comprehensive repair services. Every component is produced to exacting aeronautical standards using certified materials with complete traceability.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="border-l-4 border-[#E31E24] pl-6">
              <h3 className="text-2xl font-bold text-gray-900 mb-4">CNC Machining</h3>
              <p className="text-gray-600 leading-relaxed">
                CNC Router and turning operations producing components from aviation-grade alloys including 7075, 2024, 7050, 4130, and C17200.
              </p>
            </div>

            <div className="border-l-4 border-[#E31E24] pl-6">
              <h3 className="text-2xl font-bold text-gray-900 mb-4">Custom Tooling</h3>
              <p className="text-gray-600 leading-relaxed">
                Specialized aviation maintenance tools engineered to simplify complex tasks and meet exact specifications for engine overhaul, component servicing, and inspection applications.
              </p>
            </div>

            <div className="border-l-4 border-[#E31E24] pl-6">
              <h3 className="text-2xl font-bold text-gray-900 mb-4">Ground Support Equipment</h3>
              <p className="text-gray-600 leading-relaxed">
                Durable GSE including access stairs, pneumatic regulators, and certified lifting equipment designed for efficient aircraft maintenance operations.
              </p>
            </div>

            <div className="border-l-4 border-[#E31E24] pl-6">
              <h3 className="text-2xl font-bold text-gray-900 mb-4">Repair Services</h3>
              <p className="text-gray-600 leading-relaxed">
                Professional restoration and overhaul services extending the operational life of aviation tools and GSE through precision refurbishment and guaranteed serviceability.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="py-32 px-4 bg-white">
        <div className="max-w-4xl mx-auto">
          <div className="mb-6">
            <h2 className="text-4xl font-bold text-[#E31E24] mb-8">Commitment to Quality</h2>
            <div className="h-px bg-gray-200 mb-12"></div>
          </div>
          <p className="text-gray-700 text-xl leading-relaxed mb-12">
            Quality is not negotiable at AEROGT. Every component we manufacture undergoes rigorous inspection and documentation. We maintain full material traceability, dimensional verification, and compliance with aeronautical quality standards. Our commitment extends beyond manufacturing to building lasting partnerships with our clients based on technical excellence and absolute integrity.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            <div className="text-center">
              <Shield className="text-[#E31E24] mx-auto mb-4" size={48} />
              <h4 className="text-lg font-bold text-gray-900 mb-2">Certified Standards</h4>
              <p className="text-gray-600 text-sm">
                Full compliance with aviation quality requirements.
              </p>
            </div>

            <div className="text-center">
              <Award className="text-[#E31E24] mx-auto mb-4" size={48} />
              <h4 className="text-lg font-bold text-gray-900 mb-2">Material Traceability</h4>
              <p className="text-gray-600 text-sm">
                Complete documentation from certified suppliers for every batch.
              </p>
            </div>

            <div className="text-center">
              <Wrench className="text-[#E31E24] mx-auto mb-4" size={48} />
              <h4 className="text-lg font-bold text-gray-900 mb-2">Technical Expertise</h4>
              <p className="text-gray-600 text-sm">
                Deep knowledge of aeronautical manufacturing and maintenance requirements.
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}