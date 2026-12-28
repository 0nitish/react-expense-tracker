import { useNavigate, useParams } from "react-router";
import useFetch from "../hooks/useFetch";
import type { IsFavorite, Show, ToggleFavorite } from "../types";
import Button from "../components/Button";
import ShowDetailsPoster from "../components/ShowDetailsPoster";



export default function DetailPage(props: IsFavorite & ToggleFavorite) {
    const { id } = useParams<{ id: string }>();
    const navigate = useNavigate();
    const { data, error, loading, refetch } = useFetch<Show>(id ? `https://api.tvmaze.com/shows/${id}` : null);


    return (
        <>
            {!loading && <Button label="Back" variant="primary" onClick={() => navigate(-1)}></Button>}
            {loading ? (
                <p>Loading...</p>
            ) : error ? (
                <div className="flex flex-col items-center" >
                    <p className='text-red-500'>Error: {error}</p>
                    <Button label='Retry' variant="danger" onClick={refetch} />
                </div>

            ) : data ? (
                <ShowDetailsPoster show={data} isFavorite={props.isFavorite} toggleFavorite={props.toggleFavorite} />

            ) : (
                <p className="text-gray-500 text-center mt-6">
                    Type a movie or TV show name to search...
                </p>
            )

            }
        </>
    )
}