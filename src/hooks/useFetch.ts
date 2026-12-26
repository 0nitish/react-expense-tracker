import { useEffect, useState } from "react";


interface FetchResult<T> {
    data: T | null;
    loading: boolean;
    error: string | null;

}

export default function useFetch<T>(url: string | null): FetchResult<T> & { refetch: () => void } {

    const [data, setData] = useState<T | null>(null);
    const [loading, setLoading] = useState<boolean>(Boolean(url));
    const [error, setError] = useState<string | null>(null);
    const [refetchValue, setRefetchValue] = useState(0);


    useEffect(() => {

        if (!url) return;
        const controller = new AbortController();
        const fetchData = async () => {
            setLoading(true);
            setError(null);
            try {
                const res = await fetch(url, { signal: controller.signal });
                if (!res.ok) {
                    throw new Error(`ERROR:${res.status} `)
                }
                const data: T = await res.json();
                setData(data);
            } catch (e) {
                if (e instanceof Error && e.name === "AbortError") return;
                setError((e instanceof Error) ? e.message : "Unknown Error");
                setData(null);

            } finally {
                //only executes when either data is retrived []/[...] or fetch aborted
                //since wen turned "loading" true when we started fetching data
                // we need to turn "loading" false only when data is retrived 
                // and not when singnal is aborted becase
                //when singal is aborted the new effect /fetch will run 
                // because the singnal only be aborted when we new url/newfetch request

                // the question is how do we check the we are in finally becase data is retriced or 
                // signal aborted



                if (!controller.signal.aborted) //means data is fetched successfully
                    setLoading(false);

            }


        };

        fetchData();
        return () => controller.abort();
    }, [url, refetchValue]);
    const refetchCallBack = () => setRefetchValue(p => p + 1);

    if (!url) {
        return { data: null, loading: false, error: null, refetch: refetchCallBack };
    }
    return { data: data, loading: loading, error: error, refetch: refetchCallBack };
}