import { useState, useEffect } from 'react';
import { BookOpen, Clock, Play, CheckCircle } from 'lucide-react';
import { Test, storage } from '../utils/storage';
import { TestTaking } from './TestTaking';

export const TestsSection = () => {
  const [tests, setTests] = useState<Test[]>([]);
  const [activeTest, setActiveTest] = useState<Test | null>(null);

  useEffect(() => {
    setTests(storage.getTests().filter((t) => t.isActive));
  }, []);

  if (activeTest) {
    return <TestTaking test={activeTest} onComplete={() => setActiveTest(null)} />;
  }

  return (
    <div className="min-h-screen bg-gray-50 py-8 px-4">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-12">
          <div className="inline-block bg-green-100 p-4 rounded-full mb-4">
            <BookOpen className="h-12 w-12 text-green-600" />
          </div>
          <h1 className="text-4xl font-bold text-gray-800 mb-4">DTM Testlari</h1>
          <p className="text-gray-600 max-w-2xl mx-auto text-lg">
            Imtihonlarga tayyorgarlik uchun DTM uslubidagi testlar bilan mashq qiling. Har bir test majburiy fanlar
            (Matematika, Tarix, Ona tili) va o‘z tanlovingiz bo‘yicha qo‘shimcha fanlarni o‘z ichiga oladi.
          </p>
        </div>

        {tests.length === 0 ? (
          <div className="bg-white rounded-xl shadow-md p-12 text-center">
            <p className="text-gray-500 text-lg">Hozircha faol testlar mavjud emas.</p>
            <p className="text-gray-400 mt-2">Keyinroq qayta tekshiring yoki administrator bilan bog‘laning.</p>
          </div>
        ) : (
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {tests.map((test) => (
              <div
                key={test.id}
                className="bg-white rounded-xl shadow-md hover:shadow-xl transition-shadow overflow-hidden"
              >
                <div className="bg-gradient-to-r from-green-500 to-green-600 p-6">
                  <h3 className="text-xl font-bold text-white mb-2">{test.title}</h3>
                  <div className="flex items-center text-green-50">
                    <Clock className="h-4 w-4 mr-2" />
                    <span className="text-sm">{test.timeLimitMinutes} daqiqa</span>
                  </div>
                </div>

                <div className="p-6">
                  <p className="text-gray-600 mb-6 leading-relaxed">{test.description}</p>

                  <div className="space-y-3 mb-6">
                    <div className="flex items-start">
                      <CheckCircle className="h-5 w-5 text-green-600 mr-2 mt-0.5 flex-shrink-0" />
                      <div>
                        <p className="text-sm font-medium text-gray-800">Majburiy fanlar</p>
                        <p className="text-xs text-gray-600">Matematika, Tarix, Ona tili</p>
                      </div>
                    </div>
                    <div className="flex items-start">
                      <CheckCircle className="h-5 w-5 text-green-600 mr-2 mt-0.5 flex-shrink-0" />
                      <div>
                        <p className="text-sm font-medium text-gray-800">2 qo‘shimcha fan tanlang</p>
                        <p className="text-xs text-gray-600">Matematika, Ingliz tili, Fizika</p>
                      </div>
                    </div>
                    <div className="flex items-start">
                      <CheckCircle className="h-5 w-5 text-green-600 mr-2 mt-0.5 flex-shrink-0" />
                      <div>
                        <p className="text-sm font-medium text-gray-800">Savollar soni</p>
                        <p className="text-xs text-gray-600">{test.questions.length} savol</p>
                      </div>
                    </div>
                  </div>

                  <button
                    onClick={() => setActiveTest(test)}
                    className="w-full bg-green-600 text-white py-3 px-6 rounded-lg hover:bg-green-700 transition-colors flex items-center justify-center space-x-2 font-medium"
                  >
                    <Play className="h-5 w-5" />
                    <span>Testni boshlash</span>
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};
