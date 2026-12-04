const LogInForm = () => {
  return (
    <div className="flex flex-col items-center min-h-screen py-2">
      <h1 className="text-3xl font-bold text-yellow-600">Log In</h1>
      <form className="flex flex-col gap-1 border p-4 rounded-md bg-red-200" id="loginForm" >
        <label htmlFor="username">Username:</label>
        <input type="text" id="username" name="username" placeholder="Enter your username" />
        <br />
        <label htmlFor="password" className="text-black">
          Password:
        </label>
        <input type="password" id="password" name="password" placeholder="**************"/>
      </form>
      <p>Not registered? <Link to="/signup">Sign up here</Link></p>
    </div>
  );
};

export default LogInForm;