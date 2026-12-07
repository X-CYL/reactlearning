import MaPhoto from '../media/photo_ludo.jpeg';
const Photo = () => {
  return (
    <div className="bg-black bg-opacity-20 min-h-screen flex flex-col items-center justify-center">
      <h1 className="text-4xl font-bold text-red-600 mb-4 text-center">Ma photo de présentation</h1>
      <div className="flex flex-col items-center justify-center">
        <img src={MoiPic} alt="Photo de ludo refléchissant" className="w-1/2 h-1/2 border-4 border-black" />
      </div>
      <p className="text-lg text-red-600">Oui c'est moi, je sais un peu vieux pour m'y mettre, mais je m'en fout.</p>
    </div>
  );
}
export default Photo;