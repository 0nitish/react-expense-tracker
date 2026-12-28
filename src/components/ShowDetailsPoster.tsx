import type { ToggleFavorite, IsFavorite, Show } from "../types";
import movieFallback from '../assets/movie_img_fallback.png'
import Button from "./Button";
import Badge from "./Badge";

interface PosterProps {
    show: Show;

}


export default function ShowDetailsPoster({ show, isFavorite, toggleFavorite }: PosterProps & IsFavorite & ToggleFavorite) {

    return (

        <div className="m-1">
            <div className="flex justify-between ">
                <h3 className=" mr-4 text-2xl font-bold text-red-700 italic">{show.name}</h3>

                <Button variant={isFavorite(show.id) ? 'danger' : 'secondary'} label={isFavorite(show.id) ? "Remove from Favorites" : "Add to Favorites"} onClick={() => { toggleFavorite(show) }}></Button>
            </div>
            <div className="grid grid-cols-1 [@media(min-width:700px)]:grid-cols-[4fr_6fr] gap-4">
                <div className="mx-auto">
                    {show.image ? (
                        <img className="w-100% max-w-sm object-cover rounded-md" src={show.image.original ?? show.image.medium} alt={show.name} />
                    ) : <img src={movieFallback} className="w-full h-auto object-cover rounded-md" alt="movie poster is not available" />
                    }
                </div>
                <div>
                    <p>Rating: {show.rating?.average ?? "N/A"}</p>
                    <p>Premiered: {show.premiered ?? "N/A"}</p>
                    <p>Language: {show.language ?? "N/A"}</p>
                    <p>Summery: {show.summary?.replace(/<[^>]+>/g, "")}</p>
                    {show.genres.map(genre => <Badge key={genre} text={genre} ></Badge>)}
                </div>

            </div>
        </div>

    )
}