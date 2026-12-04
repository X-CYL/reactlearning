const SignUp = ({isVisible, onClose}) => {
    if (!isVisible) return null;
const handleClose = (e) => {
    if (e.target.id === "wrapper") onClose();
  }
  return (
    <div id="wrapper" onClick={handleClose} className="fixed inset-0 bg-black bg-opacity-25 backdrop-blur-sm flex justify-center items-center">
        <div className="flex flex-col items-center"> 
            <div className="w-[600px] flex flex-col">
                <button onClick={onClose} className="text-white text-xl ml-auto">X</button>
            </div>
            <form className="w-full max-w-xl border p-4 rounded-md bg-blue-300">
                <div className="mb-4">
                    <label
                        className="block text-gray-700 text-sm font-bold mb-2"
                        htmlFor="E-mail"
                    >
                        E-mail
                    </label>
                    <input
                    className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
                    id="username"
                    type="text"
                    placeholder="E-mail"
                    />
                </div>
                <div className="mb-2">
                    <label
                    className="block text-gray-700 text-sm font-bold mb-2"
                    htmlFor="password"
                    >Password
                    </label>
                    <input
                    className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 mb-3 leading-tight focus:outline-none focus:shadow-outline"
                    id="password"
                    type="password"
                    placeholder="******************"
                    />
                </div>
                <div className="mb-6 ">
                    <label
                    className="block text-gray-700 text-sm font-bold mb-2"
                    htmlFor="password"
                    >Repeat Password
                    </label>
                    <input
                    className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 mb-3 leading-tight focus:outline-none focus:shadow-outline"
                    id="password"
                    type="password"
                    placeholder="******************"
                    />
                </div>
        <div className="flex items-center justify-between">
          <button
            className="bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded focus:outline-none focus:shadow-outline"
            type="button"
          >
            Sign Up
          </button>
        </div>
      </form>
    </div>
    </div>
  );
};

export default SignUp;