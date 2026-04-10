export default function AviationTooling() {
  const tools = [
    {
      image: '/custom_made_wrench_-_aviation_tooling.jpeg',
      title: 'Custom Offset Wrench',
      code: 'GT72-T-0005',
      desc: 'Specialized torque tool designed for restricted-access engine components, meeting OEM geometry requirements.',
      features: ['Offset Design', 'OEM Compliant', 'Precision Torque']
    },
    {
      image: '/Pressure_Regulators_-_aviation_tooling.jpeg',
      title: 'Dual-Gauge Pressure Regulator',
      code: 'GT35-T-0002',
      desc: 'High-precision pneumatic control for ground testing and maintenance of aircraft pressurized systems.',
      features: ['Dual Gauge', 'Precision Control', 'Field Tested']
    },
    {
      image: '/MS_and_non-standard_niples_and_conections_for_air_and_oil_-_tooling.jpeg',
      title: 'Fluid Power Adapters & MS Fittings',
      code: 'GT12-T-0006',
      desc: 'Custom and standard (MS) nipples for air and oil systems, ensuring leak-free connections during critical maintenance.',
      features: ['MS Standard', 'Custom Available', 'Leak Tested']
    },
    {
      image: '/kit_oxygen_wrench.jpeg',
      title: 'Kit - Oxygen Wrench',
      code: 'GT35-T-0007',
      desc: 'Complete set of precision oxygen service wrenches in multiple sizes, specifically designed for safe oxygen system servicing and component assembly.',
      features: ['Multiple Sizes', 'Oxygen Safe', 'Complete Kit']
    },
  ];

  return (
    <section id="tooling" className="py-20 px-4 bg-white">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <span className="text-[#E31E24] text-sm font-bold tracking-[0.3em] mb-4 block">
            CUSTOM MANUFACTURING
          </span>
          <h2 className="text-4xl md:text-5xl font-bold text-[#E31E24] mb-4">
            Specialized Aviation Tooling
          </h2>
          <p className="text-gray-600 text-lg max-w-2xl mx-auto">
            Purpose-built tools engineered for aircraft maintenance operations,
            from engine to airframe repairs.
          </p>
        </div>

        <div className="space-y-8 mb-16">
          {tools.map((tool, index) => (
            <div
              key={index}
              className="bg-white border-2 border-gray-200 hover:border-[#E31E24] transition-all overflow-hidden shadow-sm hover:shadow-md"
            >
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-0">
                <div className="lg:col-span-5 bg-gradient-to-br from-gray-50 to-white p-8 flex items-center justify-center border-b lg:border-b-0 lg:border-r border-gray-200">
                  <img
                    src={tool.image}
                    alt={tool.title}
                    className="w-full h-auto object-contain max-h-[400px]"
                  />
                </div>

                <div className="lg:col-span-7 p-10 flex flex-col justify-center">
                  <h3 className="text-2xl font-bold text-gray-900 mb-1">{tool.title}</h3>
                  <p className="text-gray-500 text-xs font-mono mb-4">Ref: {tool.code}</p>
                  <p className="text-gray-700 text-lg leading-relaxed mb-6">
                    {tool.desc}
                  </p>

                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-6">
                    {tool.features.map((feature, idx) => (
                      <div
                        key={idx}
                        className="bg-gray-50 border-2 border-gray-200 px-4 py-3 text-center"
                      >
                        <span className="text-[#E31E24] text-sm font-semibold">{feature}</span>
                      </div>
                    ))}
                  </div>
                  <a
                    href="https://wa.me/5531999891162?text=Hello%20AEROGT,%20I'm%20interested%20in%20aviation%20tooling"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-[#E31E24] text-sm font-semibold hover:underline transition-colors"
                  >
                    Request Quote →
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="bg-gradient-to-r from-red-50 to-white border-l-4 border-[#E31E24] p-8 shadow-sm flex flex-col md:flex-row md:items-center md:justify-between gap-6">
          <p className="text-gray-700 text-lg leading-relaxed flex-1">
            <span className="text-[#E31E24] font-bold">Custom Engineering:</span> Every tool is manufactured
            to precise specifications with full dimensional reports. We work directly with maintenance teams
            to develop solutions for unique challenges in aircraft servicing.
          </p>
          <a
            href="https://wa.me/5531999891162?text=Hello%20AEROGT,%20I%20have%20custom%20tooling%20requirements"
            target="_blank"
            rel="noopener noreferrer"
            className="bg-[#E31E24] hover:bg-[#C11A1F] text-white px-6 py-3 text-sm font-semibold tracking-wide transition-all hover:shadow-lg hover:shadow-red-500/30 whitespace-nowrap"
          >
            REQUEST QUOTE
          </a>
        </div>
      </div>
    </section>
  );
}
