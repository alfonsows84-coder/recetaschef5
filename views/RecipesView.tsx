
import React, { useState } from 'react';
import { CATEGORIES } from '../mockData';
import { Recipe } from '../types';

interface RecipesViewProps {
  recipes: Recipe[];
  onRecipeClick: (recipe: Recipe) => void;
}

const RecipesView: React.FC<RecipesViewProps> = ({ recipes, onRecipeClick }) => {
  const [activeCategory, setActiveCategory] = useState('Todo');

  const filteredRecipes = activeCategory === 'Todo' 
    ? recipes 
    : recipes.filter((r: Recipe) => r.category === activeCategory);

  return (
    <div className="flex flex-col gap-6">
      {/* Search & Filter */}
      <div className="relative">
        <span className="material-symbols-outlined absolute left-4 top-1/2 -translate-y-1/2 text-slate-400">search</span>
        <input 
          type="text" 
          placeholder="Buscar recetas por ingrediente..."
          className="w-full bg-white dark:bg-slate-800 border-none rounded-2xl py-4 pl-12 pr-4 text-sm focus:ring-2 focus:ring-primary shadow-sm"
        />
      </div>

      {/* Categories Scroller */}
      {recipes.length > 0 && (
        <div className="flex gap-3 overflow-x-auto no-scrollbar -mx-6 px-6 pb-2">
          {CATEGORIES.map((cat: string) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`px-5 py-2.5 rounded-full text-sm font-bold whitespace-nowrap transition-all ${
                activeCategory === cat 
                  ? 'bg-primary text-background-dark shadow-lg shadow-primary/20' 
                  : 'bg-white dark:bg-slate-800 text-slate-500 border border-slate-100 dark:border-slate-700'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      )}

      {/* Grid */}
      <div className="grid grid-cols-1 gap-6 pb-10">
        {filteredRecipes.length > 0 ? filteredRecipes.map((recipe: Recipe) => (
          <div key={recipe.id} 
               onClick={() => onRecipeClick(recipe)}
               className="bg-white dark:bg-slate-800 rounded-[2.5rem] overflow-hidden shadow-sm border border-slate-100 dark:border-slate-700 cursor-pointer active:scale-[0.99] transition-all">
            <div className="relative h-56">
              <img src={recipe.image} className="w-full h-full object-cover" alt={recipe.name} />
              <button className={`absolute top-5 right-5 size-10 backdrop-blur-md rounded-full flex items-center justify-center border border-white/20 transition-colors ${recipe.isFavorite ? 'bg-primary text-background-dark' : 'bg-white/20 text-white'}`}>
                <span className={`material-symbols-outlined ${recipe.isFavorite ? 'fill-1' : ''}`} style={{ fontVariationSettings: recipe.isFavorite ? "'FILL' 1" : "" }}>favorite</span>
              </button>
              <div className="absolute bottom-4 left-4 flex gap-2">
                <span className="px-3 py-1 bg-white/90 backdrop-blur-sm rounded-full text-[10px] font-bold text-background-dark flex items-center gap-1">
                  <span className="material-symbols-outlined text-sm">schedule</span> {recipe.time}
                </span>
                <span className="px-3 py-1 bg-white/90 backdrop-blur-sm rounded-full text-[10px] font-bold text-background-dark flex items-center gap-1">
                  <span className="material-symbols-outlined text-sm">bar_chart</span> {recipe.difficulty}
                </span>
              </div>
            </div>
            <div className="p-6">
              <div className="flex justify-between items-center mb-2">
                <h3 className="text-xl font-bold tracking-tight">{recipe.name}</h3>
                <div className="flex text-secondary">
                  <span className="material-symbols-outlined text-sm fill-1">star</span>
                  <span className="material-symbols-outlined text-sm fill-1">star</span>
                  <span className="material-symbols-outlined text-sm fill-1">star</span>
                  <span className="material-symbols-outlined text-sm fill-1">star</span>
                  <span className="material-symbols-outlined text-sm">star</span>
                </div>
              </div>
              <p className="text-sm text-slate-500 dark:text-slate-400 line-clamp-2 leading-relaxed mb-4">
                {recipe.description}
              </p>
              <div className="flex items-center justify-between">
                <div className="flex -space-x-2">
                  {[1,2,3].map(i => (
                    <img key={i} src={`https://picsum.photos/seed/${recipe.id+i}/100`} className="size-6 rounded-full border-2 border-white dark:border-slate-800" alt="user" />
                  ))}
                  <span className="text-[10px] text-slate-400 ml-4">+12 han cocinado esto</span>
                </div>
                <button className="text-primary font-bold text-sm flex items-center gap-1">
                  Ver Receta <span className="material-symbols-outlined text-sm">arrow_forward</span>
                </button>
              </div>
            </div>
          </div>
        )) : (
          <div className="flex flex-col items-center justify-center py-20 text-center px-10">
            <span className="material-symbols-outlined text-6xl text-slate-200 mb-4">book_5</span>
            <h3 className="text-xl font-bold mb-2">Libro de recetas vacío</h3>
            <p className="text-sm text-slate-400">Aún no has guardado ninguna receta. Pulsa el botón + para empezar.</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default RecipesView;
