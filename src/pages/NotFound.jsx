import error from "../media/404.avif";
const NotFound = () => {
  return (
    <div className="bg-violet-600 min-h-screen flex flex-wrap flex-col gap-10 items-center justify-center">
      <img src={error} alt="404" className="w-1/4 h-1/4 border-4 border-black" />
    </div>
  );
};

export default NotFound;