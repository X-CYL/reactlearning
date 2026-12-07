const SignUp = ({isVisible, onClose}) => {
    if (!isVisible) return null;
const handleClose = (e) => {
    if (e.target.id === "wrapper") onClose();
  }
  return (
    <div
        id="wrapper"
        onClick={handleClose}
        className="fixed inset-0 z-50 bg-black/25 backdrop-blur-sm flex justify-center items-center p-3"
    >
        <div className="w-full max-w-[600px] max-h-[90vh] overflow-y-auto">

            <div className="flex justify-end">
                <button
                    onClick={onClose}
                    className="text-white text-xl"
                >
                    X
                </button>
            </div>

            <form className="w-full border p-3 sm:p-5 rounded-md bg-blue-300">

                <div className="mb-4">
                    <label htmlFor="email" className="block font-bold mb-2">
                        E-mail
                    </label>

                    <input
                        className="w-full border rounded p-2"
                        id="email"
                        type="email"
                        placeholder="E-mail"
                    />
                </div>

                <div className="mb-4">
                    <label htmlFor="new_password" className="block font-bold mb-2">
                        Password
                    </label>

                    <input
                        className="w-full border rounded p-2"
                        id="new_password"
                        type="password"
                        placeholder="Password"
                    />
                </div>

                <div className="mb-4">
                    <label htmlFor="repeat_password" className="block font-bold mb-2">
                        Repeat Password
                    </label>

                    <input
                        className="w-full border rounded p-2"
                        id="repeat_password"
                        type="password"
                        placeholder="Repeat Password"
                    />
                </div>

                <button
                    className="bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded"
                    type="button"
                >
                    Sign Up
                </button>

            </form>
        </div>
    </div>
  );
};

export default SignUp;