import { useEffect, useState } from "react";
import type { SpoilerAlert } from '../types'
import type { Director } from '../types'
import Card from './Card'
// import DirectorCard from './DirectorCard'

function Home() {
    const [movies, setMovies] = useState<SpoilerAlert[] | null>(null)
    // const [directors, setDirectors] = useState<Director[] | null>(null)
    const apiUrl = "https://localhost:7076/api/spoileralert" // api endpoint

    useEffect(() => {
        fetch(apiUrl)
        .then((res) => res.json())
        .then((data: SpoilerAlert[]) => setMovies(data))
    }, [])

    // useEffect(() => {
    //     fetch(apiUrl)
    //     .then((res) => res.json())
    //     .then((data: Director[]) => setDirectors(data))
    // }, [])


    if (!movies) 
    return <p>Loading...</p>
  else
    return (
        <>        
            {/* <h1>Trails</h1> */}
            <div>
                <div className="m-3">
                    <h2>Movies</h2>

                    {/* MAKE THIS A HORIZONTALLY SCROLLABLE CONTAINER FOR MOVIES */}

                    <div className="d-flex flex-row movie-gap p-2">
                        {movies.map((movie) => (
                            <div key={movie.id} className="">
                                <Card id={movie.id} title={movie.title} rating={movie.audienceRating.title} genre={movie.genre.title} imageUrl={movie.imageUrl}></Card>
                            </div>
                        ))}    
                    </div>
                    <h2>Directors</h2>

                    {/* GOING TO NEED A NEW QUERY FOR ALL DIRECTORS IF I WANT TO DO THIS */}

                        {/* {directors.map((d) => (
                            <div key={d.id} className="">
                                <DirectorCard id={d.id} name={d.name} imageUrl={d.imageUrl} />
                            </div>
                        ))}     */}

                </div>
            </div>    
        </>
  )

}

export default Home;