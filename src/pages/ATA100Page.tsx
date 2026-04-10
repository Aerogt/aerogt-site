import { useState } from 'react';
import { Search } from 'lucide-react';
import Header from '../components/Header';
import Footer from '../components/Footer';
import WhatsAppButton from '../components/WhatsAppButton';
import { ataChapters } from '../data/ataData';

export default function ATA100Page() {
  const [searchTerm, setSearchTerm] = useState('');

  const filteredChapters = ataChapters.filter((chapter) => {
    const search = searchTerm.toLowerCase();
    return (
      chapter.chap.toLowerCase().includes(search) ||
      chapter.sec.toLowerCase().includes(search) ||
      chapter.title.toLowerCase().includes(search) ||
      chapter.description.toLowerCase().includes(search)
    );
  });

  return (
    <div className="min-h-screen bg-white text-gray-900">
      <Header />
      <div className="pt-32 pb-20 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <span className="text-[#E31E24] text-sm font-bold tracking-[0.3em] mb-4 block">
              TECHNICAL REFERENCE
            </span>
            <h1 className="text-4xl md:text-5xl font-bold text-[#E31E24] mb-4">
              ATA 100 CHAPTER INDEX
            </h1>
            <p className="text-gray-600 text-lg max-w-3xl mx-auto">
              Complete breakdown of aircraft maintenance standards according to the Air Transport Association specification system.
            </p>
          </div>

          <div className="mb-8 sticky top-24 z-30 bg-white py-4 border-y-2 border-gray-200">
            <div className="relative max-w-2xl mx-auto">
              <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400" size={20} />
              <input
                type="text"
                placeholder="Search by ATA Number or Title..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-12 pr-4 py-3 border-2 border-gray-300 focus:border-[#E31E24] focus:outline-none text-gray-900 font-mono"
              />
            </div>
            {searchTerm && (
              <p className="text-center mt-3 text-sm text-gray-600">
                Found {filteredChapters.length} result{filteredChapters.length !== 1 ? 's' : ''}
              </p>
            )}
          </div>

          <div className="bg-white border-2 border-gray-200 overflow-hidden shadow-sm">
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead className="bg-gradient-to-r from-gray-50 to-white border-b-2 border-gray-300">
                  <tr>
                    <th className="px-4 py-4 text-left text-xs font-bold text-gray-900 uppercase tracking-wider border-r border-gray-200 w-24">
                      <span className="font-mono">ATA</span>
                    </th>
                    <th className="px-4 py-4 text-left text-xs font-bold text-gray-900 uppercase tracking-wider border-r border-gray-200 w-24">
                      <span className="font-mono">SEC</span>
                    </th>
                    <th className="px-4 py-4 text-left text-xs font-bold text-gray-900 uppercase tracking-wider border-r border-gray-200">
                      TITLE
                    </th>
                    <th className="px-4 py-4 text-left text-xs font-bold text-gray-900 uppercase tracking-wider">
                      DESCRIPTION
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-200">
                  {filteredChapters.length === 0 ? (
                    <tr>
                      <td colSpan={4} className="px-4 py-12 text-center text-gray-500">
                        No results found for "{searchTerm}"
                      </td>
                    </tr>
                  ) : (
                    filteredChapters.map((chapter, index) => (
                      <tr
                        key={index}
                        className="hover:bg-gray-50 transition-colors"
                      >
                        <td className="px-4 py-3 border-r border-gray-200">
                          <span className="font-mono text-sm font-semibold text-gray-900">
                            {chapter.chap}
                          </span>
                        </td>
                        <td className="px-4 py-3 border-r border-gray-200">
                          <span className="font-mono text-sm font-semibold text-gray-900">
                            {chapter.sec}
                          </span>
                        </td>
                        <td className="px-4 py-3 border-r border-gray-200">
                          <span className="text-sm font-semibold text-gray-900">
                            {chapter.title}
                          </span>
                        </td>
                        <td className="px-4 py-3">
                          <span className="text-sm text-gray-600 leading-relaxed">
                            {chapter.description || '-'}
                          </span>
                        </td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>
          </div>

          <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="bg-gradient-to-br from-gray-50 to-white border-2 border-gray-200 p-6 shadow-sm">
              <div className="text-3xl font-bold text-[#E31E24] mb-2">{ataChapters.length}</div>
              <div className="text-sm text-gray-600">Total ATA Specifications</div>
            </div>

            <div className="bg-gradient-to-br from-gray-50 to-white border-2 border-gray-200 p-6 shadow-sm">
              <div className="text-3xl font-bold text-[#E31E24] mb-2">100%</div>
              <div className="text-sm text-gray-600">Standards Coverage</div>
            </div>

            <div className="bg-gradient-to-br from-gray-50 to-white border-2 border-gray-200 p-6 shadow-sm">
              <div className="text-3xl font-bold text-[#E31E24] mb-2">24/7</div>
              <div className="text-sm text-gray-600">Technical Support</div>
            </div>
          </div>

          <div className="mt-12 bg-gradient-to-r from-red-50 to-white border-l-4 border-[#E31E24] p-8 shadow-sm">
            <h3 className="text-xl font-bold text-gray-900 mb-3">About ATA 100</h3>
            <p className="text-gray-700 leading-relaxed">
              The ATA 100 specification provides a standardized system for organizing technical documentation and maintenance procedures across the aviation industry. AEROGT utilizes this comprehensive framework to ensure precision tooling and ground support equipment are manufactured to exact aeronautical standards, facilitating seamless integration with existing maintenance operations.
            </p>
          </div>
        </div>
      </div>
      <Footer />
      <WhatsAppButton />
    </div>
  );
}
