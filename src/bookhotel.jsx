import MMT from './assets/mmt.JPG';
import OYO from './assets/oyyo.jpg';
import HC from './assets/hc.png';
import AGD from './assets/agoda.png';
import ADH from './assets/adh.jpg';
import ADH1 from './assets/adh2.jpg';
import ADH2 from './assets/adh3.JPG';

function Bookhotel() {
    return (
        <main className="container">

<img src={ADH} className="img-fluid" alt="" />
<br /> <br />
            <div class="row mb-2">

                <div className="col-md-6">
                    <div className="row g-0 border rounded overflow-hidden flex-md-row mb-4 shadow-sm h-md-250 position-relative">
                        <div className="col p-4 d-flex flex-column position-static">
                            <h3 className="mb-0">OYO</h3>

                            <p className="mb-auto">OYO is a global hospitality company that operates as a platform for budget-friendly hotels, vacation homes, and other living spaces </p>
                            <button>
                                <a href="https://www.oyorooms.com/" className="icon-link gap-1 icon-link-hover stretched-link">
                                    Book Now
                                </a>
                            </button>
                        </div>
                        <div className="col-auto d-none d-lg-block">
                            <img src={OYO} alt="" aria-label="Placeholder: Thumbnail" className="bd-placeholder-img " height="250" preserveAspectRatio="xMidYMid slice" role="img" width="250" />
                            <img />
                        </div>
                    </div>
                </div>
                <br />

                <div className="col-md-6">
                    <div className="row g-0 border rounded overflow-hidden flex-md-row mb-4 shadow-sm h-md-250 position-relative">

                        <div className="col-auto d-none d-lg-block">
                            <img src={HC} alt="" aria-label="Placeholder: Thumbnail" className="bd-placeholder-img " height="250" preserveAspectRatio="xMidYMid slice" role="img" width="250" />
                            <img />
                        </div>

                        <div className="col p-4 d-flex flex-column position-static">
                            <h3 className="mb-0">Hotels.com</h3>

                            <p className="mb-auto">Hotels.com is an online booking platform that offers reservations for a wide range of accommodations worldwide, including hotels, B&Bs, and other lodging options. </p>
                            <button>
                                <a href="https://in.hotels.com/" className="icon-link gap-1 icon-link-hover stretched-link">
                                    Book Now
                                </a>
                            </button>
                        </div>
                        <br />
                    </div>
                </div>
            </div>
<img src={ADH1} className="img-fluid" alt="" />
<br /> <br />
            <div class="row mb-2">

                <div className="col-md-6">
                    <div className="row g-0 border rounded overflow-hidden flex-md-row mb-4 shadow-sm h-md-250 position-relative">
                        <div className="col p-4 d-flex flex-column position-static">
                            <h3 className="mb-0">Make My Trip</h3>

                            <p className="mb-auto"> MakeMyTrip is an online travel company that provides a platform for booking flights, hotels, holiday packages, and transportation like trains and buses.</p>
                            <button>
                                <a href="https://www.makemytrip.com/" className="icon-link gap-1 icon-link-hover stretched-link">
                                    Book Now
                                </a>
                            </button>
                        </div>
                        <div className="col-auto d-none d-lg-block">
                            <img src={MMT} alt="" aria-label="Placeholder: Thumbnail" className="bd-placeholder-img " height="250" preserveAspectRatio="xMidYMid slice" role="img" width="250" />
                            <img />
                        </div>
                    </div>
                </div>

                <div className="col-md-6">
                    <div className="row g-0 border rounded overflow-hidden flex-md-row mb-4 shadow-sm h-md-250 position-relative">

                        <div className="col-auto d-none d-lg-block">
                            <img src={AGD} alt="" aria-label="Placeholder: Thumbnail" className="bd-placeholder-img " height="250" preserveAspectRatio="xMidYMid slice" role="img" width="250" />
                            <img />
                        </div>

                        <div className="col p-4 d-flex flex-column position-static">
                            <h3 className="mb-0">Agoda</h3>

                            <p className="mb-auto">Agoda is an online travel agency (OTA) that offers a reservation service for hotels, vacation rentals, flights, and activities worldwide</p>
                            <button>
                                <a href="https://www.agoda.com/en-in?ds=nGRMuSXc5pcHAmP7" className="icon-link gap-1 icon-link-hover stretched-link">
                                    Book Now
                                </a>
                            </button>
                        </div>
                        <br />
                    </div>
                </div>
            </div >
            <img src={ADH2} className="img-fluid" alt="" />
        </main >
    );
}
export default Bookhotel;