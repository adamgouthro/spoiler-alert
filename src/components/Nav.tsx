import Logo from '../assets/logo-sa 2.png'
import { Link } from "react-router/internal/react-server-client"

function Nav() {

    return(

        <>
            <div className="navbar bg-primary">
                <Link className="text-decoration-none text-dark" to={`/`}>
                <div className="col-3">
                    <img src={Logo} className="logo mx-3"></img>
                </div>
                </Link>
            </div>
        </>


    )

}

export default Nav