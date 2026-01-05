import IRCTC from './assets/irctc.png';
import IXIGO from './assets/ixigo.png';
import CONFTKT from './assets/conftkt.png';
import ADT4 from './assets/adt4.png';
import TB from './assets/tb.png';


function Booktrain()
{
    return(
          <main className="container">
        <img src={TB} className="img-fluid" alt="" />
        <br /><br />
                    <div class="row mb-2">
        
                        <div className="col-md-6">
                            <div className="row g-0 border rounded overflow-hidden flex-md-row mb-4 shadow-sm h-md-250 position-relative">
                                <div className="col p-4 d-flex flex-column position-static">
                                    <h3 className="mb-0">IRCTC</h3>
        
                                    <p className="mb-auto">A public sector undertaking under the Ministry of Railways that manages online ticketing, catering, and tourism services for Indian Railways</p>
                                    <button>
                                        <a href="https://www.irctc.co.in/nget/train-search" className="icon-link gap-1 icon-link-hover stretched-link">
                                            Book Now
                                        </a>
                                    </button>
                                </div>
                                <div className="col-auto d-none d-lg-block">
                                    <img src={IRCTC} alt="" aria-label="Placeholder: Thumbnail" className="bd-placeholder-img " height="250" preserveAspectRatio="xMidYMid slice" role="img" width="250" />
                                    <img />
                                </div>
                            </div>
                        </div>
                        <br />
        
                        <div className="col-md-6">
                            <div className="row g-0 border rounded overflow-hidden flex-md-row mb-4 shadow-sm h-md-250 position-relative">
        
                                <div className="col-auto d-none d-lg-block">
                                    <img src={IXIGO} alt="" aria-label="Placeholder: Thumbnail" className="bd-placeholder-img " height="250" preserveAspectRatio="xMidYMid slice" role="img" width="250" />
                                    <img />
                                </div>
        
                                <div className="col p-4 d-flex flex-column position-static">
                                    <h3 className="mb-0">Ixigo</h3>
        
                                    <p className="mb-auto">An Indian online travel company that provides booking and information services for flights, trains, buses, and hotels through its websites and apps</p>
                                    <button>
                                        <a href="https://www.ixigo.com/" className="icon-link gap-1 icon-link-hover stretched-link">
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
                                    <h3 className="mb-0">ConfirmTkt</h3>
        
                                    <p className="mb-auto"> ConfirmTkt is an app and website for booking Indian railway tickets that is authorized by the IRCTC.</p>
                                    <button>
                                        <a href="https://www.confirmtkt.com/" className="icon-link gap-1 icon-link-hover stretched-link">
                                            Book Now
                                        </a>
                                    </button>
                                </div>
                                <div className="col-auto d-none d-lg-block">
                                    <img src={CONFTKT} alt="" aria-label="Placeholder: Thumbnail" className="bd-placeholder-img " height="250" preserveAspectRatio="xMidYMid slice" role="img" width="250" />
                                    <img />
                                </div>
                            </div>
                        </div>
                    </div>
                    <img src={ADT4} className="img-fluid" alt="" />
                </main>
        
    );
}
export default Booktrain;