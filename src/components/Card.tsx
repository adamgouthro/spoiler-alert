import { Link } from "react-router/internal/react-server-client"

interface CardTypes {
    id: number
    title: string
    rating: string
    genre: string
    imageUrl: string
}

//

function Card({id, title, rating, genre, imageUrl} : CardTypes) {

    return (
        <>        
     {/* goal: make card look good, make body one color */}
            <div key={id} className="bg-white shadow rounded-3 mb-3 card-size"><Link className="text-decoration-none text-dark" to={`/spoileralert/${id}`}>
                <div className="h-25 d-flex justify-content-center align-items-center">
                <h5 className="text-center title-size p-2 m-0">{title}</h5>
                </div>
                <div className="d-flex justify-content-center">
                    <img src={imageUrl} alt={title} className="w-50 h-50 "/>
                    
                </div>
                <div className="d-flex justify-content-center pt-1 m-3">
                    <p className="fs-6">{rating} | {genre}</p>
                </div>
            </Link></div>    
        </>
  )
}

export default Card