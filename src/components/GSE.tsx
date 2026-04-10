export default function GSE() {
  const equipment = [
    {
      image: '/escada_-_gse.png',
      title: 'Aviation Maintenance Access Ladder',
      subtitle: 'Compact Access Solution',
      code: '',
      desc: 'Ergonomic and high-durability access solution for line maintenance and aircraft inspections. Lightweight design with robust construction for daily operational use.',
      features: ['Mobile Design', 'Safety Certified', 'Non-Slip Steps']
    },
    {
      image: '/esacad_2_-_gse.png',
      title: 'Mobile Maintenance Platform',
      subtitle: 'Extended Reach System',
      code: '',
      desc: 'Extended platform designed for safe and stable access to higher aircraft fuselage sections. Features adjustable height and comprehensive safety railings.',
      features: ['Wide Platform', 'Height Adjustable', 'Stability Tested']
    },
    {
      image: '/cinta_de_elevacao_-_GSE.png',
      title: 'Standard Lifting Sling (2-Leg)',
      subtitle: 'Precision Component Handling',
      code: 'GT07-G-0003',
      desc: 'Certified high-strength lifting sling for precision component handling and engine removal. Load-tested and documented for aerospace applications.',
      features: ['Load Tested', 'Traceable Certification', 'High Strength']
    },
    {
      image: '/cinta_de_elevacao_3_pernas_-_GSE.png',
      title: 'Multi-Point Lifting Bridle (3-Leg)',
      subtitle: 'Balanced Load Distribution',
      code: 'GT07-G-0004',
      desc: 'Specialized multi-leg configuration for balanced and secure lifting of non-standard aviation loads. Provides superior stability for complex lifting operations.',
      features: ['3-Point Balance', 'Custom Rigging', 'Aerospace Rated']
    },
  ];

  return (
    <section id="gse" className="py-20 px-4 bg-white">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <span className="text-[#E31E24] text-sm font-bold tracking-[0.3em] mb-4 block">
            GROUND SUPPORT EQUIPMENT
          </span>
          <h2 className="text-4xl md:text-5xl font-bold text-[#E31E24] mb-4">
            GSE Manufacturing
          </h2>
          <p className="text-gray-600 text-lg max-w-2xl mx-auto">
            Durable, reliable ground support equipment engineered for the demanding
            environment of aircraft maintenance and handling operations.
          </p>
        </div>

        <div className="space-y-8">
          {equipment.map((item, index) => (
            <div
              key={index}
              className="bg-white border-2 border-gray-200 hover:border-[#E31E24] transition-all overflow-hidden shadow-sm hover:shadow-md"
            >
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-0">
                <div className="lg:col-span-5 bg-gradient-to-br from-gray-50 to-white p-8 flex items-center justify-center border-b lg:border-b-0 lg:border-r border-gray-200">
                  <img
                    src={item.image}
                    alt={item.title}
                    className="w-full h-auto object-contain max-h-[400px]"
                  />
                </div>

                <div className="lg:col-span-7 p-10 flex flex-col justify-center">
                  <h3 className="text-2xl font-bold text-gray-900 mb-1">{item.title}</h3>
                  <p className="text-[#E31E24] text-sm font-semibold tracking-wide mb-1">{item.subtitle}</p>
                  {item.code && <p className="text-gray-500 text-xs font-mono mb-4">Ref: {item.code}</p>}

                  <p className="text-gray-700 text-lg leading-relaxed mb-6">
                    {item.desc}
                  </p>

                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-6">
                    {item.features.map((feature, idx) => (
                      <div
                        key={idx}
                        className="bg-gray-50 border-2 border-gray-200 px-4 py-3 text-center"
                      >
                        <span className="text-[#E31E24] text-sm font-semibold">{feature}</span>
                      </div>
                    ))}
                  </div>
                  <a
                    href="https://wa.me/5531999891162?text=Hello%20AEROGT,%20I%27m%20interested%20in%20GSE%20equipment"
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

        <div className="mt-12 grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="bg-gradient-to-br from-gray-50 to-white border-2 border-gray-200 p-8 shadow-sm">
            <h4 className="text-xl font-bold text-gray-900 mb-4 flex items-center gap-3">
              <span className="text-[#E31E24] text-2xl">●</span>
              Custom Configurations
            </h4>
            <p className="text-gray-600 leading-relaxed">
              All GSE can be customized to meet specific operational requirements, aircraft types,
              or facility constraints. We work with your team to develop optimized solutions.
            </p>
          </div>

          <div className="bg-gradient-to-br from-gray-50 to-white border-2 border-gray-200 p-8 shadow-sm">
            <h4 className="text-xl font-bold text-gray-900 mb-4 flex items-center gap-3">
              <span className="text-[#E31E24] text-2xl">●</span>
              Compliance & Certification
            </h4>
            <p className="text-gray-600 leading-relaxed">
              Every piece of equipment is manufactured to industry standards with full documentation,
              load testing, and traceability for aerospace quality assurance programs.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
