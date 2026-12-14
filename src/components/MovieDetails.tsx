import { useParams } from "react-router"
import { useEffect, useState } from "react"
import type { CriticReview, SpoilerAlert } from '../types'
import ReviewCard from './ReviewCard'
import { Link } from "react-router/internal/react-server-client"

function MovieDetails() {

    const { id } = useParams()
    const [movie, setMovie] = useState<SpoilerAlert | null>(null)

    // const [reviews, setReviews] = useState<CriticReview[] | null>(null)

    // MAKE API CALL FOR MOVIE ID HERE
    const apiUrl = 'https://localhost:7076/api/spoileralert/' + id

    useEffect(() => {
        fetch(apiUrl)
        .then((res) => res.json())
        .then((data: SpoilerAlert) => setMovie(data))
    }, [id])

    function getReviews(reviews: CriticReview[] | undefined) {

        if (!reviews || reviews.length === 0) {
            return <p>Hmm.. No spoilers yet..</p>
        }
        
        return (

            reviews.map((review) => {

                return (
                    <ReviewCard key={review.id} id={review.id} name={review.userSnapshot.name} description={review.description} rating={review.rating}/>
                    

                )
            })

        );
    }

    function getAverage(reviews: CriticReview[] | undefined) {

        let average = 0
        let count = 0
        let numOf = 0

        if (!reviews || reviews.length === 0) {
            return 0
        }

        reviews.map((review) => {
            count += review.rating
            numOf++
        })

        average = count/numOf

        return average

    }


    if (!movie) 
        return <p>Loading...</p>
        
    else {

        // https://stackoverflow.com/questions/17913681/how-do-i-use-tolocaletimestring-without-displaying-seconds
        // https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Date/toLocaleString
        const formattedReleaseDate = new Date(movie.releaseDate).toLocaleString('en-US', { timeZone: "EST", year: 'numeric', month: 'numeric', day: 'numeric'})

        return (
            <>        
                <div className="m-4" key={movie.id} >
                    <div className="d-flex align-items-center flex-row gap-4 mb-5">

                        <div className="poster-div d-flex justify-content-center align-items-center">
                            <img src={movie.imageUrl} alt={movie.title} className="mb-3 poster-size" />
                        </div>

                        <div className="info-width border rounded-3 border-black p-3">
                            <h2 className="text-2xl pb-2">{movie.title}</h2>
                            <p>{movie.synopsis}</p>
                            <p>Genre: {movie.genre.title}</p>  
                            <p>Rating: {movie.audienceRating.title}</p>
                            <p>Runtime: {movie.runTime} Minutes</p>                       
                            <p>Release Date: {formattedReleaseDate}</p>

                            {/* display rating avaerage*/}
                            <p>Average Score: {getAverage(movie.criticReview)}/5</p>
                        </div>
                    </div>

                    <hr></hr>

                    <h3 className="ms-5 mb-3">Reviews</h3>

                    <div className="d-flex align-items-center flex-row gap-4 mb-3 ms-5">
                        {getReviews(movie.criticReview)}
                    </div>
                    
                    <hr></hr>
                    
                    <div className="mt-4">

                        <div className="d-flex align-items-center flex-row gap-4 mb-5">
                            <Link className="text-decoration-none text-dark" to={`/director/${movie.director.id}`}>

                            <div className="poster-div d-flex justify-content-center align-items-center">
                                <img className="director-size" src={movie.director.imageUrl}></img>
                            </div>

                            </Link>

                            <div className="info-width border rounded-3 border-black p-3">
                                <h3>Director</h3>
                                <h4 className="text-2xl pb-2">{movie.director.name}</h4>
                                <p>{movie.director.birthplace}</p>
                            </div>
                        </div>
                    </div>

                </div>
            </>
     )
  }
}

export default MovieDetails