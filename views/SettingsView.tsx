
import React from 'react';

interface SettingsViewProps {
  onBack: () => void;
}

const SettingsView: React.FC<SettingsViewProps> = ({ onBack }) => {
  const handleReset = () => {
    if (confirm('¿Estás seguro de que quieres eliminar todos los datos locales? Esta acción no se puede deshacer.')) {
      localStorage.clear();
      window.location.reload();
    }
  };

  const isStandalone = window.matchMedia('(display-mode: standalone)').matches || (window.navigator as any).standalone;

  return (
    <div className="flex flex-col pb-20">
      <div className="flex items-center gap-4 mb-8">
        <button onClick={onBack} className="size-10 rounded-full bg-white dark:bg-slate-800 shadow-sm flex items-center justify-center border border-slate-100 dark:border-slate-700 active:scale-90 transition-transform">
          <span className="material-symbols-outlined">arrow_back</span>
        </button>
        <h1 className="text-2xl font-bold">Ajustes</h1>
      </div>

      <div className="space-y-6">
        {/* Guía de instalación rápida para iPhone (Solo si no está instalada) */}
        {!isStandalone && (
          <section className="bg-primary/10 border border-primary/20 rounded-3xl p-6">
            <div className="flex items-center gap-3 mb-3">
              <span className="material-symbols-outlined text-primary font-bold">install_mobile</span>
              <h2 className="font-bold text-primary">Usar como App en iPhone</h2>
            </div>
            <p className="text-sm text-slate-600 dark:text-slate-300 mb-4">
              Para una experiencia completa sin barras de navegador:
            </p>
            <ol className="text-xs space-y-2 text-slate-500 list-decimal pl-4">
              <li>Toca el botón <strong>Compartir</strong> (abajo en Safari).</li>
              <li>Busca <strong>"Añadir a la pantalla de inicio"</strong>.</li>
              <li>¡Ábrela desde tu escritorio!</li>
            </ol>
          </section>
        )}

        {/* Perfil Section */}
        <section className="bg-white dark:bg-slate-800 rounded-3xl p-6 shadow-sm border border-slate-100 dark:border-slate-700">
          <h2 className="text-sm font-bold text-slate-400 uppercase tracking-widest mb-4">Tu App Personal</h2>
          <div className="flex items-center gap-4">
            <div className="size-16 rounded-full bg-secondary/20 overflow-hidden ring-2 ring-white dark:ring-slate-700">
              <img src="https://picsum.photos/seed/chef/100" className="w-full h-full object-cover" alt="Avatar" />
            </div>
            <div>
              <h3 className="font-bold text-lg">Chef Pro</h3>
              <p className="text-sm text-slate-500 italic">Estado: Privada y Segura</p>
            </div>
          </div>
        </section>

        {/* Preferencias Section */}
        <section className="bg-white dark:bg-slate-800 rounded-3xl p-6 shadow-sm border border-slate-100 dark:border-slate-700">
          <h2 className="text-sm font-bold text-slate-400 uppercase tracking-widest mb-4">Preferencias</h2>
          <div className="space-y-4">
            <div className="flex justify-between items-center">
              <span className="font-medium">Modo Oscuro</span>
              <div className="w-12 h-6 bg-slate-200 dark:bg-primary rounded-full relative transition-colors">
                <div className="absolute left-1 dark:left-auto dark:right-1 top-1 size-4 bg-white rounded-full shadow-sm"></div>
              </div>
            </div>
            <div className="flex justify-between items-center opacity-50">
              <span className="font-medium">Unidades Métricas</span>
              <span className="text-xs font-bold text-primary">Activo</span>
            </div>
          </div>
        </section>

        {/* Danger Zone */}
        <section className="mt-8">
          <h2 className="text-xl font-bold text-[#cf222e] mb-4">Danger zone</h2>
          <div className="border border-[#d0d7de] dark:border-red-900/30 rounded-xl overflow-hidden bg-white dark:bg-slate-900/20">
            <div className="p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-[#d0d7de] dark:border-red-900/30">
              <div className="space-y-1">
                <h3 className="font-bold text-sm text-[#1f2328] dark:text-slate-200">Suspend your installation</h3>
                <p className="text-sm text-[#636c76] dark:text-slate-400">This will block the app access to your resources.</p>
              </div>
              <button className="px-4 py-1.5 border border-[#d0d7de] dark:border-slate-700 rounded-md text-[#cf222e] font-semibold text-sm hover:bg-[#f6f8fa] dark:hover:bg-red-950/20 transition-colors self-start sm:self-center">
                Suspend
              </button>
            </div>

            <div className="p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div className="space-y-1">
                <h3 className="font-bold text-sm text-[#1f2328] dark:text-slate-200">Uninstall "Receta IA"</h3>
                <p className="text-sm text-[#636c76] dark:text-slate-400">This will remove the app and revoke access to all resources.</p>
              </div>
              <button 
                onClick={handleReset}
                className="px-4 py-1.5 border border-[#d0d7de] dark:border-slate-700 rounded-md text-[#cf222e] font-semibold text-sm hover:bg-[#f6f8fa] dark:hover:bg-red-950/20 transition-colors self-start sm:self-center"
              >
                Uninstall
              </button>
            </div>
          </div>
        </section>

        <div className="text-center pt-4">
          <p className="text-[10px] text-slate-400 font-bold uppercase tracking-widest">Receta IA v1.2.0 • Made with ❤️ for iOS</p>
        </div>
      </div>
    </div>
  );
};

export default SettingsView;
