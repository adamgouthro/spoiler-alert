


import { useParams } from "react-router"
import { useEffect, useState } from "react"
import type { Director, SpoilerAlert } from '../types'
import { Link } from "react-router/internal/react-server-client"

function DirectorDetails() {

    const { id } = useParams()
    const [director, setDirector] = useState<Director | null>(null)

    // MAKE API CALL FOR MOVIE ID HERE
    const apiUrl = 'https://localhost:7076/api/director/' + id

    useEffect(() => {
        fetch(apiUrl)
        .then((res) => res.json())
        .then((data: Director) => setDirector(data))
    }, [id])

    function getMovies(movies: SpoilerAlert[] | undefined) {

        if (!movies || movies.length === 0) {
            return <p>Hmm.. No spoilers yet..</p>
        }
        
        return (

            movies.map((movie) => {

                return (
                    <div>
                        <Link className="text-decoration-none text-dark" to={`/spoileralert/${movie.id}`}>      
                            <img src={movie.imageUrl} alt={movie.title} />
                        </Link>     
                    </div>
                )
            })

        );
    }


    if (!director) 
        return <p>Loading...</p>
        
    else {

        // https://stackoverflow.com/questions/17913681/how-do-i-use-tolocaletimestring-without-displaying-seconds
        // https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Date/toLocaleString
        const formattedBirthDate = new Date(director.birthday).toLocaleString('en-US', { timeZone: "EST", year: 'numeric', month: 'numeric', day: 'numeric'})

        return (
            <>        
                <div className="m-4" key={director.id} >
                    <div className="d-flex align-items-center flex-row gap-4 mb-5">

                        <div className="poster-div d-flex justify-content-center align-items-center">
                            <img src={director.imageUrl} alt={director.name} className="mb-3 poster-size" />
                        </div>

                        <div className="info-width border rounded-3 border-black p-3">
                            <h2 className="text-2xl pb-2">{director.name}</h2>
                            <p>Role: Director</p>
                            <p>Birthplace: {director.birthplace}</p>
                            <p>BirthDate: {formattedBirthDate}</p>  
                        </div>
                    </div>

                    <hr></hr>

                    <h3 className="ms-3 mb-3">Movies By {director.name}</h3>

                    <div className="d-flex align-items-center flex-row gap-4 mb-3 ms-3">
                        {getMovies(director.movies)}
                    </div>
                    
                    {/* <hr></hr> */}
                    {/* display critic reviews */}
                    

                </div>
            </>
     )
  }
}

export default DirectorDetails