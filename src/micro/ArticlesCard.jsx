

import { useState } from 'react';
import { ArticlesArray } from '../media/ArticlesArray';

function ArticleCard() {
  const [selectedImage, setSelectedImage] = useState(null);

  return (
    <>
      {/*cette partie affiche les images sur la page en y declarant l'image en tant un bouton  en l entourant d'une balise bouton*/}

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 m-2">
        {ArticlesArray.map((article) => ( 
          <div key={article.id} className="bg-blue-200 rounded-lg shadow-md p-4">
            <h2 className="text-xl font-bold mb-2 text-center">{article.title}</h2>
            <div className="flex justify-center mb-4">
                {/*on cree un bouton qui se trouve être l'image qui sert de bouton */}
              <button type="button" onClick={() => setSelectedImage(article)} className="cursor-zoom-in">
                <img src={article.image} alt={article.alt || article.title} className="h-48 w-48 object-cover border-4 border-black rounded-xl"/>
              </button>
            </div>
            <p className="text-gray-700 text-center">{article.content}</p>
          </div>
        ))}
      </div>
                                             {/*jusqu'ici */}

                                           {/* MODALE IMAGE */}
      {selectedImage && (     /* equivavaut a dire : if(selectedImage) {//afficher la modale} */
        <div onClick={() => setSelectedImage(null)} className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex justify-center items-center p-4">
          <div onClick={(e) => e.stopPropagation()} className="relative flex flex-col items-center">
            {/* BOUTON FERMER */}
            <button onClick={() => setSelectedImage(null)} className="text-white text-3xl font-bold self-end mb-2 hover:text-gray-300" aria-label="Fermer l'image">
              &times; {/*C'est une entité HTML qui représente le symbole multiplication : X on peux mettre une coix a la place de &times;*/}
            </button>

            {/* IMAGE AGRANDIE */}
            <img src={selectedImage.image} alt={selectedImage.alt || selectedImage.title} /*valeur de remplacement ou cas ou alt n'est pas renseigné, affiche le titre a la place */ 
                 className="max-w-[90vw] max-h-[85dvh] object-contain rounded-lg shadow-2xl"/>

            {/* TITRE */}
            <p className="text-white text-center mt-3 text-lg">{selectedImage.title}</p>
          </div>
        </div>
      )}
    </>
  );
}

export default ArticleCard;
