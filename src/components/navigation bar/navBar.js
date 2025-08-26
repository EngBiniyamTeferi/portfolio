import { useState } from "react"
import Logo from "../../asset/images/logo.png"
import Global from "../../styles/global.scss"
export default function NavBar() {
    const [dark, setDark] = useState(false);

    return (<>
        <header className="d-flex align-items-center justify-content-center position-fixed top-0 start-0 w-100" style={{ height: "7%", zIndex: "2" }}>
            <div class="w-75 d-flex align-items-center justify-content-between" style={{ borderRadius: "25px", backdropFilter: "blur(15px)", border: "2px solid black", boxShadow: "1px 7px 17px black" }}>

                <div className="logo" style={{ borderRadius: "50%", overflow: "hidden", marginLeft: "16px" }}>
                    <a href="">
                        <img src={Logo} alt="" style={{ width: "50px", height: "50px" }} />
                    </a>
                </div>
                <nav className="navbar-dark dropdown" style={{ marginRight: "16px" }}>
                    <a href="" className={`btn ${dark ? 'btn-light' : 'btn-dark'}`} data-bs-toggle="dropdown">
                        <span class="navbar-toggler-icon"></span>
                    </a>

                    <div class="dropdown-menu">
                        <li class="dropdown-item" style={{ color: Global.header }}><a href="">Home</a></li>
                        <li class="dropdown-item"><a href="">About Me</a></li>
                        <li class="dropdown-item"><a href="">Projects</a></li>
                        <li class="dropdown-item"><a href="">Skills</a></li>
                        <li class="dropdown-item"><a href="">Experience</a></li>
                        <li class="dropdown-item"><a href="">Blogs</a></li>
                        <li class="dropdown-item"><a href="">Contact</a></li>
                        <button class="dropdown-item"
                            onClick={() => setDark(!dark)}
                            style={{}}>{dark ?
                                <i className="bi bi-brightness-high-fill"><span>Light</span></i> :
                                <i class="bi bi-moon-fill"></i>}</button>

                    </div>
                </nav>
            </div>

        </header>

    </>)
}