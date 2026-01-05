import Ai from './assets/ai.png';
import Byt from './assets/byt.png';
import AA from './assets/aa.png';
import SPI from './assets/spi.png';
import Indi from './assets/indi.png';
import Pilot from './assets/ad1fly.png';
import Ad6 from './assets/ad6.png';


function Bookflight() {
    return (
        <div className='container'>
            <section>
                <img src={Pilot} className="img-fluid" alt="" />
            </section>

            <main classNameName="container">
                <img src={Byt} className="img-fluid" alt="" />
                <br />
                <hr />
                <hr />
                <br />
                <div classNameName='booking'>
                    <section>
                        <a href="https://www.airindia.com/">
                            <img src={Ai} className="img-fluid" alt="" />
                        </a>
                    </section>
                    <br />
                    <hr />
                    <hr />
                    <br />
                    <section>
                        <a href="https://www.akasaair.com/">
                            <img src={AA} className="img-fluid" alt="" />
                        </a>
                    </section>
                    <br />
                    <hr />
                    <hr />
                    <br />
                    <section>
                        <a href="https://www.spicejet.com/">
                        <img src={SPI} className="img-fluid" alt="" />
                        </a>
                    </section>
                    <br />
                    <hr />
                    <hr />
                    <br />
                    <section>
                        <a href="https://www.goindigo.in/">
                        <img src={Indi} className="img-fluid" alt="" />
                        </a>
                    </section>
                    <br />

                </div>
                 <img src={Ad6} className="img-fluid" alt="" />
            </main>
        </div>
    );
}
export default Bookflight;