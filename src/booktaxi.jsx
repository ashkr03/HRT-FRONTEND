
import Meru from './assets/meru.jpg';
import Uber from './assets/uber.jpeg';
import Ola from './assets/ola.jpg';
import ADC from './assets/adc.JPG';
import ADC1 from './assets/adc1.jpg';

function Booktaxi() {
    return (
        <main className="container">
<img src={ADC1} className="img-fluid" alt="" />
<br /><br />
            <div class="row mb-2">

                <div className="col-md-6">
                    <div className="row g-0 border rounded overflow-hidden flex-md-row mb-4 shadow-sm h-md-250 position-relative">
                        <div className="col p-4 d-flex flex-column position-static">
                            <h3 className="mb-0">Ola</h3>
                            <p className="mb-auto">Ola is an Indian multinational company that started as a ride-hailing service (Ola Cabs) and has expanded into a mobility platform offering various services.</p>
                            <button>
                                <a href="https://www.olacabs.com/" className="icon-link gap-1 icon-link-hover stretched-link">
                                    Book Now
                                </a>
                            </button>
                        </div>
                        <div className="col-auto d-none d-lg-block">
                            <img src={Ola} alt="" aria-label="Placeholder: Thumbnail" className="bd-placeholder-img " height="250"  role="img" width="250" />
                            <img />
                        </div>
                    </div>
                </div>
                <br />

                <div className="col-md-6">
                    <div className="row g-0 border rounded overflow-hidden flex-md-row mb-4 shadow-sm h-md-250 position-relative">

                        <div className="col-auto d-none d-lg-block">
                            <img src={Uber} alt="" aria-label="Placeholder: Thumbnail" className="bd-placeholder-img " height="250"  role="img" width="250" />
                            <img />
                        </div>

                        <div className="col p-4 d-flex flex-column position-static">
                            <h3 className="mb-0">Uber</h3>

                            <p className="mb-auto">A multinational technology company headquartered in San Francisco, best known for its ride-hailing service that connects passengers with drivers through a smartphone app</p>
                            <button>
                                <a href="https://www.uber.com/in/en/" className="icon-link gap-1 icon-link-hover stretched-link">
                                    Book Now
                                </a>
                            </button>
                        </div>
                        <br />
                    </div>
                </div>

                <div className="col-md-6">
                    <div className="row g-0 border rounded overflow-hidden flex-md-row mb-4 shadow-sm h-md-250 position-relative">
                        <div className="col p-4 d-flex flex-column position-static">
                            <strong className="d-inline-block mb-2 text-success-emphasis">Design</strong>
                            <h3 className="mb-0">Meru Cabs</h3>

                            <p className="mb-auto"> It is known for pioneering the use of GPS and electronic meters in cabs for phone and later app-based bookings. Meru Cabs is now a Mahindra Group company.</p>
                            <button>
                                <a href="https://www.meru.in/mobileappprivacypolicy.php" className="icon-link gap-1 icon-link-hover stretched-link">
                                    Book Now
                                </a>
                            </button>
                        </div>
                        <div className="col-auto d-none d-lg-block">
                            <img src={Meru} alt="" aria-label="Placeholder: Thumbnail" className="bd-placeholder-img " height="250"  role="img" width="250" />
                            <img />
                        </div>
                    </div>
                </div>
            </div>
            <img src={ADC} className="img-fluid" alt="" />
        </main>

    );
}
export default Booktaxi;