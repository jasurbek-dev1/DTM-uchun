import { useState } from 'react';
import { Search, Trophy, Calendar, CheckCircle, XCircle } from 'lucide-react';
import { storage, TestResult } from '../utils/storage';

export const ResultsSection = () => {
  const [searchCode, setSearchCode] = useState('');
  const [results, setResults] = useState<TestResult[]>([]);
  const [searched, setSearched] = useState(false);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchCode.trim()) {
      const foundResults = storage.getResultsByCode(searchCode.trim().toUpperCase());
      setResults(foundResults);
      setSearched(true);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 py-8 px-4">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-12">
          <div className="inline-block bg-green-100 p-4 rounded-full mb-4">
            <Trophy className="h-12 w-12 text-green-600" />
          </div>
          <h1 className="text-4xl font-bold text-gray-800 mb-4">Test Natijalari</h1>
          <p className="text-gray-600 max-w-2xl mx-auto text-lg">
            O'z kodingizni kiriting va test natijalaringiz hamda ishlash tarixingizni ko‘ring
          </p>
        </div>

        <div className="bg-white rounded-xl shadow-md p-8 mb-8">
          <form onSubmit={handleSearch} className="flex flex-col sm:flex-row gap-4">
            <div className="flex-1">
              <label htmlFor="code" className="block text-sm font-medium text-gray-700 mb-2">
                Kodni kiriting
              </label>
              <input
                type="text"
                id="code"
                value={searchCode}
                onChange={(e) => setSearchCode(e.target.value.toUpperCase())}
                placeholder="OLYMP-XXXXX"
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent outline-none transition text-base font-mono"
                required
              />
            </div>
            <div className="sm:self-end">
              <button
                type="submit"
                className="w-full sm:w-auto bg-green-600 text-white py-3 px-8 rounded-lg hover:bg-green-700 transition-colors flex items-center justify-center space-x-2 font-medium"
              >
                <Search className="h-5 w-5" />
                <span>Qidirish</span>
              </button>
            </div>
          </form>
        </div>

        {searched && (
          <div>
            {results.length === 0 ? (
              <div className="bg-white rounded-xl shadow-md p-12 text-center">
                <XCircle className="h-16 w-16 text-gray-400 mx-auto mb-4" />
                <h3 className="text-xl font-semibold text-gray-800 mb-2">Natija topilmadi</h3>
                <p className="text-gray-600">
                  {searchCode} kodi uchun test natijalari topilmadi
                </p>
                <p className="text-gray-500 mt-2 text-sm">
                  Kodni tekshirib qayta urinib ko‘ring
                </p>
              </div>
            ) : (
              <div>
                <div className="bg-white rounded-xl shadow-md p-6 mb-6">
                  <h3 className="text-xl font-semibold text-gray-800 mb-2">Talaba Ma’lumotlari</h3>
                  <p className="text-gray-600">
                    <span className="font-medium">Ismi:</span> {results[0].userName}
                  </p>
                  <p className="text-gray-600">
                    <span className="font-medium">Kod:</span>{' '}
                    <span className="font-mono font-bold text-green-600">{results[0].userCode}</span>
                  </p>
                </div>

                <div className="space-y-4">
                  {results.map((result) => {
                    const test = storage.getTestById(result.testId);
                    const percentage = test
                      ? Math.round((result.score / test.questions.length) * 100)
                      : 0;

                    return (
                      <div
                        key={result.id}
                        className="bg-white rounded-xl shadow-md overflow-hidden hover:shadow-lg transition-shadow"
                      >
                        <div className="bg-gradient-to-r from-green-500 to-green-600 p-6 text-white">
                          <div className="flex justify-between items-start">
                            <div>
                              <h3 className="text-xl font-bold mb-2">{test?.title || 'Test'}</h3>
                              <div className="flex items-center text-green-50">
                                <Calendar className="h-4 w-4 mr-2" />
                                <span className="text-sm">
                                  {new Date(result.completedAt).toLocaleDateString('uz-UZ', {
                                    year: 'numeric',
                                    month: 'long',
                                    day: 'numeric',
                                    hour: '2-digit',
                                    minute: '2-digit',
                                  })}
                                </span>
                              </div>
                            </div>
                            <div className="text-right">
                              <div className="text-4xl font-bold">{percentage}%</div>
                              <div className="text-green-100 text-sm">Ball</div>
                            </div>
                          </div>
                        </div>

                        <div className="p-6">
                          <div className="grid grid-cols-2 gap-4 mb-4">
                            <div className="flex items-center space-x-3">
                              <div className="bg-green-100 p-2 rounded-lg">
                                <CheckCircle className="h-6 w-6 text-green-600" />
                              </div>
                              <div>
                                <p className="text-2xl font-bold text-gray-800">{result.score}</p>
                                <p className="text-sm text-gray-600">To‘g‘ri javoblar</p>
                              </div>
                            </div>
                            <div className="flex items-center space-x-3">
                              <div className="bg-red-100 p-2 rounded-lg">
                                <XCircle className="h-6 w-6 text-red-600" />
                              </div>
                              <div>
                                <p className="text-2xl font-bold text-gray-800">
                                  {test ? test.questions.length - result.score : 0}
                                </p>
                                <p className="text-sm text-gray-600">Noto‘g‘ri javoblar</p>
                              </div>
                            </div>
                          </div>

                          <div className="bg-gray-50 rounded-lg p-4">
                            <p className="text-sm text-gray-700 font-medium mb-2">Natijalar</p>
                            <div className="w-full bg-gray-200 rounded-full h-3">
                              <div
                                className={`h-3 rounded-full transition-all ${
                                  percentage >= 80
                                    ? 'bg-green-500'
                                    : percentage >= 60
                                    ? 'bg-yellow-500'
                                    : 'bg-red-500'
                                }`}
                                style={{ width: `${percentage}%` }}
                              />
                            </div>
                            <p className="text-xs text-gray-600 mt-2">
                              {percentage >= 80
                                ? 'Ajoyib ish!'
                                : percentage >= 60
                                ? 'Yaxshi, davom eting!'
                                : 'Ko‘proq o‘rganing va qayta urinib ko‘ring!'}
                            </p>
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
};
