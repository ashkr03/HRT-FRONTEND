import { Outlet } from "react-router-dom";
import Header from "./header";
import Footer from "./footer";

function Master() {
    return (
        <div className="mas">
            <Header />
            <Outlet />
            <Footer />
        </div>
    );
}
export default Master;