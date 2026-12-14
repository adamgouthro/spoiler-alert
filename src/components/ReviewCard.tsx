import { Link } from "react-router/internal/react-server-client"

interface CardTypes {
    id: number
    name: string
    description: string
    rating: number
}


function ReviewCard({id, name, description, rating} : CardTypes) {

    return (
        <>        
     {/* goal: make card look good, make body one color */}
            <div key={id} className="bg-white shadow rounded-3 mb-3 rCard-size p-3">

                <div className="d-flex flex-row justify-content-center align-items-center">
                    <h4>{name}</h4>
                </div>    

                <div className="d-flex flex-row justify-content-center align-items-center">
                    <h6>Rating: {rating}/5</h6>
                </div>    
                
                <div className="border rounded border-black p-1 rdiv">
                    <p className="rtext">{description}</p>
                </div>

            </div>    
        </>
  )
}

export default ReviewCard