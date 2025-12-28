import { lessons } from "@/data/lessons";
import LessonCard from "@/components/LessonCard";

export default function Home() {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="text-center mb-16">
        <h1 className="text-4xl md:text-5xl font-extrabold text-gray-900 mb-4 tracking-tight">
          Selamat Datang di <span className="text-blue-600">MAPESAN</span>
        </h1>
        <p className="text-lg text-gray-600 max-w-2xl mx-auto">
          Media Pembelajaran Pencegahan Kekerasan Seksual Anak.
          Mari bersama-sama lindungi anak-anak kita dengan edukasi yang tepat.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {lessons.map((lesson) => (
          <LessonCard key={lesson.id_soal} lesson={lesson} />
        ))}
      </div>
    </div>
  );
}
