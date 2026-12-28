
import useDebounce from "../hooks/useDebounce";
import useFetch from "../hooks/useFetch";
import Card from "../components/Card";
import Button from "../components/Button";
import movieFallback from '../assets/movie_img_fallback.png';
import type { Show } from "../types";
import { useState } from "react";
import { Link } from "react-router";

interface SearchResult {
    score: number;
    show: Show;
}
interface ExplorePageProps {
    isFavorite: (id: number) => boolean;
    toggleFavorite: (show: Show) => void;
}

export default function ExplorePage(props: ExplorePageProps) {
    const [rawQuery, setRawQuery] = useState("batman");

    const debouncedQuery = useDebounce(rawQuery, 400);

    const trimmed = debouncedQuery?.trim();
    const url = trimmed
        ? `https://api.tvmaze.com/search/shows?q=${encodeURIComponent(trimmed)}`
        : null;

    const { data, loading, error, refetch } = useFetch<SearchResult[]>(url);



    return (
        <>
            <input className=' grow-0 appearance-none rounded-lg border border-gray-300 bg-white px-3 py-2 pr-10 text-sm text-gray-900 
          focus:border-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-600/20' type='text'
                value={rawQuery}
                onChange={(e) => setRawQuery(e.target.value)}
                placeholder='Movie Name..' />

            {loading ? (
                <p>Loading...</p>
            ) : error ? (
                <div className="flex flex-col items-center" >
                    <p className='text-red-500'>Error: {error}</p>
                    <Button label='Retry' variant="danger" onClick={refetch} />
                </div>
            ) : data && data.length === 0 ? (
                <p>No shows found for "{trimmed}"</p>
            ) : data ? (
                <div className='border-2 border-dashed border-amber-400 p-2 grid grid-cols-[repeat(auto-fill,minmax(220px,1fr))] gap-4'>
                    {
                        data?.map(({ show }) => (
                            <div key={show.id} className="hover:scale-105  transition-transform">
                                <Card title={show.name}  >

                                    <button className={`rounded-full px-2 py-1 font-bold text-white-500 ${props.isFavorite(show.id) ? "bg-green-300" : "bg-red-300"}`}
                                        onClick={() => props.toggleFavorite(show)}>{props.isFavorite(show.id) ? "Saved" : "Save"}</button>

                                    <Link className="w-100" to={`/item/${show.id}`}>
                                        {show.image ? (
                                            <img className="w-full h-75 object-cover rounded-md" src={show.image.medium ?? show.image.original} alt={show.name} />
                                        ) : <img src={movieFallback} className="w-full h-75 object-cover rounded-md" alt="movie poster is not available" />}
                                    </Link>
                                </Card>

                            </div>
                        ))
                    }
                </div >
            ) : (
                <p className="text-gray-500 text-center mt-6">
                    Type a movie or TV show name to search...
                </p>
            )

            }
        </>
    );
};