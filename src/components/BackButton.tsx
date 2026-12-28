import { useNavigate } from "react-router";
import Button from "./Button";

export default function BackButton() {
    const navigate = useNavigate();
    return (
        <Button label="Back" variant="primary" onClick={() => navigate(-1)} />
    )
}