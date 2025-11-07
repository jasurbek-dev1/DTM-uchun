import { GraduationCap, Target, Award, Users } from 'lucide-react';

export const AboutSection = () => {
  return (
    <section className="bg-gray-50 py-12 px-4">
      <div className="max-w-6xl mx-auto space-y-16">

        {/* Sarlavha */}
        <header className="text-center space-y-4">
          <div className="inline-flex items-center justify-center bg-green-100 rounded-full p-4">
            <GraduationCap className="h-12 w-12 text-green-600" />
          </div>
          <h1 className="text-4xl font-bold text-gray-800">Olimpiada Haqida</h1>
          <p className="text-gray-600 text-lg max-w-2xl mx-auto">
            Talabalarni sifatli ta'lim va mukammal test tayyorlash orqali orzulariga erishishga yordam beramiz.
          </p>
        </header>

        {/* Missiya */}
        <div className="bg-white rounded-xl shadow-md p-8">
          <h2 className="text-2xl font-bold text-gray-800 mb-4">Bizning Missiyamiz</h2>
          <p className="text-gray-600 text-lg leading-relaxed mb-4">
            Har bir talaba sifatli ta'lim resurslariga ega bo‘lishi kerak, deb hisoblaymiz.
            Platformamiz DTM testlariga tayyorlanishga yordam beradi, amaliy testlar, ekspert maslahatlar va natijalarni kuzatish bilan.
          </p>
          <p className="text-gray-600 text-lg leading-relaxed">
            Zamonaviy texnologiyalarni isbotlangan o‘qitish metodlari bilan birlashtirib, barcha talabalar uchun samarali va qiziqarli o‘quv tajribasini yaratamiz.
          </p>
        </div>

        {/* Ko‘rish, Qiymatlar, Hamjamiyat */}
        <div className="grid md:grid-cols-3 gap-8">
          {[
            { icon: Target, title: "Bizning Ko‘rishimiz", text: "DTM testlariga tayyorlash bo‘yicha yetakchi platforma bo‘lish, talabalarni muvaffaqiyatga yetaklash." },
            { icon: Award, title: "Bizning Qiymatlarimiz", text: "Ta'limda mukammallik, hamma uchun imkoniyat, doimiy takomillashish va talabalar muvaffaqiyatiga sadoqat." },
            { icon: Users, title: "Bizning Hamjamiyatimiz", text: "Olimpiadaga ishonadigan minglab talabalar bilan birga o‘rganing, rivojlaning va muvaffaqiyatga erishing." },
          ].map((item, idx) => (
            <div key={idx} className="bg-white rounded-xl shadow-md p-6 text-center">
              <div className="bg-green-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <item.icon className="h-8 w-8 text-green-600" />
              </div>
              <h3 className="text-xl font-bold text-gray-800 mb-2">{item.title}</h3>
              <p className="text-gray-600">{item.text}</p>
            </div>
          ))}
        </div>

        {/* Nima uchun Olimpiadani tanlaydilar */}
        <div className="bg-gradient-to-r from-green-500 to-green-600 text-white rounded-xl shadow-md p-8">
          <h2 className="text-2xl font-bold mb-6">Nima uchun talabalar Olimpiadani tanlaydi</h2>
          <div className="grid md:grid-cols-2 gap-6">
            {[
              { title: "Testlar To‘liq Qamrov", text: "Matematika, Tarix, Ona Tili, Ingliz Tili va Fizika fanlarida testlar." },
              { title: "Natijalar Darhol", text: "Natijalarni tezkor ko‘rish va rivojlanish kuzatuvi." },
              { title: "Mutaxassis Darslar", text: "Tajriba o‘qituvchilardan video darslar va jonli mashg‘ulotlar." },
              { title: "Mobilga Mos Platforma", text: "Har joyda, har vaqt o‘rganish uchun moslashuvchan dizayn." },
            ].map((item, idx) => (
              <div key={idx}>
                <h3 className="font-semibold mb-2 text-green-50">{item.title}</h3>
                <p className="text-green-50 text-sm">{item.text}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Harakatga chaqirish */}
        <div className="bg-white rounded-xl shadow-md p-8 text-center">
          <h2 className="text-2xl font-bold text-gray-800 mb-4">Bugun Qo‘shiling</h2>
          <p className="text-gray-600 mb-6 max-w-2xl mx-auto">
            Olimpiadaga qo‘shiling va akademik maqsadlaringizga birinchi qadamni qo‘ying.
            Platformamiz test tayyorlashni oson va samarali qiladi.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href="https://t.me/olympiad_uz"
              target="_blank"
              rel="noopener noreferrer"
              className="px-8 py-3 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors font-medium"
            >
              Telegramga Qo‘shiling
            </a>
            <button className="px-8 py-3 border-2 border-green-600 text-green-600 rounded-lg hover:bg-green-50 transition-colors font-medium">
              Qo‘llab-quvvatlash
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};
