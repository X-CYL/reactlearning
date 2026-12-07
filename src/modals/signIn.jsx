import { useState } from "react";

const SignIn = ({isVisible, onClose}) => {
    const[signin, setSignin]= useState("")
    const [pass, setPass] = useState("")
    if(!isVisible) return null;
    const handleClose = (e) => {
    if (e.target.id === "wrapper") onClose()};
        console.log(signin)
        console.log(pass)
  return (
    

    <>
    
    <div id="wrapper" onClick={handleClose} className = "fixed inset-0 bg-black bg-opacity-25 backdrop-blur-sm flex justify-center items-center">
        <div className="w-full max-w-[600px] flex flex-col items-center">
            <div className="w-full max-w-xl px-4 flex flex-col ml-auto">
            <button onClick={onClose} className="text-white text-xl ml-auto">X</button>
            </div>
            <form className="w-full border p-4 sm:p-6 rounded-md bg-blue-300"> 
                <div className="mb-4"> 
                    <label className="block text-gray-700 text-sm font-bold mb-2" htmlFor="username">Username</label>
                    <input
                        className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
                        id="username"
                        type="text"
                        placeholder="Username"
                        value={signin}
                        onChange ={(e) => setSignin(e.target.value)}
                        
                    />
                    
                </div>
                <div className="mb-6">
                    <label className="block text-gray-700 text-sm font-bold mb-2" htmlFor="current_password">Password</label>
                    <input
                        className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 mb-3 leading-tight focus:outline-none focus:shadow-outline"
                        id="password"
                        type="password"
                        placeholder="******************"
                        value={pass}
                        onChange ={(e) => setPass(e.target.value)}
                    />
                </div>
                <div className="flex items-center justify-between">
                    <button
                        className="bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded focus:outline-none focus:shadow-outline"
                        type="button"
                    >
                        Sign In
                    </button>
                    
                </div>
            </form>
        </div>
    </div>
    </> 
  );
};  

export default SignIn;