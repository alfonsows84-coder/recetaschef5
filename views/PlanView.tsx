
import React, { useState } from 'react';
import { Recipe, WeeklyPlan, MealTime } from '../types';

interface PlanViewProps {
  recipes: Recipe[];
  weeklyPlan: WeeklyPlan;
  onUpdatePlan: (dayIndex: number, mealTime: MealTime, recipeId?: string) => void;
  onRecipeClick: (recipe: Recipe) => void;
  onBack: () => void;
}

const FULL_DAYS = ['Lunes', 'Martes', 'Miércoles', 'Jueves', 'Viernes', 'Sábado', 'Domingo'];
const SHORT_DAYS = ['LUN', 'MAR', 'MIÉ', 'JUE', 'VIE', 'SÁB', 'DOM'];
const MEAL_TYPES: { type: MealTime; label: string; icon: string; color: string; bgColor: string }[] = [
  { type: 'breakfast', label: 'Desayuno', icon: 'wb_twilight', color: 'text-secondary', bgColor: 'bg-secondary/10' },
  { type: 'lunch', label: 'Almuerzo', icon: 'sunny', color: 'text-primary', bgColor: 'bg-primary/10' },
  { type: 'dinner', label: 'Cena', icon: 'dark_mode', color: 'text-blue-400', bgColor: 'bg-blue-400/10' }
];

const PlanView: React.FC<PlanViewProps> = ({ recipes, weeklyPlan, onUpdatePlan, onRecipeClick, onBack }) => {
  const [focusedDay, setFocusedDay] = useState<number | null>(null);
  const [showPicker, setShowPicker] = useState<{ open: boolean; dayIndex?: number; mealTime?: MealTime }>({ open: false });

  const handleSelectRecipe = (recipeId: string) => {
    if (showPicker.dayIndex !== undefined && showPicker.mealTime) {
      onUpdatePlan(showPicker.dayIndex, showPicker.mealTime, recipeId);
      setShowPicker({ open: false });
    }
  };

  const getDayRecipes = (dayIdx: number) => {
    const plan = (weeklyPlan as any)[dayIdx] || { breakfast: undefined, lunch: undefined, dinner: undefined };
    return {
      breakfast: recipes.find(r => r.id === plan.breakfast),
      lunch: recipes.find(r => r.id === plan.lunch),
      dinner: recipes.find(r => r.id === plan.dinner)
    };
  };

  const calculateKcal = (dayIdx: number) => {
    const { breakfast, lunch, dinner } = getDayRecipes(dayIdx);
    return (breakfast?.nutritionalInfo?.kcal || 0) + (lunch?.nutritionalInfo?.kcal || 0) + (dinner?.nutritionalInfo?.kcal || 0);
  };

  if (focusedDay !== null) {
    const dayName = FULL_DAYS[focusedDay];
    const dayPlan = (weeklyPlan as any)[focusedDay] || {};
    const totalKcal = calculateKcal(focusedDay);

    return (
      <div className="fixed inset-0 z-[60] bg-background-light dark:bg-background-dark animate-in fade-in slide-in-from-bottom-10 duration-300 flex flex-col">
        <header className="px-6 pt-12 pb-6 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <button 
              onClick={() => setFocusedDay(null)}
              className="size-10 rounded-full bg-slate-100 dark:bg-slate-800 flex items-center justify-center active:scale-90 transition-transform"
            >
              <span className="material-symbols-outlined">close</span>
            </button>
            <div>
              <h1 className="text-2xl font-black">{dayName}</h1>
              <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">{24 + focusedDay} de Octubre</p>
            </div>
          </div>
          {totalKcal > 0 && (
            <div className="bg-primary/10 px-4 py-1.5 rounded-full border border-primary/20">
              <span className="text-xs font-black text-primary">{totalKcal} kcal</span>
            </div>
          )}
        </header>

        <div className="flex-1 px-6 space-y-8 overflow-y-auto pb-10 no-scrollbar">
          {MEAL_TYPES.map((meal) => {
            const recipeId = dayPlan[meal.type];
            const recipe = recipes.find(r => r.id === recipeId);

            return (
              <div key={meal.type} className="space-y-3">
                <div className="flex items-center gap-2 px-1">
                  <span className={`material-symbols-outlined text-xl ${meal.color}`}>{meal.icon}</span>
                  <h3 className="font-extrabold text-sm uppercase tracking-widest opacity-60">{meal.label}</h3>
                </div>

                {recipe ? (
                  <div 
                    onClick={() => onRecipeClick(recipe)}
                    className="relative bg-white dark:bg-slate-800 rounded-[2.5rem] p-5 flex items-center gap-5 shadow-lg shadow-slate-200/50 dark:shadow-none border border-slate-100 dark:border-slate-700 active:scale-[0.98] transition-all cursor-pointer"
                  >
                    <img src={recipe.image} className="size-24 rounded-3xl object-cover shadow-md" alt="" />
                    <div className="flex-1 min-w-0">
                      <h4 className="font-bold text-xl truncate mb-1">{recipe.name}</h4>
                      <div className="flex items-center gap-3 text-slate-400">
                        <div className="flex items-center gap-1">
                          <span className="material-symbols-outlined text-sm">schedule</span>
                          <span className="text-xs font-bold">{recipe.time}</span>
                        </div>
                        <div className="flex items-center gap-1">
                          <span className="material-symbols-outlined text-sm">local_fire_department</span>
                          <span className="text-xs font-bold">{recipe.nutritionalInfo?.kcal || 350} kcal</span>
                        </div>
                      </div>
                    </div>
                    <button 
                      onClick={(e) => { e.stopPropagation(); onUpdatePlan(focusedDay, meal.type, undefined); }}
                      className="size-10 rounded-full bg-slate-50 dark:bg-slate-700 flex items-center justify-center text-slate-300 hover:text-danger active:bg-danger/10 transition-colors"
                    >
                      <span className="material-symbols-outlined">delete</span>
                    </button>
                  </div>
                ) : (
                  <button 
                    onClick={() => setShowPicker({ open: true, dayIndex: focusedDay, mealTime: meal.type })}
                    className="w-full h-28 border-2 border-dashed border-slate-200 dark:border-slate-700 rounded-[2.5rem] flex flex-col items-center justify-center gap-1 text-slate-400 hover:border-primary hover:text-primary transition-all active:bg-primary/5 group"
                  >
                    <span className="material-symbols-outlined text-3xl group-hover:scale-110 transition-transform">add_circle</span>
                    <span className="text-xs font-bold uppercase tracking-tighter">Planificar {meal.label}</span>
                  </button>
                )}
              </div>
            );
          })}
        </div>
        
        {showPicker.open && (
          <div className="fixed inset-0 z-[100] bg-black/60 backdrop-blur-sm flex items-end">
            <div className="w-full max-w-[480px] bg-background-light dark:bg-slate-900 rounded-t-[3rem] p-8 max-h-[80vh] overflow-y-auto no-scrollbar animate-in slide-in-from-bottom duration-300 mx-auto">
              <div className="flex justify-between items-center mb-6">
                <div>
                  <h3 className="text-2xl font-black">Elegir Receta</h3>
                  <p className="text-sm text-slate-500">¿Qué comerás el {dayName}?</p>
                </div>
                <button onClick={() => setShowPicker({ open: false })} className="size-10 rounded-full bg-slate-100 dark:bg-slate-800 flex items-center justify-center">
                  <span className="material-symbols-outlined">close</span>
                </button>
              </div>
              <div className="space-y-4">
                {recipes.map(recipe => (
                  <div key={recipe.id} onClick={() => handleSelectRecipe(recipe.id)} className="flex items-center gap-4 p-4 bg-white dark:bg-slate-800 rounded-3xl border border-slate-100 dark:border-slate-700 active:bg-primary/5 cursor-pointer shadow-sm">
                    <img src={recipe.image} className="size-16 rounded-2xl object-cover" alt="" />
                    <div className="flex-1 min-w-0">
                      <h4 className="font-bold truncate">{recipe.name}</h4>
                      <p className="text-xs text-slate-400 font-bold uppercase">{recipe.time} • {recipe.difficulty}</p>
                    </div>
                    <span className="material-symbols-outlined text-primary">add_circle</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}
      </div>
    );
  }

  return (
    <div className="flex flex-col min-h-screen -mx-6 bg-background-light dark:bg-background-dark overflow-hidden">
      <header className="px-6 pt-12 pb-8">
        <div className="flex items-center justify-between mb-2">
          <div className="flex items-center gap-4">
            <button onClick={onBack} className="size-10 rounded-full bg-white dark:bg-slate-800 shadow-sm flex items-center justify-center border border-slate-100 dark:border-slate-700 active:scale-90 transition-transform">
              <span className="material-symbols-outlined">arrow_back</span>
            </button>
            <h1 className="text-3xl font-black tracking-tighter">Mi Semana</h1>
          </div>
          <button className="size-10 rounded-full bg-primary text-background-dark flex items-center justify-center shadow-lg shadow-primary/20">
            <span className="material-symbols-outlined">calendar_month</span>
          </button>
        </div>
        <p className="text-slate-400 font-bold uppercase tracking-widest text-[10px] ml-14">Octubre 2023 • Semana 43</p>
      </header>

      <div className="flex-1 flex items-center overflow-x-auto no-scrollbar snap-x snap-mandatory px-6 gap-6 pb-20">
        {FULL_DAYS.map((dayName, idx) => {
          const dayRecipes = getDayRecipes(idx);
          const totalKcal = calculateKcal(idx);
          const hasRecetas = dayRecipes.breakfast || dayRecipes.lunch || dayRecipes.dinner;

          return (
            <div 
              key={idx}
              onClick={() => setFocusedDay(idx)}
              className="min-w-[280px] h-[480px] snap-center bg-white dark:bg-slate-800 rounded-[3.5rem] shadow-xl shadow-slate-200/60 dark:shadow-none border border-slate-100 dark:border-slate-700 p-8 flex flex-col cursor-pointer active:scale-[0.98] transition-all relative overflow-hidden group"
            >
              <div className="absolute -top-10 -right-10 size-40 bg-primary/5 rounded-full blur-3xl group-hover:bg-primary/10 transition-all"></div>
              
              <div className="flex justify-between items-start mb-8 relative z-10">
                <div>
                  <h2 className="text-3xl font-black tracking-tight">{SHORT_DAYS[idx]}</h2>
                  <p className="text-sm font-bold text-slate-400">{24 + idx} Oct</p>
                </div>
                {totalKcal > 0 && (
                  <div className="text-right">
                    <p className="text-lg font-black text-primary leading-none">{totalKcal}</p>
                    <p className="text-[10px] font-bold text-slate-400 uppercase">kcal</p>
                  </div>
                )}
              </div>

              <div className="flex-1 space-y-6 relative z-10">
                {MEAL_TYPES.map(m => {
                  const recipe = (dayRecipes as any)[m.type];
                  return (
                    <div key={m.type} className="flex items-center gap-4">
                      <div className={`size-12 rounded-2xl ${m.bgColor} ${m.color} flex items-center justify-center shrink-0 shadow-sm`}>
                        <span className="material-symbols-outlined">{m.icon}</span>
                      </div>
                      <div className="min-w-0">
                        <p className="text-[10px] font-black text-slate-300 uppercase tracking-widest">{m.label}</p>
                        {recipe ? (
                          <h3 className="font-bold text-sm truncate text-slate-700 dark:text-slate-200">{recipe.name}</h3>
                        ) : (
                          <p className="text-xs font-bold text-slate-200 dark:text-slate-600">Vacio</p>
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>

              <div className="mt-8 flex -space-x-3 relative z-10">
                {[dayRecipes.breakfast, dayRecipes.lunch, dayRecipes.dinner].filter(Boolean).map((r, i) => (
                  <img key={i} src={r?.image} className="size-12 rounded-2xl object-cover border-4 border-white dark:border-slate-800 shadow-md transition-transform hover:-translate-y-1" alt="" />
                ))}
                {!hasRecetas && (
                  <div className="size-12 rounded-2xl bg-slate-50 dark:bg-slate-900 border-2 border-dashed border-slate-200 dark:border-slate-700 flex items-center justify-center text-slate-300">
                    <span className="material-symbols-outlined text-sm">add</span>
                  </div>
                )}
              </div>

              <button className="absolute bottom-8 right-8 size-12 bg-slate-50 dark:bg-slate-900 rounded-full flex items-center justify-center text-slate-300 group-hover:bg-primary group-hover:text-background-dark transition-all shadow-sm">
                <span className="material-symbols-outlined">expand_content</span>
              </button>
            </div>
          );
        })}
        <div className="min-w-[40px]"></div>
      </div>

      <div className="px-10 pb-12 text-center">
        <div className="flex justify-center gap-1.5 mb-4">
          {FULL_DAYS.map((_, i) => (
            <div key={i} className={`h-1.5 rounded-full transition-all ${i === 0 ? 'w-6 bg-primary' : 'w-1.5 bg-slate-200 dark:bg-slate-700'}`}></div>
          ))}
        </div>
        <p className="text-xs font-bold text-slate-400 uppercase tracking-widest">Desliza para explorar tu semana</p>
      </div>
    </div>
  );
};

export default PlanView;
