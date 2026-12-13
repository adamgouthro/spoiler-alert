import { useParams } from "react-router"
import { useEffect, useState } from "react"
import type { CriticReview, SpoilerAlert } from '../types'
import type { Director } from '../types'

function MovieDetails() {

    const id = useParams().id
    const [movie, setMovie] = useState<SpoilerAlert | null>(null)
    const [reviews, setReviews] = useState<CriticReview[] | null>(null)

    // MAKE API CALL FOR MOVIE ID HERE
    const apiUrl = 'https://localhost:7076/api/spoileralert/' + id

    useEffect(() => {
        fetch(apiUrl)
        .then((res) => res.json())
        .then((data: SpoilerAlert) => setMovie(data))
    }, [id])


 if (!movie) 
    return <p>Loading...</p>
  else
    return (
        <>        
            <div className="m-4" key={movie.id} >
                <img src={movie.imageUrl} alt={movie.title} className="mb-3" />
                <div className="mw-75">
                    <h2 className="text-2xl pb-2">{movie.title}</h2>
                    <p>{movie.synopsis}</p>
                    <p>Genre: {movie.genre.title}</p>  
                    <p>Rating: {movie.audienceRating.title}</p>
                    <p>Runtime: {movie.runTime} Minutes</p>
                    {/* FORMAT RELEASE DATE */}
                    <p>Release Date: {movie.releaseDate}</p>

                    {
                        movie.criticReviews && movie.criticReviews.length > 0 ? (
                            movie.criticReviews.map((review) => (
                                <div>
                                    <p>review.userSnapshot.name</p>
                                    <p>review.description</p>
                                </div>
                            ))
                        ) : (
                            <p>Nothing Here</p>
                        )
                    }

                </div>
            </div>
        </>
  )

}

export default MovieDetails