import "./Header.css";
import { FaBars } from "react-icons/fa";
import logo from "../../assets/logo.svg"; // <-- importa il logo

type HeaderProps = {
    onMenuClick: () => void;
};

const Header: React.FC<HeaderProps> = ({ onMenuClick }) => {
    return (
        <header className="app-header">
            <div className="header-left">
                <button className="menu-btn" onClick={onMenuClick}>
                    <FaBars />
                </button>
                <h1 className="app-title">Reservation Manager</h1>
            </div>
            <div className="header-right">
                <img src={logo} alt="Logo" className="app-logo" />
            </div>
        </header>
    );
};

export default Header;
