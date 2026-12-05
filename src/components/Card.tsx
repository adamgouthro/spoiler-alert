import { Link } from "react-router/internal/react-server-client"
import type { SpoilerAlert } from '../types'

interface CardTypes {
    id: number
    title: string
    rating: string
    genre: string
    imageUrl: string
}

function Card({id, title, rating, genre, imageUrl} : CardTypes) {

    return (
        <>        
            <div key={id} className="bg-white shadow rounded-5 mb-3 w-25 h-75"><Link className="text-decoration-none text-dark" to={`/spoileralert/${id}`}>
                <h3 className="text-center">{title}</h3>
                <div className="d-flex justify-content-center">
                    <img src={imageUrl} alt={title} className="w-50 h-50 "/>
                    
                </div>
                <div className="d-flex justify-content-center mt-3">
                <p>{rating} | {genre}</p>
                </div>
            </Link></div>    
        </>
  )
}

export default Card