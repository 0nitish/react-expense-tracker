interface ImageViewerProps {
    image: string;
    altAcc: string;
    onClose: () => void;
}

export default function ImageViewer({ image, altAcc, onClose }: ImageViewerProps) {
    return (
        <div
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4"
            onClick={onClose}
        >
            <div
                className="relative w-[70svw] h-[80svh] flex items-center justify-center"
                onClick={(e) => e.stopPropagation()}
            >
                <button
                    onClick={onClose}
                    aria-label="Close image viewer"
                    className="absolute -top-10 right-0 flex h-8 w-8 items-center justify-center rounded-full bg-white/10 text-white hover:bg-white/25 transition"
                >
                    ✕
                </button>

                <img
                    className="max-h-full max-w-full object-contain"
                    src={image}
                    alt={altAcc}
                />
            </div>
        </div>
    );
}
