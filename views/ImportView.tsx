
import React, { useState } from 'react';
import { extractRecipeFromText, generateRecipeFromPrompt } from '../geminiService';
import { Recipe } from '../types';

interface ImportViewProps {
  onComplete: (recipe: Partial<Recipe>) => void;
  onCancel: () => void;
}

type Mode = 'import' | 'generate';

const ImportView: React.FC<ImportViewProps> = ({ onComplete, onCancel }) => {
  const [mode, setMode] = useState<Mode>('generate');
  const [text, setText] = useState('');
  const [loading, setLoading] = useState(false);

  const handleAction = async () => {
    if (!text.trim()) return;
    
    // Verificación rápida antes de llamar a la IA
    if (!process.env.API_KEY) {
      alert("Error: No se ha configurado la API Key en Vercel. Ve a Settings > Environment Variables y añade API_KEY.");
      return;
    }

    setLoading(true);
    try {
      let recipe;
      if (mode === 'import') {
        recipe = await extractRecipeFromText(text);
      } else {
        recipe = await generateRecipeFromPrompt(text);
      }
      onComplete(recipe);
    } catch (error: any) {
      console.error("Action Error:", error);
      const msg = error?.message?.includes("API_KEY") 
        ? "La API Key no es válida o falta configuración." 
        : "Hubo un error con la IA. Prueba con una descripción más sencilla.";
      alert(msg);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-[85vh] flex flex-col">
      {/* Header */}
      <div className="flex items-center justify-between h-16 mb-6">
        <button onClick={onCancel} className="size-10 rounded-full flex items-center justify-center hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors">
          <span className="material-symbols-outlined">close</span>
        </button>
        <h1 className="text-lg font-bold">Crea tu Receta</h1>
        <div className="size-10"></div>
      </div>

      {/* Tabs Selector */}
      <div className="flex p-1.5 bg-slate-100 dark:bg-slate-900 rounded-2xl mb-8">
        <button 
          onClick={() => setMode('generate')}
          className={`flex-1 py-3 rounded-xl text-xs font-bold transition-all flex items-center justify-center gap-2 ${mode === 'generate' ? 'bg-white dark:bg-slate-800 shadow-sm text-primary' : 'text-slate-500'}`}
        >
          <span className="material-symbols-outlined text-lg">auto_awesome</span>
          GENERAR CON IA
        </button>
        <button 
          onClick={() => setMode('import')}
          className={`flex-1 py-3 rounded-xl text-xs font-bold transition-all flex items-center justify-center gap-2 ${mode === 'import' ? 'bg-white dark:bg-slate-800 shadow-sm text-primary' : 'text-slate-500'}`}
        >
          <span className="material-symbols-outlined text-lg">content_paste</span>
          PEGAR TEXTO
        </button>
      </div>

      {/* Content */}
      <div className="flex-1 flex flex-col gap-6">
        <div className="text-center px-4">
          <div className="inline-flex items-center justify-center w-16 h-16 rounded-[2rem] bg-primary/10 text-primary mb-4 shadow-inner">
            <span className="material-symbols-outlined text-4xl" style={{ fontVariationSettings: "'FILL' 1" }}>
              {mode === 'generate' ? 'bolt' : 'import_contacts'}
            </span>
          </div>
          <h2 className="text-2xl font-black tracking-tight mb-2">
            {mode === 'generate' ? 'Pide lo que quieras' : 'Importación Inteligente'}
          </h2>
          <p className="text-slate-500 text-sm leading-relaxed">
            {mode === 'generate' 
              ? 'Describe ingredientes, dietas o simplemente un antojo y la IA diseñará una receta paso a paso para ti.'
              : 'Pega el texto de un blog de cocina o un mensaje de WhatsApp y extraeremos los datos automáticamente.'}
          </p>
        </div>

        <div className="relative flex-1 min-h-[250px] group">
          <textarea 
            value={text}
            onChange={(e) => setText(e.target.value)}
            className="w-full h-full resize-none rounded-[2.5rem] border-2 border-slate-100 dark:border-slate-800 bg-white dark:bg-slate-900/50 p-7 text-base focus:ring-4 focus:ring-primary/10 focus:border-primary transition-all outline-none"
            placeholder={mode === 'generate' 
              ? "Ej: Crea una receta de ensalada mediterránea con garbanzos y un aliño de tahini..."
              : "Pega aquí el texto de la receta..."}
          />
          {loading && (
            <div className="absolute inset-0 bg-white/60 dark:bg-slate-900/60 backdrop-blur-sm rounded-[2.5rem] flex flex-col items-center justify-center animate-in fade-in">
              <div className="relative">
                <div className="size-16 border-4 border-primary/20 border-t-primary rounded-full animate-spin"></div>
                <span className="material-symbols-outlined absolute inset-0 flex items-center justify-center text-primary text-2xl font-bold animate-pulse">auto_awesome</span>
              </div>
              <p className="mt-4 font-black text-primary animate-pulse tracking-widest text-xs uppercase">Cocinando con IA...</p>
            </div>
          )}
        </div>

        {/* Hints */}
        <div className="flex flex-wrap gap-2 justify-center pb-4">
          {(mode === 'generate' 
            ? ['Cenas ligeras', 'Postres fit', 'Menú de hoy', 'Vegano'] 
            : ['Blog de cocina', 'WhatsApp', 'Notas', 'Email']
          ).map(hint => (
            <button 
              key={hint} 
              onClick={() => mode === 'generate' && setText(`Crea una receta de ${hint.toLowerCase()}...`)}
              className="px-4 py-2 rounded-full bg-slate-100 dark:bg-slate-800 text-[10px] font-black text-slate-400 uppercase tracking-widest hover:bg-primary/10 hover:text-primary transition-all"
            >
              {hint}
            </button>
          ))}
        </div>
      </div>

      {/* Action Button */}
      <div className="mt-4 pb-10">
        <button 
          onClick={handleAction}
          disabled={loading || !text.trim()}
          className={`w-full h-16 rounded-full bg-primary text-background-dark font-black text-lg flex items-center justify-center gap-3 shadow-xl shadow-primary/30 active:scale-95 transition-all disabled:opacity-30 disabled:grayscale`}
        >
          {loading ? (
            <span className="text-sm font-black uppercase tracking-widest">Generando...</span>
          ) : (
            <>
              <span className="material-symbols-outlined font-black">
                {mode === 'generate' ? 'magic_button' : 'bolt'}
              </span>
              {mode === 'generate' ? 'Generar Receta Nueva' : 'Procesar Texto'}
            </>
          )}
        </button>
      </div>
    </div>
  );
};

export default ImportView;
