import { useState, useEffect } from 'react';
import { Lock, Plus, Edit, Trash2, Save, X } from 'lucide-react';
import { Test, Question, storage } from '../utils/storage';

const ADMIN_PASSWORD = 'MS1996tEsT';

export const AdminSection = () => {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [password, setPassword] = useState('');
  const [tests, setTests] = useState<Test[]>([]);
  const [editingTest, setEditingTest] = useState<Test | null>(null);
  const [showTestForm, setShowTestForm] = useState(false);

  useEffect(() => {
    if (isAuthenticated) loadTests();
  }, [isAuthenticated]);

  const loadTests = () => setTests(storage.getTests());

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (password === ADMIN_PASSWORD) setIsAuthenticated(true);
    else alert('Noto‘g‘ri parol');
  };

  const handleCreateTest = () => {
    const newTest: Test = {
      id: Date.now().toString(),
      title: '',
      description: '',
      timeLimitMinutes: 60,
      isActive: true,
      questions: [],
      createdAt: new Date().toISOString(),
    };
    setEditingTest(newTest);
    setShowTestForm(true);
  };

  const handleSaveTest = () => {
    if (editingTest) {
      storage.saveTest(editingTest);
      loadTests();
      setEditingTest(null);
      setShowTestForm(false);
    }
  };

  const handleDeleteTest = (testId: string) => {
    if (confirm('Testni o‘chirmoqchimisiz?')) {
      storage.deleteTest(testId);
      loadTests();
    }
  };

  const addQuestion = () => {
    if (!editingTest) return;
    const newQuestion: Question = {
      id: `q${Date.now()}`,
      questionText: '',
      subject: 'math',
      isMandatory: false,
      options: ['', '', '', ''],
      correctAnswer: 0,
      orderNumber: editingTest.questions.length + 1,
    };
    setEditingTest({ ...editingTest, questions: [...editingTest.questions, newQuestion] });
  };

  const updateQuestion = (index: number, updates: Partial<Question>) => {
    if (!editingTest) return;
    const questions = [...editingTest.questions];
    questions[index] = { ...questions[index], ...updates };
    setEditingTest({ ...editingTest, questions });
  };

  const deleteQuestion = (index: number) => {
    if (!editingTest) return;
    const questions = editingTest.questions.filter((_, i) => i !== index);
    setEditingTest({ ...editingTest, questions });
  };

  if (!isAuthenticated) {
    return (
      <div className="min-h-screen bg-gray-50 py-8 px-4 flex items-center justify-center">
        <div className="max-w-md w-full bg-white rounded-xl shadow-lg p-8">
          <div className="flex flex-col items-center mb-8">
            <div className="bg-green-100 p-4 rounded-full mb-4">
              <Lock className="h-12 w-12 text-green-600" />
            </div>
            <h1 className="text-3xl font-bold text-gray-800">Admin Kirish</h1>
            <p className="text-gray-600 mt-2 text-center">
              Testlarni boshqarish uchun admin parolni kiriting
            </p>
          </div>
          <form onSubmit={handleLogin} className="space-y-5">
            <div>
              <label htmlFor="password" className="block text-sm font-medium text-gray-700 mb-2">
                Parol
              </label>
              <input
                type="password"
                id="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent outline-none transition text-base"
                placeholder="Parolni kiriting"
                required
              />
            </div>
            <button
              type="submit"
              className="w-full bg-green-600 text-white py-3 px-6 rounded-lg hover:bg-green-700 transition-colors font-medium"
            >
              Kirish
            </button>
          </form>
        </div>
      </div>
    );
  }

  if (showTestForm && editingTest) {
    return (
      <div className="min-h-screen bg-gray-50 py-8 px-4">
        <div className="max-w-4xl mx-auto">
          <div className="bg-white rounded-xl shadow-lg p-8">
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-2xl font-bold text-gray-800">
                {editingTest.id ? 'Testni Tahrirlash' : 'Yangi Test Yaratish'}
              </h2>
              <button
                onClick={() => {
                  setShowTestForm(false);
                  setEditingTest(null);
                }}
                className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
              >
                <X className="h-6 w-6 text-gray-600" />
              </button>
            </div>

            <div className="space-y-6">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Test Nomi</label>
                <input
                  type="text"
                  value={editingTest.title}
                  onChange={(e) => setEditingTest({ ...editingTest, title: e.target.value })}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent outline-none"
                  placeholder="Test nomini kiriting"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Tavsif</label>
                <textarea
                  value={editingTest.description}
                  onChange={(e) => setEditingTest({ ...editingTest, description: e.target.value })}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent outline-none resize-none"
                  rows={3}
                  placeholder="Test tavsifini kiriting"
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Vaqt (daqiqa)</label>
                  <input
                    type="number"
                    value={editingTest.timeLimitMinutes}
                    onChange={(e) =>
                      setEditingTest({ ...editingTest, timeLimitMinutes: parseInt(e.target.value) })
                    }
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent outline-none"
                    min="1"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Holat</label>
                  <select
                    value={editingTest.isActive ? 'active' : 'inactive'}
                    onChange={(e) =>
                      setEditingTest({ ...editingTest, isActive: e.target.value === 'active' })
                    }
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent outline-none"
                  >
                    <option value="active">Faol</option>
                    <option value="inactive">Nofaol</option>
                  </select>
                </div>
              </div>

              {/* Savollar bo‘limi */}
              <div className="border-t pt-6">
                <div className="flex justify-between items-center mb-4">
                  <h3 className="text-xl font-semibold text-gray-800">Savollar</h3>
                  <button
                    onClick={addQuestion}
                    className="flex items-center space-x-2 px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors"
                  >
                    <Plus className="h-4 w-4" />
                    <span>Savol Qo‘shish</span>
                  </button>
                </div>

                <div className="space-y-6">
                  {editingTest.questions.map((question, qIndex) => (
                    <div key={question.id} className="bg-gray-50 p-6 rounded-lg">
                      <div className="flex justify-between items-start mb-4">
                        <h4 className="font-semibold text-gray-700">Savol {qIndex + 1}</h4>
                        <button
                          onClick={() => deleteQuestion(qIndex)}
                          className="p-1 hover:bg-gray-200 rounded transition-colors"
                        >
                          <Trash2 className="h-4 w-4 text-red-600" />
                        </button>
                      </div>

                      <div className="space-y-4">
                        <input
                          type="text"
                          value={question.questionText}
                          onChange={(e) =>
                            updateQuestion(qIndex, { questionText: e.target.value })
                          }
                          className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 outline-none"
                          placeholder="Savol matni"
                        />

                        <div className="grid grid-cols-2 gap-4">
                          <select
                            value={question.subject}
                            onChange={(e) =>
                              updateQuestion(qIndex, { subject: e.target.value as Question['subject'] })
                            }
                            className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 outline-none"
                          >
                            <option value="math">Matematika</option>
                            <option value="history">Tarix</option>
                            <option value="native_language">Ona Tili</option>
                            <option value="english">Ingliz Tili</option>
                            <option value="physics">Fizika</option>
                          </select>

                          <input
                            type="text"
                            value={question.imageUrl || ''}
                            onChange={(e) => updateQuestion(qIndex, { imageUrl: e.target.value })}
                            className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 outline-none"
                            placeholder="Rasm URL (ixtiyoriy)"
                          />
                        </div>

                        <div className="space-y-2">
                          <p className="text-sm font-medium text-gray-700">Variantlar</p>
                          {question.options.map((option, oIndex) => (
                            <div key={oIndex} className="flex items-center space-x-2">
                              <input
                                type="radio"
                                checked={question.correctAnswer === oIndex}
                                onChange={() => updateQuestion(qIndex, { correctAnswer: oIndex })}
                                className="text-green-600"
                              />
                              <input
                                type="text"
                                value={option}
                                onChange={(e) => {
                                  const options = [...question.options];
                                  options[oIndex] = e.target.value;
                                  updateQuestion(qIndex, { options });
                                }}
                                className="flex-1 px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 outline-none"
                                placeholder={`Variant ${oIndex + 1}`}
                              />
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="flex justify-end space-x-4 pt-6 border-t">
                <button
                  onClick={() => {
                    setShowTestForm(false);
                    setEditingTest(null);
                  }}
                  className="px-6 py-3 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors"
                >
                  Bekor qilish
                </button>
                <button
                  onClick={handleSaveTest}
                  className="flex items-center space-x-2 px-6 py-3 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors"
                >
                  <Save className="h-4 w-4" />
                  <span>Testni Saqlash</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 py-8 px-4">
      <div className="max-w-6xl mx-auto">
        <div className="flex justify-between items-center mb-8">
          <h1 className="text-3xl font-bold text-gray-800">Admin Paneli</h1>
          <button
            onClick={handleCreateTest}
            className="flex items-center space-x-2 px-6 py-3 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors"
          >
            <Plus className="h-5 w-5" />
            <span>Test Yaratish</span>
          </button>
        </div>

        <div className="grid gap-6">
          {tests.map((test) => (
            <div key={test.id} className="bg-white rounded-xl shadow-md p-6">
              <div className="flex justify-between items-start">
                <div className="flex-1">
                  <div className="flex items-center space-x-3 mb-2">
                    <h3 className="text-xl font-bold text-gray-800">{test.title}</h3>
                    <span
                      className={`px-3 py-1 rounded-full text-xs font-medium ${
                        test.isActive ? 'bg-green-100 text-green-700' : 'bg-gray-100 text-gray-600'
                      }`}
                    >
                      {test.isActive ? 'Faol' : 'Nofaol'}
                    </span>
                  </div>
                  <p className="text-gray-600 mb-2">{test.description}</p>
                  <div className="flex space-x-4 text-sm text-gray-500">
                    <span>{test.timeLimitMinutes} daqiqa</span>
                    <span>{test.questions.length} savol</span>
                  </div>
                </div>

                <div className="flex space-x-2">
                  <button
                    onClick={() => {
                      setEditingTest(test);
                      setShowTestForm(true);
                    }}
                    className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
                  >
                    <Edit className="h-5 w-5 text-gray-600" />
                  </button>
                  <button
                    onClick={() => handleDeleteTest(test.id)}
                    className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
                  >
                    <Trash2 className="h-5 w-5 text-red-600" />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {tests.length === 0 && (
          <div className="bg-white rounded-xl shadow-md p-12 text-center">
            <p className="text-gray-500 text-lg">Hali testlar yaratilmadi.</p>
            <p className="text-gray-400 mt-2">Birinchi testni qo‘shish uchun "Test Yaratish" tugmasini bosing.</p>
          </div>
        )}
      </div>
    </div>
  );
};
