import Logo from '../assets/logo-sa 2.png'

function Nav() {

    return(

        <>
        {/* Maybe make the navbar round and small in the center? */}
            <div className="navbar bg-primary">
                <div className="col-3">
                    <img src={Logo} className="logo mx-3"></img>
                </div>
            </div>
        </>


    )

}

export default Nav