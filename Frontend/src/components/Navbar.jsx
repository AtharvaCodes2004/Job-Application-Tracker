import { useNavigate, Link, useLocation } from "react-router-dom";
import { useUserStore } from "../Store/useUserStore";
import { LogOut } from 'lucide-react';

function Navbar() {
    const {logout} = useUserStore()
    const navigate = useNavigate()
    const location = useLocation()

    const handleLogout = async(e)=>{
        e.preventDefault()
        const success = await logout
        if(success){
            navigate("/")
        }
    }
    return ( 
        <>
            <nav className="bg-gradient-to-r from-cyan-500 to-blue-500 p-5">
                <div className="text-4xl font-mono text-white flex items-center justify-between"><h1>getAJob</h1>
                {location.pathname === "/home" && <button onClick={handleLogout} className="text-white font-thin bg-red-500 p-3 rounded-md cursor-pointer border-transparent hover:bg-red-700 text-sm flex items-center gap-2"><LogOut className="size-6"/>logout</button>}
                </div>
            </nav>
        </>
     );
}

export default Navbar;