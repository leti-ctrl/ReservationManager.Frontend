import Header from "./components/Header/Header.tsx";
import Sidebar from "./components/Sidebar/Sidebar.tsx";
import "./index.css";
import {useState} from "react";

function App() {
    // const [message, setMessage] = useState('');
    //
    // useEffect(() => {
    //     fetch('http://localhost:7296/api/User?email=admin%40admin.com\n') // esempio endpoint
    //         .then(res => res.json())
    //         .then(data => setMessage(data.message))
    //         .catch(err => console.error(err));
    // }, []);


    const [sidebarOpen, setSidebarOpen] = useState<boolean>(false);

    return (
        <>
            <Sidebar isOpen={sidebarOpen} onClose={() => setSidebarOpen(false)} />
            <Header onMenuClick={() => setSidebarOpen(prev => !prev)} />
            <main
                style={{
                    paddingTop: "4.5rem",
                    marginLeft: window.innerWidth >= 768 ? "250px" : "0",
                    transition: "margin-left 0.3s ease",
                }}
            >
                <h2>Dashboard</h2>
                <p>Benvenuto nel gestionale in React + TS!</p>
            </main>
        </>
    );
}

export default App;
