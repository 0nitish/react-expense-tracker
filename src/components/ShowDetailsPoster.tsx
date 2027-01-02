import movieFallback from "../assets/movie_img_fallback.png";
import Button from "./Button";
import Badge from "./Badge";
import useFavoriteContext from "../context/favoriteContext";
import type { Show } from "../types/index";
import ImageViewer from "./ImageViewer";
import { useState } from "react";

// TVMaze summaries are HTML with escaped entities like &quot; and &#39;.
// Strip tags first, then decode the entities that remain.
function decodeEntities(input: string): string {
    const el = document.createElement("textarea");
    el.innerHTML = input;
    return el.value;
}

function cleanSummaryText(summary?: string): string {
    if (!summary) return "No summary available.";
    const stripped = summary.replace(/<[^>]+>/g, "");
    const decoded = decodeEntities(stripped).trim();
    return decoded || "No summary available.";
}

function ShowDetailsPoster({
    show,
    compact = false,
}: {
    show: Show;
    compact?: boolean;
}) {
    const { isFavorite, toggleFavorite } = useFavoriteContext();
    const labelStyle = "font-semibold text-gray-900 mr-1.5";

    const hasPoster = Boolean(show.image?.original);
    const resolvedImage: string = (hasPoster ? show.image?.original : show.image?.medium) ?? movieFallback;
    const imageAlt = hasPoster ? show.name : "Movie poster is not available";
    const summary = cleanSummaryText(show?.summary ?? "");
    const [showFullImage, setShowFullImage] = useState<boolean>(false);

    const isFav = isFavorite(show.id);

    return (

        <div className="p-3 bg-gray-200 rounded-lg">
            {showFullImage && <ImageViewer altAcc={imageAlt} image={resolvedImage} onClose={() => setShowFullImage(prev => !prev)} />}
            <article
                className={`
                    grid grid-cols-1 gap-4 p-4
                    sm:grid-cols-[220px_1fr] sm:gap-x-6 sm:gap-y-3 sm:p-6
                    lg:grid-cols-[330px_3fr] lg:grid-rows-[auto_auto_1fr_auto] lg:gap-x-8 lg:gap-y-4
                    bg-white border border-gray-200 rounded-xl shadow-sm overflow-hidden
                    ${compact ? "sm:min-h-72" : ""}
                `}
            >
                {/* 1. Title + Favorite button */}
                <div
                    className="
                        flex flex-wrap items-center justify-between gap-2
                        sm:col-start-2 sm:row-start-1 sm:self-end
                        lg:col-start-1 lg:row-start-1 lg:self-start lg:flex-col lg:items-start
                    "
                >
                    <h1 className="text-xl font-bold text-gray-900">
                        {show.name}
                    </h1>
                    <Button
                        variant={isFav ? "danger" : "secondary"}
                        label={isFav ? "Remove from Favorites" : "Add to Favorites"}
                        onClick={() => toggleFavorite(show)}
                        aria-pressed={isFav}
                    />
                </div>

                {/* 2. Poster image */}
                <div
                    className="
                        flex justify-center items-center p-3
                        bg-gray-50 border border-gray-100 rounded-lg
                        sm:col-start-1 sm:row-start-1 sm:row-span-2
                        lg:col-start-1 lg:row-start-2 lg:row-span-1
                    "
                >

                    <img
                        className={`rounded-lg shadow-md w-auto max-w-full object-cover ${compact
                            ? "h-48 sm:h-52 lg:h-56"
                            : "h-72 sm:h-64 lg:h-80"
                            }`}
                        src={resolvedImage}
                        alt={imageAlt}
                        onClick={() => setShowFullImage(pre => !pre)}
                    />
                </div>

                {/* 3. Meta (Rating / Premiered / Language) */}
                <div
                    className="
                        flex flex-wrap gap-x-6 gap-y-2 text-sm text-gray-700
                        sm:col-start-2 sm:row-start-2 sm:self-start
                        lg:col-start-1 lg:row-start-3 lg:row-span-2 lg:self-start lg:flex-col lg:gap-y-1.5
                    "
                >
                    <p>
                        <span className={labelStyle}>Rating:</span>
                        <span className="font-semibold text-amber-600">
                            {show.rating?.average
                                ? `★ ${show.rating.average}`
                                : "N/A"}
                        </span>
                    </p>
                    <p>
                        <span className={labelStyle}>Premiered:</span>
                        {show.premiered ?? "N/A"}
                    </p>
                    <p>
                        <span className={labelStyle}>Language:</span>
                        {show.language ?? "N/A"}
                    </p>
                </div>

                {/* 4. Summary (Body) */}
                <section
                    className="
                        text-sm text-gray-700 border-t border-gray-100 pt-4
                        sm:col-start-1 sm:col-span-2 sm:row-start-3
                        lg:col-start-2 lg:col-span-1 lg:row-start-1 lg:row-span-3 lg:border-t-0 lg:pt-0
                    "
                >
                    <span className={labelStyle}>Summary:</span>
                    <p
                        className={`mt-1 leading-relaxed text-gray-600 ${compact ? "line-clamp-3" : ""
                            }`}
                    >
                        {summary}
                    </p>
                </section>

                {/* 5. Genres (Footer) */}
                {(show.genres?.length ?? 0) > 0 && (
                    <footer
                        className="
                            flex flex-wrap gap-2 border-t border-gray-100 pt-3
                            sm:col-start-1 sm:col-span-2 sm:row-start-4
                            lg:col-start-2 lg:col-span-1 lg:row-start-4 lg:self-end
                        "
                    >
                        {show.genres!.map((genre) => (
                            <Badge key={genre} text={genre} />
                        ))}
                    </footer>
                )}
            </article>
        </div>
    );
}

export default ShowDetailsPoster;