// src/components/Sidebar/Sidebar.tsx
import React from "react";
import "./Sidebar.css";
import { FaHome, FaBed, FaCalendarAlt, FaUser, FaTimes } from "react-icons/fa";

type SidebarProps = {
    isOpen: boolean;
    onClose: () => void;
};

const Sidebar: React.FC<SidebarProps> = ({ isOpen, onClose }) => {
    return (
        <aside className={`sidebar ${isOpen ? "open" : ""}`}>
            {/* Pulsante chiusura solo su mobile */}
            <button className="close-btn" onClick={onClose}>
                <FaTimes />
            </button>
            <nav>
                <ul>
                    <li>
                        <a href="#">
                            <FaHome className="icon" />
                            Dashboard
                        </a>
                    </li>
                    <li>
                        <a href="#">
                            <FaBed className="icon" />
                            Stanze
                        </a>
                    </li>
                    <li>
                        <a href="#">
                            <FaCalendarAlt className="icon" />
                            Prenotazioni
                        </a>
                    </li>
                    <li>
                        <a href="#">
                            <FaUser className="icon" />
                            Utenti
                        </a>
                    </li>
                </ul>
            </nav>
        </aside>
    );
};

export default Sidebar;
