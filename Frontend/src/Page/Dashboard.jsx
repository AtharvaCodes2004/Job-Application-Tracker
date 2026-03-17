import { Link } from "react-router-dom";
import Register from "./Register";
import {LogIn } from "lucide-react";
import { NotebookPen } from 'lucide-react';

function Dashboard() {
    return ( 
        <>
        <div className="flex justify-center items-center min-h-screen gap-4">
            {/* <Register/>
            <Login/> */}
            <button className="font-thin bg-blue-500 p-3 rounded-md cursor-pointer border-transparent hover:bg-blue-700 text-sm flex items-center gap-2">
                <Link to={"/auth/register"} className="flex items-center"><NotebookPen/>Register</Link>
            </button>
            <button className="font-thin bg-green-500 p-3 rounded-md cursor-pointer border-transparent hover:bg-green-700 text-sm flex items-center gap-2">
                <Link to={"/auth/login"} className="flex items-center"><LogIn className="size-6"/>Login</Link>
            </button>
        </div>
        </>
     );
}

export default Dashboard;