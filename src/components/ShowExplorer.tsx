import useDebounce from "../hooks/useDebounce";
import useFetch from "../hooks/useFetch";
import Card from "./Card";
import type { Show } from "../types";
import Button from "./Button";
import movieFallback from '../assets/movie_img_fallback.png';
interface SearchResult {
    score: number;
    show: Show;
}
interface ShowExplroerProps {
    inputQuery: string;
}


export default function ShowExplorer({ inputQuery = "" }: ShowExplroerProps) {
    const debouncedQuery = useDebounce(inputQuery, 400);

    const trimmed = debouncedQuery?.trim();
    const url = trimmed
        ? `https://api.tvmaze.com/search/shows?q=${encodeURIComponent(trimmed)}`
        : null;

    const { data, loading, error, refetch } = useFetch<SearchResult[]>(url);

    return (
        <>
            {loading ? (
                <p>Loading...</p>
            ) : error ? (
                <div className="flex flex-col items-center" >
                    <p className='text-red-500'>Error: {error}</p>
                    <Button label='Retry' variant="danger" onClick={refetch} />
                </div>
            ) : data && data.length === 0 ? (
                <p>No shows found for "{trimmed}"</p>
            ) : data && (
                <div className='border-2 border-dashed border-amber-400 p-2 grid grid-cols-[repeat(auto-fill,minmax(220px,1fr))] gap-4'>
                    {
                        data?.map(({ show }) => (
                            <div className="hover:scale-110  transition-transform">
                                <Card key={show.id} title={show.name} >
                                    {show.image ? (
                                        <img className="rounded-md" src={show.image.medium ?? show.image.original} alt={show.name} />
                                    ) : <img src={movieFallback} className="" alt="movie poster is not available" />}
                                </Card>
                            </div>
                        ))
                    }
                </div>
            )

            }
        </>
    );
}