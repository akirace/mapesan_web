import Link from 'next/link';
import { PlayCircle, FileText, Clock, ArrowRight } from 'lucide-react';
import { Lesson } from '@/data/lessons';

interface LessonCardProps {
    lesson: Lesson;
}

export default function LessonCard({ lesson }: LessonCardProps) {
    const isVideo = lesson.jenis_file === 'video';

    return (
        <div className="group bg-gray-100 rounded-2xl overflow-hidden border border-gray-200 hover:shadow-xl transition-all duration-300 hover:-translate-y-1">
            <div className="relative aspect-video overflow-hidden bg-gray-100">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                    src={lesson.z_linkgambar}
                    alt={lesson.judul_pelajaran}
                    className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-4">
                    <span className="text-white text-sm font-medium px-3 py-1 bg-blue-600 rounded-full">
                        {isVideo ? 'Video Pembelajaran' : 'Materi PDF'}
                    </span>
                </div>
                <div className="absolute top-4 right-4 bg-white/90 backdrop-blur-sm p-2 rounded-full shadow-sm">
                    {isVideo ? (
                        <PlayCircle className="w-5 h-5 text-red-500" />
                    ) : (
                        <FileText className="w-5 h-5 text-blue-500" />
                    )}
                </div>
            </div>

            <div className="p-6">
                <div className="flex items-center gap-2 text-xs font-medium text-gray-500 mb-3">
                    <Clock className="w-3 h-3" />
                    <span>{lesson.jumlah_slide}</span>
                </div>

                <h3 className="text-lg font-bold text-gray-900 mb-2 line-clamp-2 group-hover:text-blue-600 transition-colors">
                    {lesson.judul_pelajaran}
                </h3>

                <p className="text-sm text-gray-500 mb-4 line-clamp-2">
                    {lesson.deskripsi_pelajaran}
                </p>

                <Link
                    href={`/lesson/${lesson.id_soal}`}
                    className="inline-flex items-center text-sm font-semibold text-blue-600 hover:text-blue-700 transition-colors"
                >
                    Mulai Belajar
                    <ArrowRight className="w-4 h-4 ml-1 group-hover:translate-x-1 transition-transform" />
                </Link>
            </div>
        </div>
    );
}
