
import useDebounce from "../hooks/useDebounce";
import useFetch from "../hooks/useFetch";
import movieFallback from '../assets/movie_img_fallback.png';
import type { Show } from "../types/index";
import { Link, useSearchParams } from "react-router";
import SearchBar from "../components/SearchBar";
import useFavoriteContext from "../context/favoriteContext";
import { MovieCard } from "../components/MovieCard";
import FavoriteToggle from "../components/FavoriteToggle";
import Badge from "../components/Badge";
import { ErrorState } from "../components/ui/ErrorState";
import { LoadingState } from "../components/ui/LoadingState";
import { EmptyState } from "../components/ui/EmptyState";

interface SearchResult {
    score: number;
    show: Show;
}


export default function ExplorePage({ initialQuery = "god" }: { initialQuery?: string }) {

    const [urlQuery, setUrlQuery] = useSearchParams({ q: initialQuery });

    const debouncedQuery = useDebounce(urlQuery.get("q"), 400);

    const trimmed = debouncedQuery?.trim();




    const url = trimmed
        ? `https://api.tvmaze.com/search/shows?q=${encodeURIComponent(trimmed)}`
        : null;

    const { data, loading, error, refetch } = useFetch<SearchResult[]>(url);
    const { isFavorite, toggleFavorite } = useFavoriteContext();

    const handleChangeQuery = (query: string) => setUrlQuery({ q: query });





    return (
        <div className="flex flex-col justify-center">

            <header className="flex justify-between items-center  w-full  px-4">

                <h3 className="text-red-500 font-bold">Explore Movies</h3>
                <SearchBar onChange={handleChangeQuery} value={urlQuery.get('q') ?? ''} />
            </header>

            {loading ? (
                <LoadingState />
            ) : error ? (
                <ErrorState error={error} retryCallBack={refetch} />
            ) : data && data.length === 0 ? (
                <EmptyState message={`No shows found for ${trimmed}`} />
            ) : data ? (

                <main className="grid grid-cols-[repeat(auto-fill,minmax(220px,2fr))] gap-3 mx-2 my-2">
                    {
                        data?.map(({ show }) => (
                            <MovieCard key={show.id}>

                                <MovieCard.Header title={show.name}>
                                    <FavoriteToggle isFavorite={isFavorite(show.id)} show={show} toggleFavorite={toggleFavorite} />

                                </MovieCard.Header>
                                <MovieCard.Body>
                                    <Link to={`/item/${show.id}`}>
                                        {show.image ? (
                                            <img className="w-full h-75 object-cover rounded-md" src={show.image.medium ?? show.image.original} alt={show.name} />
                                        ) : <img src={movieFallback} className="w-full h-75 object-cover rounded-md" alt="movie poster is not available" />}
                                    </Link>
                                </MovieCard.Body>

                                <MovieCard.Footer>
                                    {show.genres.map(gen => <Badge key={gen} text={gen}></Badge>)}
                                </MovieCard.Footer>

                            </MovieCard>
                        ))
                    }

                </main>



            ) : (
                <p className="text-gray-500 text-center mt-6">
                    Type a movie or TV show name to search...
                </p>
            )



            }

            <footer className="flex justify-between items-center">

                <span> {!error && !loading && data && data.length >= 1 ? `Showing: ${data?.length} Shows` : ``}</span>
            </footer>
        </div>
    );
};




