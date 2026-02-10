
import React, { useState, useEffect } from 'react';
import { Screen, Recipe, WeeklyPlan, MealTime } from './types';
import HomeView from './views/HomeView';
import PantryView from './views/PantryView';
import RecipesView from './views/RecipesView';
import ListView from './views/ListView';
import ImportView from './views/ImportView';
import RecipeDetailView from './views/RecipeDetailView';
import ScannerView from './views/ScannerView';
import SettingsView from './views/SettingsView';
import PlanView from './views/PlanView';
import BottomNav from './components/BottomNav';

const App: React.FC = () => {
  const [activeScreen, setScreen] = useState<Screen>('home');
  // Empezamos con la lista de recetas vacía
  const [recipes, setRecipes] = useState<Recipe[]>([]);
  const [selectedRecipeId, setSelectedRecipeId] = useState<string | null>(null);
  const [currentDate] = useState('Lunes, 24 de Octubre');
  
  // Empezamos con el plan semanal vacío
  const [weeklyPlan, setWeeklyPlan] = useState<WeeklyPlan>({});

  // Cargar desde localStorage si existe
  useEffect(() => {
    const savedRecipes = localStorage.getItem('user_recipes');
    if (savedRecipes) {
      try {
        setRecipes(JSON.parse(savedRecipes));
      } catch (e) {
        console.error("Error cargando recetas", e);
      }
    }
  }, []);

  // Guardar en localStorage cuando cambien
  useEffect(() => {
    localStorage.setItem('user_recipes', JSON.stringify(recipes));
  }, [recipes]);

  const selectedRecipe = recipes.find(r => r.id === selectedRecipeId) || null;

  const navigateToRecipe = (recipe: Recipe) => {
    setSelectedRecipeId(recipe.id);
    setScreen('recipe-detail');
  };

  const handleToggleFavorite = (recipeId: string) => {
    setRecipes(prev => prev.map(r => 
      r.id === recipeId ? { ...r, isFavorite: !r.isFavorite } : r
    ));
  };

  const handleUpdatePlan = (dayIndex: number, mealTime: MealTime, recipeId?: string) => {
    setWeeklyPlan(prev => ({
      ...prev,
      [dayIndex]: {
        ...prev[dayIndex],
        [mealTime]: recipeId
      }
    }));
  };

  const renderScreen = () => {
    switch (activeScreen) {
      case 'home':
        return <HomeView 
          recipes={recipes}
          weeklyPlan={weeklyPlan}
          onNavigate={(screen: Screen) => setScreen(screen)} 
          onRecipeClick={navigateToRecipe} 
        />;
      case 'plan':
        return <PlanView 
          recipes={recipes}
          weeklyPlan={weeklyPlan}
          onUpdatePlan={handleUpdatePlan}
          onRecipeClick={navigateToRecipe}
          onBack={() => setScreen('home')}
        />;
      case 'pantry':
        return <PantryView onNavigate={(s: Screen) => setScreen(s)} />;
      case 'recipes':
        return <RecipesView recipes={recipes} onRecipeClick={navigateToRecipe} />;
      case 'list':
        return <ListView onOpenScanner={() => setScreen('scanner')} />;
      case 'settings':
        return <SettingsView onBack={() => setScreen('home')} />;
      case 'import':
        return <ImportView 
          onCancel={() => setScreen('home')} 
          onComplete={(r: Partial<Recipe>) => { 
            const newRecipe: Recipe = {
              id: Math.random().toString(36).substr(2, 9),
              name: r.name || 'Nueva Receta IA',
              description: r.description || 'Generada con Chef AI',
              image: 'https://images.unsplash.com/photo-1498837167922-ddd27525d352?auto=format&fit=crop&w=800&q=80',
              time: r.time || '30 min',
              difficulty: (r.difficulty as any) || 'Media',
              category: r.category || 'General',
              tags: r.tags || ['IA'],
              ingredients: r.ingredients || [],
              steps: r.steps || [],
              isFavorite: true,
              nutritionalInfo: r.nutritionalInfo
            };
            setRecipes(prev => [newRecipe, ...prev]);
            setScreen('recipes');
          }} 
        />;
      case 'recipe-detail':
        return selectedRecipe ? (
          <RecipeDetailView 
            recipe={selectedRecipe} 
            onBack={() => setScreen('home')} 
            onToggleFavorite={() => handleToggleFavorite(selectedRecipe.id)}
          />
        ) : null;
      case 'scanner':
        return <ScannerView onCancel={() => setScreen('list')} onResult={(items: string[]) => { alert(`Escaneados: ${items.join(', ')}`); setScreen('list'); }} />;
      default:
        return (
          <div className="flex flex-col items-center justify-center min-h-[60vh] text-center p-8">
            <span className="material-symbols-outlined text-6xl text-slate-200 mb-4">construction</span>
            <h2 className="text-xl font-bold">Próximamente</h2>
            <p className="text-slate-500">Esta pantalla está en desarrollo.</p>
            <button onClick={() => setScreen('home')} className="mt-6 text-primary font-bold">Volver al inicio</button>
          </div>
        );
    }
  };

  const getPageTitle = () => {
    switch(activeScreen) {
      case 'home': return '¡Hola, Chef!';
      case 'plan': return 'Mi Planificador';
      case 'recipes': return 'Mis Recetas';
      case 'pantry': return 'Mi Despensa';
      case 'list': return 'Lista de Compra';
      case 'settings': return 'Ajustes';
      case 'recipe-detail': return '';
      default: return 'Receta IA';
    }
  };

  const showNavbar = !['import', 'recipe-detail', 'scanner', 'settings', 'plan'].includes(activeScreen);
  const showHeader = !['import', 'recipe-detail', 'scanner', 'settings', 'plan'].includes(activeScreen);

  return (
    <div className="relative flex min-h-screen w-full flex-col bg-background-light dark:bg-background-dark overflow-x-hidden max-w-[480px] mx-auto shadow-2xl">
      {showHeader && (
        <header className="sticky top-0 z-50 bg-background-light/80 dark:bg-background-dark/80 backdrop-blur-md px-6 pt-12 pb-4">
          <div className="flex justify-between items-center">
            <div className="flex items-center gap-3">
              <div className="size-10 rounded-full bg-secondary/20 flex items-center justify-center overflow-hidden ring-2 ring-white dark:ring-slate-800">
                <img src="https://picsum.photos/seed/chef/100" className="w-full h-full object-cover" alt="Avatar" />
              </div>
              <div>
                <h1 className="text-xl font-bold leading-none tracking-tight">{getPageTitle()}</h1>
                <p className="text-[10px] font-bold uppercase tracking-widest text-slate-400 mt-1">{currentDate}</p>
              </div>
            </div>
            <div className="flex gap-2">
              <button className="size-10 rounded-full bg-white dark:bg-slate-800 shadow-sm flex items-center justify-center border border-slate-100 dark:border-slate-700">
                <span className="material-symbols-outlined text-slate-600 dark:text-slate-300 text-xl">search</span>
              </button>
              <button 
                onClick={() => setScreen('settings')}
                className="size-10 rounded-full bg-white dark:bg-slate-800 shadow-sm flex items-center justify-center border border-slate-100 dark:border-slate-700 active:bg-slate-50"
              >
                <span className="material-symbols-outlined text-slate-600 dark:text-slate-300 text-xl">settings</span>
              </button>
            </div>
          </div>
        </header>
      )}

      <main className={`px-6 mt-2 flex-1 pb-32 ${!showHeader ? 'pt-4' : ''}`}>
        {renderScreen()}
      </main>

      {showNavbar && (
        <BottomNav activeScreen={activeScreen} setScreen={setScreen} />
      )}
    </div>
  );
};

export default App;
