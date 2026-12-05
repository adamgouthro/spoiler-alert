import { useParams } from "react-router"

function MovieDetails() {

    const id = useParams().id

    // MAKE API CALL FOR MOVIE ID HERE


    return (
        <div>
        <h1 className="text-4xl pb-4">Movie Details</h1>
        <p>Movie ID: {id}</p>
        <p>Movie details here...</p>
        </div>
    )

}

export default MovieDetails