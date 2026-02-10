
import React from 'react';
import { Recipe } from '../types';

interface RecipeDetailViewProps {
  recipe: Recipe;
  onBack: () => void;
  onToggleFavorite: () => void;
}

const RecipeDetailView: React.FC<RecipeDetailViewProps> = ({ recipe, onBack, onToggleFavorite }) => {
  return (
    <div className="flex flex-col pb-10 -mt-2">
      <div className="relative h-80 -mx-6 mb-6">
        <img src={recipe.image} className="w-full h-full object-cover" alt={recipe.name} />
        <div className="absolute top-12 left-6 right-6 flex justify-between">
          <button onClick={onBack} className="size-10 bg-white/30 backdrop-blur-xl rounded-full flex items-center justify-center text-white border border-white/20 active:scale-90 transition-transform">
            <span className="material-symbols-outlined">arrow_back</span>
          </button>
          <button 
            onClick={onToggleFavorite}
            className={`size-10 backdrop-blur-xl rounded-full flex items-center justify-center border border-white/20 active:scale-90 transition-all ${recipe.isFavorite ? 'bg-primary/80 text-background-dark' : 'bg-white/30 text-white'}`}
          >
            <span className={`material-symbols-outlined ${recipe.isFavorite ? 'fill-1' : ''}`} style={{ fontVariationSettings: recipe.isFavorite ? "'FILL' 1" : "" }}>
              {recipe.isFavorite ? 'favorite' : 'favorite'}
            </span>
          </button>
        </div>
        <div className="absolute bottom-0 left-0 right-0 h-24 bg-gradient-to-t from-background-light dark:from-background-dark to-transparent"></div>
      </div>

      <div className="px-1">
        <div className="flex items-center justify-between mb-3">
          <div className="flex gap-2">
            {recipe.tags.map((tag: string) => (
              <span key={tag} className="px-3 py-1 bg-primary/10 text-primary text-[10px] font-black rounded-full uppercase">
                {tag}
              </span>
            ))}
          </div>
          <button 
            onClick={onToggleFavorite}
            className={`flex items-center gap-1.5 px-4 py-2 rounded-2xl text-xs font-bold transition-all ${recipe.isFavorite ? 'bg-primary/10 text-primary border border-primary/20' : 'bg-slate-100 dark:bg-slate-800 text-slate-500 border border-slate-200 dark:border-slate-700'}`}
          >
            <span className={`material-symbols-outlined text-sm ${recipe.isFavorite ? 'fill-1' : ''}`} style={{ fontVariationSettings: recipe.isFavorite ? "'FILL' 1" : "" }}>
              {recipe.isFavorite ? 'favorite' : 'favorite_border'}
            </span>
            {recipe.isFavorite ? 'Guardada' : 'Guardar Receta'}
          </button>
        </div>
        
        <h1 className="text-3xl font-extrabold tracking-tight mb-2 leading-tight">{recipe.name}</h1>
        <p className="text-slate-500 dark:text-slate-400 mb-6 leading-relaxed">{recipe.description}</p>

        <div className="grid grid-cols-3 gap-4 mb-8">
          <div className="bg-white dark:bg-slate-800 p-4 rounded-3xl text-center border border-slate-100 dark:border-slate-700 shadow-sm">
            <span className="material-symbols-outlined text-secondary block mb-1">schedule</span>
            <span className="text-sm font-bold block">{recipe.time}</span>
            <span className="text-[10px] text-slate-400 uppercase font-black">Tiempo</span>
          </div>
          <div className="bg-white dark:bg-slate-800 p-4 rounded-3xl text-center border border-slate-100 dark:border-slate-700 shadow-sm">
            <span className="material-symbols-outlined text-primary block mb-1">bar_chart</span>
            <span className="text-sm font-bold block">{recipe.difficulty}</span>
            <span className="text-[10px] text-slate-400 uppercase font-black">Nivel</span>
          </div>
          <div className="bg-white dark:bg-slate-800 p-4 rounded-3xl text-center border border-slate-100 dark:border-slate-700 shadow-sm">
            <span className="material-symbols-outlined text-orange-400 block mb-1">local_fire_department</span>
            <span className="text-sm font-bold block">{recipe.nutritionalInfo?.kcal || 350}</span>
            <span className="text-[10px] text-slate-400 uppercase font-black">kcal</span>
          </div>
        </div>

        <section className="mb-8">
          <h2 className="text-xl font-bold mb-4">Ingredientes</h2>
          <div className="space-y-3">
            {recipe.ingredients.length > 0 ? recipe.ingredients.map((ing: { name: string; amount: string; used?: boolean }, i: number) => (
              <div key={i} className="flex items-center justify-between p-4 bg-white dark:bg-slate-800 rounded-2xl border border-slate-100 dark:border-slate-700">
                <div className="flex items-center gap-3">
                  <div className={`size-5 rounded-full border-2 flex items-center justify-center ${ing.used ? 'bg-primary border-primary' : 'border-slate-200 dark:border-slate-600'}`}>
                    {ing.used && <span className="material-symbols-outlined text-[10px] text-background-dark font-bold">check</span>}
                  </div>
                  <span className={`text-sm font-semibold ${ing.used ? 'text-slate-400 line-through' : ''}`}>{ing.name}</span>
                </div>
                <span className="text-xs font-bold text-slate-400">{ing.amount}</span>
              </div>
            )) : <p className="text-slate-400 italic">No hay detalles de ingredientes disponibles.</p>}
          </div>
        </section>

        <section className="mb-10">
          <h2 className="text-xl font-bold mb-4">Preparación</h2>
          <div className="space-y-6">
            {recipe.steps.length > 0 ? recipe.steps.map((step: string, i: number) => (
              <div key={i} className="flex gap-4">
                <div className="shrink-0 size-8 bg-primary/20 text-primary rounded-full flex items-center justify-center font-black text-sm">
                  {i + 1}
                </div>
                <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed pt-1">
                  {step}
                </p>
              </div>
            )) : <p className="text-slate-400 italic">Pasos no disponibles para esta receta.</p>}
          </div>
        </section>
        
        <button className="w-full h-14 bg-primary text-background-dark rounded-full font-black text-lg shadow-xl shadow-primary/20 flex items-center justify-center gap-2 active:scale-[0.98] transition-all">
          <span className="material-symbols-outlined">restaurant</span> ¡Empezar a cocinar!
        </button>
      </div>
    </div>
  );
};

export default RecipeDetailView;
