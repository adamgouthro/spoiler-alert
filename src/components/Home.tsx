import { useEffect, useState } from "react";
import type { SpoilerAlert } from '../types'
import type { Director } from '../types'
import Card from './Card'
import DirectorCard from "./DirectorCard"
// import DirectorCard from './DirectorCard'

function Home() {
    const [movies, setMovies] = useState<SpoilerAlert[] | null>(null)
    const [directors, setDirectors] = useState<Director[] | null>(null)
    // const [directors, setDirectors] = useState<Director[] | null>(null)
    const apiUrl = "https://localhost:7076/api/spoileralert" // api endpoint
    const apiUrl2 = "https://localhost:7076/api/director"

    useEffect(() => {
        fetch(apiUrl)
        .then((res) => res.json())
        .then((data: SpoilerAlert[]) => setMovies(data))
    }, [])

    useEffect(() => {
        fetch(apiUrl2)
        .then((res) => res.json())
        .then((data: Director[]) => setDirectors(data))
    }, [])


    if (!movies || !directors) 
    return <p>Loading...</p>
  else
    return (
        <>        
            {/* <h1>Trails</h1> */}
            <div>
                <div className="m-3">
                    <h2>Movies</h2>

                    {/* MAKE THIS A HORIZONTALLY SCROLLABLE CONTAINER FOR MOVIES */}

                    <div className="d-flex flex-row movie-gap p-2 mb-5">
                        {movies.map((movie) => (
                            <div key={movie.id} className="">
                                <Card id={movie.id} title={movie.title} rating={movie.audienceRating.title} genre={movie.genre.title} imageUrl={movie.imageUrl}></Card>
                            </div>
                        ))}    
                    </div>
                    <h2>Directors</h2>
                    <div className="d-flex flex-row movie-gap p-2">
                        {directors.map((director) => (
                            <div key={director.id} className="">
                                <DirectorCard id={director.id} name={director.name} imageUrl={director.imageUrl}></DirectorCard>
                            </div>
                        ))}    
                    </div>
                </div>
            </div>    
        </>
  )

}

export default Home;