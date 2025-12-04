import {Outlet} from "react-router-dom";
import Sidebar from "../components/partials/Sidebar.jsx";
import Header from "../components/partials/Header.jsx";
function MainLayout() {
    return (
    <div className="layout-wrapper layout-content-navbar">
        <div id="layout-container">
        <Sidebar />

        <div className="layout-page">
            <Header />

            <div className="content-wrapper">
            <div className="container-xxl flex-grow-1 container-p-y">
                <Outlet />
            </div>
            </div>
        </div>
        </div>
    </div>
    );
}

export default MainLayout;