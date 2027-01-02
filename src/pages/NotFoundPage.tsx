import { Link } from "react-router";

export default function PageNotFound() {

    return (
        <main aria-label="Page not Found">

            <h2>404!</h2>
            <p>Page not Found!</p>
            <Link to={"/"}>Back to Home</Link>
        </main>

    )
}