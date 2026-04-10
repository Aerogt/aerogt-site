export default function PrecisionMachining() {
  const products = [
    {
      image: '/base_-_precision_machining_.jpeg',
      title: 'Structural Base Component',
      desc: 'High-precision CNC turning for structural aviation supports, ensuring perfect concentricity and finish.',
      features: ['Concentricity Optimized', 'Surface Finish Controlled', 'Load Tested']
    },
    {
      image: '/shim_-_precision_machining_.jpeg',
      title: 'Custom Precision Shim',
      desc: 'Engineered shims for gap control and structural alignment, manufactured to strict aeronautical tolerances.',
      features: ['Tolerance ±0.001"', 'Gap Control', 'Quick Delivery']
    },
  ];

  return (
    <section id="machining" className="py-20 px-4 bg-white">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <span className="text-[#E31E24] text-sm font-bold tracking-[0.3em] mb-4 block">
            CNC CAPABILITIES
          </span>
          <h2 className="text-4xl md:text-5xl font-bold text-[#E31E24] mb-4">
            Precision Machining
          </h2>
          <p className="text-gray-600 text-lg max-w-2xl mx-auto">
            High-end CNC milling producing components to exacting tolerances
            from aerospace-certified materials.
          </p>
        </div>

        <div className="space-y-8 mb-16">
          {products.map((product, index) => (
            <div
              key={index}
              className="bg-white border-2 border-gray-200 hover:border-[#E31E24] transition-all overflow-hidden shadow-sm hover:shadow-md"
            >
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-0">
                <div className="lg:col-span-5 bg-gradient-to-br from-gray-50 to-white p-8 flex items-center justify-center border-b lg:border-b-0 lg:border-r border-gray-200">
                  <img
                    src={product.image}
                    alt={product.title}
                    className="w-full h-auto object-contain max-h-[400px]"
                  />
                </div>

                <div className="lg:col-span-7 p-10 flex flex-col justify-center">
                  <h3 className="text-2xl font-bold text-gray-900 mb-2">{product.title}</h3>
                  <p className="text-gray-700 text-lg leading-relaxed mb-6">
                    {product.desc}
                  </p>

                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-6">
                    {product.features.map((feature, idx) => (
                      <div
                        key={idx}
                        className="bg-gray-50 border-2 border-gray-200 px-4 py-3 text-center"
                      >
                        <span className="text-[#E31E24] text-sm font-semibold">{feature}</span>
                      </div>
                    ))}
                  </div>
                  <a
                    href="https://wa.me/5531999891162?text=Hello%20AEROGT,%20I'm%20interested%20in%20precision%20machining%20services"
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

        <div className="bg-white border-2 border-gray-200 p-10">
          <h3 className="text-2xl font-bold text-[#E31E24] mb-8">
            Origin-Certified Aeronautical Alloys
          </h3>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="bg-gradient-to-br from-gray-50 to-white p-8 border-2 border-gray-200">
              <img
                src="/machining.jpeg"
                alt="Precision CNC Machining Operations"
                className="w-full h-auto object-contain"
              />
            </div>

            <div>
              <ul className="space-y-6">
                <li className="flex gap-4">
                  <span className="text-[#E31E24] text-2xl font-bold flex-shrink-0">•</span>
                  <div>
                    <span className="text-gray-900 font-bold">7075 (Aluminum):</span>
                    <span className="text-gray-700"> Structural components requiring high strength-to-weight ratio.</span>
                  </div>
                </li>
                <li className="flex gap-4">
                  <span className="text-[#E31E24] text-2xl font-bold flex-shrink-0">•</span>
                  <div>
                    <span className="text-gray-900 font-bold">2024 (Aluminum):</span>
                    <span className="text-gray-700"> Fatigue-resistant components and fuselage skins.</span>
                  </div>
                </li>
                <li className="flex gap-4">
                  <span className="text-[#E31E24] text-2xl font-bold flex-shrink-0">•</span>
                  <div>
                    <span className="text-gray-900 font-bold">7050 (Aluminum):</span>
                    <span className="text-gray-700"> High-strength components with improved corrosion resistance.</span>
                  </div>
                </li>
                <li className="flex gap-4">
                  <span className="text-[#E31E24] text-2xl font-bold flex-shrink-0">•</span>
                  <div>
                    <span className="text-gray-900 font-bold">4130 (Alloy Steel):</span>
                    <span className="text-gray-700"> High-strength structural tubing and engine mounts.</span>
                  </div>
                </li>
                <li className="flex gap-4">
                  <span className="text-[#E31E24] text-2xl font-bold flex-shrink-0">•</span>
                  <div>
                    <span className="text-gray-900 font-bold">C17200 (Beryllium Copper):</span>
                    <span className="text-gray-700"> Non-magnetic, non-sparking components for bushings and electrical contacts.</span>
                  </div>
                </li>
              </ul>
              <div className="mt-8 pt-6 border-t border-gray-200">
                <p className="text-gray-600 text-sm leading-relaxed">
                  All materials sourced from certified suppliers with full traceability documentation and compliance to aeronautical specifications.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
