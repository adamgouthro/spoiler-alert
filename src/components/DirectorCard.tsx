import { Link } from "react-router/internal/react-server-client"
import { useEffect, useState } from "react"
import type { CriticReview, SpoilerAlert } from '../types'

interface CardTypes {
    id: number
    name: string
    imageUrl: string
}


function DirectorCard({id, name, imageUrl} : CardTypes) {

    const apiUrl = 'https://localhost:7076/api/spoileralert/' + id
        const [movie, setMovie] = useState<SpoilerAlert | null>(null)

    useEffect(() => {
        fetch(apiUrl)
        .then((res) => res.json())
        .then((data: SpoilerAlert) => setMovie(data))
    }, [id])

    return (
        <>        
     {/* goal: make card look good, make body one color */}
            <div key={id} className="bg-white shadow rounded-3 mb-3 card-size"><Link className="text-decoration-none text-dark" to={`/director/${id}`}>
                <div className="h-25 d-flex justify-content-center align-items-center">
                <h5 className="text-center title-size p-2 m-0">{name}</h5>
                </div>
                <div className="d-flex justify-content-center">
                    <img src={imageUrl} alt={name} className="w-50 h-50 "/>
                    
                </div>
            </Link></div>    
        </>
  )
}

export default DirectorCard