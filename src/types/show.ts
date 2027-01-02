export interface Show {
    id: number;
    name: string;
    language: string | null;
    genres: string[];
    premiered: string | null;
    rating: {
        average: number | null;
    };
    image: {
        medium: string;
        original: string;
    } | null;
    summary?: string | null;
    status?: string | null;
}

export interface TvMazeSearchResult {
    score: number;
    show: Show;
}