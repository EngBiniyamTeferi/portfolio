import { useState } from "react"
import Logo from "../../asset/images/logo.png"
// import "./navbar.scss"
import "../../styles/_global.scss"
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
                        <li className="dropdown-item home" style={{
                            background: `${dark ?
                                '$dropdownListDark' : '$dropdownListLight'}`
                        }}><a href="#home">Home</a></li>
                        <li className="dropdown-item"><a href="#about">About Me</a></li>
                        <li className="dropdown-item"><a href="#projects">Projects</a></li>
                        <li className="dropdown-item"><a href="#skills">Skills</a></li>
                        <li className="dropdown-item"><a href="#experience">Experience</a></li>
                        <li className="dropdown-item"><a href="#blogs">Blogs</a></li>
                        <li className="dropdown-item"><a href="#contact">Contact</a></li>
                        <button className="dropdown-item"
                            onClick={() => setDark(!dark)}
                            style={{}}>{dark ?
                                <i className="bi bi-brightness-high-fill"><span>Light</span></i> :
                                <i class="bi bi-moon-fill"><span>Dark</span></i>}</button>

                    </div>
                </nav>
            </div>

        </header>

    </>)
}