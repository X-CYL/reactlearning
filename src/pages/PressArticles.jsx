import ArticlesCard from '../micro/ArticlesCard';
const PressArticles = () => {
  return (
    <div className="bg-black bg-opacity-20 min-h-screen flex flex-col ">
      <h1 className="text-4xl font-bold text-red-600 mb-4 text-center">Articles de presse</h1>
      <div className="flex flex-col items-center justify-center">
        <ArticlesCard />
      </div>
    </div>
  );
};

export default PressArticles;