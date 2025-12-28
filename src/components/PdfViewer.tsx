interface PdfViewerProps {
    url: string;
}

export default function PdfViewer({ url }: PdfViewerProps) {
    // Using Google Docs Viewer for better compatibility with various PDF sources including GitHub raw
    const viewerUrl = `https://docs.google.com/gview?url=${encodeURIComponent(url)}&embedded=true`;

    return (
        <div className="w-full h-full bg-gray-100 rounded-xl overflow-hidden shadow-inner border border-gray-200">
            <iframe
                src={viewerUrl}
                className="w-full h-full min-h-[600px]"
                frameBorder="0"
                allowFullScreen
                title="PDF Viewer"
            />
        </div>
    );
}
