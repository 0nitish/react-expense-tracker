import { Link } from "react-router";

export default function PageNotFound() {

    return (
        <div>

            <h2>404!</h2>
            <p>Page not Found!</p>
            <Link to={"/"}>Back to Home</Link>
        </div>

    )
}