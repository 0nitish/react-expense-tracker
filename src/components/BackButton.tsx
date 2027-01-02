import { useNavigate } from "react-router";

export default function BackButton() {
    const navigate = useNavigate();
    return (
        <button onClick={() => navigate(-1)} className="rounded-full p-4 bg-blue-300 
        font-bold hover:font-extrabold
        hover:bg-blue-500
        grow-0"
            aria-label="back button"
        >Back</button>
    )
}