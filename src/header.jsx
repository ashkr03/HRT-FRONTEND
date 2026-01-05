import { Link } from "react-router-dom";
import Tra from './assets/trav.png';
function Header() {
    return (
        <div>
            <nav className="navbar navbar-expand-sm bg-light">
                <div className="container container-fluid">
                     <img src={Tra} alt="oyo" width={80} />
                    <ul className="navbar-nav">
                       
                        <li className="nav-item "><Link className="nav-link" to="/">Home</Link></li>
                        <li className="nav-item "><Link className="nav-link" to="booking">Booking</Link></li>
                        <li className="nav-item "><Link className="nav-link" to="services">Services</Link></li>
                        <li className="nav-item "><Link className="nav-link" to="about">About</Link></li>
                        <li className="nav-item "><Link className="nav-link" to="contact">Contact</Link></li>
                    </ul>
                </div>
            </nav>
        </div>

    );
}
export default Header;