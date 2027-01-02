import BackButton from "../components/BackButton";
import ShowDetailsPoster from "../components/ShowDetailsPoster";
import { EmptyState } from "../components/ui/EmptyState";
import useFavoriteContext from "../context/favoriteContext";

export default function FavoritePage() {
    const { favorites } = useFavoriteContext();

    return (
        <>
            <BackButton />
            <main className="flex flex-col gap-3 mt-2 "
                aria-label="Favorite List">
                {favorites.length === 0 ? (
                    <EmptyState message="No Favorite Show Found!" />
                ) : (
                    favorites.map(show => (
                        <ShowDetailsPoster key={show.id} show={show} compact />
                    ))
                )}
            </main>
        </>
    );
}