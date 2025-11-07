import { useEffect, useState } from 'react';
import { Video, Calendar, Radio } from 'lucide-react';
import { Course, storage } from '../utils/storage';

export const CoursesSection = () => {
  const [courses, setCourses] = useState<Course[]>([]);

  useEffect(() => {
    setCourses(storage.getCourses());
  }, []);

  return (
    <div className="min-h-screen bg-gray-50 py-8 px-4">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-12">
          <div className="inline-block bg-green-100 p-4 rounded-full mb-4">
            <Video className="h-12 w-12 text-green-600" />
          </div>
          <h1 className="text-4xl font-bold text-gray-800 mb-4">Kurslar & Treninglar</h1>
          <p className="text-gray-600 max-w-2xl mx-auto text-lg">
            Tajribali ustozlardan o‘rganing, bizning kurslar va jonli darslar bilan bilimlaringizni oshiring
          </p>
        </div>

        {courses.length === 0 ? (
          <div className="bg-white rounded-xl shadow-md p-12 text-center">
            <p className="text-gray-500 text-lg">Hozircha kurslar mavjud emas.</p>
            <p className="text-gray-400 mt-2">Yangi kontent uchun keyinroq qayta tekshiring.</p>
          </div>
        ) : (
          <div className="grid gap-8 md:grid-cols-2">
            {courses.map((course) => (
              <div
                key={course.id}
                className="bg-white rounded-xl shadow-md overflow-hidden hover:shadow-xl transition-shadow"
              >
                {course.videoUrl && (
                  <div className="aspect-video bg-gray-900">
                    <iframe
                      src={course.videoUrl}
                      className="w-full h-full"
                      allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                      allowFullScreen
                    ></iframe>
                  </div>
                )}

                <div className="p-6">
                  <div className="flex items-center justify-between mb-3">
                    <h3 className="text-2xl font-bold text-gray-800">{course.title}</h3>
                    {course.isLive && (
                      <span className="flex items-center space-x-1 px-3 py-1 bg-red-100 text-red-700 rounded-full text-sm font-medium">
                        <Radio className="h-3 w-3" />
                        <span>Jonli</span>
                      </span>
                    )}
                  </div>

                  <p className="text-gray-600 mb-4 leading-relaxed">{course.description}</p>

                  {course.schedule && (
                    <div className="flex items-center text-gray-700 bg-gray-50 p-3 rounded-lg">
                      <Calendar className="h-5 w-5 mr-2 text-green-600" />
                      <span className="text-sm font-medium">{course.schedule}</span>
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>
        )}

        <div className="mt-12 bg-white rounded-xl shadow-md p-8">
          <h2 className="text-2xl font-bold text-gray-800 mb-6">Nima uchun bizning kurslarimizni tanlashadi?</h2>
          <div className="grid md:grid-cols-3 gap-6">
            <div className="text-center">
              <div className="bg-green-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <Video className="h-8 w-8 text-green-600" />
              </div>
              <h3 className="font-semibold text-gray-800 mb-2">Tajribali Ustozlar</h3>
              <p className="text-gray-600 text-sm">
                Tajribali o‘qituvchilardan o‘rganing, ular o‘z sohasida muvaffaqiyatli
              </p>
            </div>

            <div className="text-center">
              <div className="bg-green-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <Radio className="h-8 w-8 text-green-600" />
              </div>
              <h3 className="font-semibold text-gray-800 mb-2">Jonli Darslar</h3>
              <p className="text-gray-600 text-sm">
                Jonli darslarda ustozlar bilan real vaqt rejimida muloqot qiling
              </p>
            </div>

            <div className="text-center">
              <div className="bg-green-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <Calendar className="h-8 w-8 text-green-600" />
              </div>
              <h3 className="font-semibold text-gray-800 mb-2">Moslashuvchan Jadval</h3>
              <p className="text-gray-600 text-sm">
                O‘zingizga qulay vaqtda, yozib olingan va jonli darslar bilan o‘rganing
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
