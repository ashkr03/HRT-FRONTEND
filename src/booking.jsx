import { Link } from "react-router-dom";
import Bus from './assets/bus.jpeg';
import Taxi from './assets/taxi.jpeg';
import Train from './assets/tra.jpeg';
import Flight from './assets/fly.jpeg';
import Hotel from './assets/hot.jpg';
import Ad3 from './assets/ad3.jpg';
import Byt from './assets/byt.png';

function Booking() {
    return (
        <main className='container'>
            <div>
                <img src={Byt} className="img-fluid" alt="..."></img>
            </div>




            {/* ~~~~~~~~~~~~~~~~~Card~~~~~~~~~~~~~~~~~~~~~~~~~~ */}


            <div className='container' style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-around', marginBottom: '5rem' }}>
                <div className="card" style={{ width: '15rem' }}>
                    <img src={Bus} className="card-img-top" alt="..." />
                    <div className="card-body">
                        <h5 className="card-title">BUS</h5>
                        <p className="card-text">Book Your Bus Ticket through different state Transport corporation</p>
                        <button><Link className="btn"  to="/bookbus">Book</Link></button>
                    </div>
                </div>

                <div className="card" style={{ width: '15rem' }}>
                    <img src={Taxi} className="card-img-top" alt="..." />
                    <div className="card-body">
                        <h5 className="card-title">TAXI</h5>
                        <p className="card-text">Some quick example text to build on the card title and make up the bulk of the card’s content.</p>
                        <button><Link className="btn"  to="/booktaxi">Book</Link></button>
                    </div>
                </div>

                <div className="card" style={{ width: '15rem' }}>
                    <img src={Train} className="card-img-top" alt="..." />
                    <div className="card-body">
                        <h5 className="card-title">TRAIN TICKET</h5>
                        <p className="card-text">Some quick example text to build on the card title and make up the bulk of the card’s content.</p>
                        <button><Link className="btn"  to="/booktrain">Book</Link></button>
                    </div>
                </div>

                <div className="card" style={{ width: '15rem' }}>
                    <img src={Flight} className="card-img-top" alt="..." />
                    <div className="card-body">
                        <h5 className="card-title">FLIGHT TICKET</h5>
                        <p className="card-text">Some quick example text to build on the card title and make up the bulk of the card’s content.</p>
                        <button><Link className="btn"  to="/bookflight">Book</Link></button>
                    </div>
                </div>

                <div className="card" style={{ width: '15rem' }}>
                    <img src={Hotel} className="card-img-top" alt="..." />
                    <div className="card-body">
                        <h5 className="card-title">HOTELS</h5>
                        <p className="card-text">Book Your Favorite Hotels with Your Favorite Websites.</p>
                        <button><Link className="btn"  to="/bookhotel">Book</Link></button>
                    </div>
                </div>
            </div>
            <div id="carouselExampleSlidesOnly" className="carousel slide" data-bs-ride="carousel">
                <div className="carousel-inner">
                    <div className="carousel-item active">
                        <img src={Ad3} className="d-block w-100" alt="..." />
                    </div>

                </div>
            </div>
        </main>
    )
}
export default Booking;