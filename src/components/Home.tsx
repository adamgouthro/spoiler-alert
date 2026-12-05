import { useEffect, useState } from "react";
import type { SpoilerAlert } from '../types'
import Card from './Card'


function Home() {
    const [movies, setMovies] = useState<SpoilerAlert[] | null>(null)
    const apiUrl = "https://localhost:7076/api/spoileralert" // api endpoint

    useEffect(() => {
        fetch(apiUrl)
        .then((res) => res.json())
        .then((data: SpoilerAlert[]) => setMovies(data))
    }, [])


    if (!movies) 
    return <p>Loading...</p>
  else
    return (
        <>        
            {/* <h1>Trails</h1> */}
            <div>
                <div className="m-3">
                    <h2>Movies</h2>
                    <div className="d-flex flex-row movie-gap">
                        {movies.map((movie) => (
                            <div key={movie.id} className="">
                                <Card id={movie.id} title={movie.title} rating={movie.audienceRating.title} genre={movie.genre.title} imageUrl={movie.imageUrl} />
                            </div>
                        ))}    
                    </div>
                </div>
            </div>    
        </>
  )

}

export default Home;