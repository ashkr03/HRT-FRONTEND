import H1 from './assets/h1.jpg';
import H3 from './assets/h3.jpg';
import H4 from './assets/h4.png';
import H5 from './assets/h5.png';
import H6 from './assets/h6.png';
import H7 from './assets/h7.jpg';
import Ho1 from './assets/ho1.JPG';
import Ho2 from './assets/ho2.JPG';
import Ho3 from './assets/ho3.JPG';
import Ho4 from './assets/ho4.JPG';
import Ad5 from './assets/ad5.JPG';
import Ad4 from './assets/ad4.JPG';

function Home() {
    return (
        <main className='container'>
            <div id="carouselExampleCaptions" className="carousel slide carousel-fade" data-bs-ride="carousel"
                data-bs-interval="2000">
                <div className="carousel-inner">
                    <div className="carousel-item active">
                        <img src={H1} className="d-block w-100" alt="..." />
                        <div className="carousel-caption d-none d-md-block">
                        </div>
                    </div>
                    <div className="carousel-item">
                        <img src={H3} className="d-block w-100" alt="..." />
                        <div className="carousel-caption d-none d-md-block">
                        </div>
                    </div>
                    <div className="carousel-item">
                        <img src={H4} className="d-block w-100" alt="..." />
                        <div className="carousel-caption d-none d-md-block">
                        </div>
                    </div>
                    <div className="carousel-item">
                        <img src={H5} className="d-block w-100" alt="..." />
                        <div className="carousel-caption d-none d-md-block">
                        </div>
                    </div>
                    <div className="carousel-item">
                        <img src={H6} className="d-block w-100" alt="..." />
                        <div className="carousel-caption d-none d-md-block">
                        </div>
                    </div>
                    <div className="carousel-item">
                        <img src={H7} className="d-block w-100" alt="..." />
                        <div className="carousel-caption d-none d-md-block">
                        </div>
                    </div>
                </div>

                <button className="carousel-control-prev" type="button" data-bs-target="#carouselExampleCaptions"
                    data-bs-slide="prev">
                    <span className="carousel-control-prev-icon" aria-hidden="true"></span>
                    <span className="visually-hidden">Previous</span>
                </button>
                <button className="carousel-control-next" type="button" data-bs-target="#carouselExampleCaptions"
                    data-bs-slide="next">
                    <span className="carousel-control-next-icon" aria-hidden="true"></span>
                    <span className="visually-hidden">Next</span>
                </button>
            </div>
            <br /><br />

            <section>
                <a href="https://www.spicejet.com/"></a>
                <img src={Ho1} class="img-fluid" alt="" />
            </section>
<br /><br />
            <section>
                <a href="https://www.spicejet.com/"></a>
                <img src={Ad4} class="img-fluid" alt="" />
            </section>

 <section>
                <a href="https://www.spicejet.com/"></a>
                <img src={Ho2} class="img-fluid" alt="" />
            </section>

             <section>
                <a href="https://www.spicejet.com/"></a>
                <img src={Ho3} class="img-fluid" alt="" />
            </section>

             <section>
                <a href="https://www.spicejet.com/"></a>
                <img src={Ho4} class="img-fluid" alt="" />
            </section>

             <section>
                <a href="https://www.spicejet.com/"></a>
                <img src={Ad5} class="img-fluid" alt="" />
            </section>

           
        </main>
    )
}
export default Home;