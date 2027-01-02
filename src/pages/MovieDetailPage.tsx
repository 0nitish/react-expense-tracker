import useFetch from "../hooks/useFetch";
import ShowDetailsPoster from "../components/ShowDetailsPoster";
import type { Show } from "../types/index";
import { ErrorState } from "../components/ui/ErrorState";
import BackButton from "../components/BackButton";
import { useParams } from "react-router";

export default function MovieDetailPage() {
    const { id } = useParams<{ id: string }>();

    const { data, error, loading, refetch } = useFetch<Show>(
        id ? `https://api.tvmaze.com/shows/${id}` : null
    );

    return (
        <>
            <BackButton />

            {loading ? (
                <p className="text-gray-500 text-center mt-6">Loading...</p>
            ) : error ? (
                <ErrorState error={error} retryCallBack={refetch} />
            ) : data ? (
                <ShowDetailsPoster show={data} compact={false} />
            ) : (
                <p className="text-gray-500 text-center mt-6">
                    Show not found.
                </p>
            )}
        </>
    );
}