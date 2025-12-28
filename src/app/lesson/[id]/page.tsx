import { lessons } from "@/data/lessons";
import PdfViewer from "@/components/PdfViewer";
import VideoPlayer from "@/components/VideoPlayer";
import { notFound } from "next/navigation";
import Link from "next/link";
import { ArrowLeft, Calendar, FileText, PlayCircle } from "lucide-react";

interface PageProps {
    params: Promise<{ id: string }>;
}

export async function generateStaticParams() {
    return lessons.map((lesson) => ({
        id: lesson.id_soal,
    }));
}

export default async function LessonPage({ params }: PageProps) {
    const { id } = await params;
    const lesson = lessons.find((l) => l.id_soal === id);

    if (!lesson) {
        notFound();
    }

    const isVideo = lesson.jenis_file === 'video';

    return (
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
            <Link
                href="/"
                className="inline-flex items-center text-gray-500 hover:text-blue-600 mb-8 transition-colors"
            >
                <ArrowLeft className="w-4 h-4 mr-2" />
                Kembali ke Daftar Materi
            </Link>

            <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
                <div className="p-8 border-b border-gray-100">
                    <div className="flex items-center gap-2 text-sm font-medium text-blue-600 mb-3">
                        {isVideo ? <PlayCircle className="w-4 h-4" /> : <FileText className="w-4 h-4" />}
                        <span>{isVideo ? 'Video Pembelajaran' : 'Materi PDF'}</span>
                        <span className="text-gray-300">•</span>
                        <span className="text-gray-500">{lesson.jumlah_slide}</span>
                    </div>

                    <h1 className="text-3xl font-bold text-gray-900 mb-4">
                        {lesson.judul_pelajaran}
                    </h1>

                    <p className="text-gray-600 text-lg">
                        {lesson.deskripsi_pelajaran}
                    </p>
                </div>

                <div className="p-8 bg-gray-50">
                    {isVideo ? (
                        <VideoPlayer videoId={lesson.link_file} />
                    ) : (
                        <PdfViewer url={lesson.link_file} />
                    )}
                </div>
            </div>
        </div>
    );
}
