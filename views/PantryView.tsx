
import React from 'react';
import { PANTRY_ITEMS } from '../mockData';
import { Screen, PantryItem } from '../types';

interface PantryViewProps {
  onNavigate: (screen: Screen) => void;
}

const PantryView: React.FC<PantryViewProps> = ({ onNavigate }) => {
  return (
    <div className="flex flex-col gap-6">
      {/* Search Bar */}
      <div className="relative">
        <span className="material-symbols-outlined absolute left-4 top-1/2 -translate-y-1/2 text-slate-400">search</span>
        <input 
          type="text" 
          placeholder="Buscar en mi despensa..."
          className="w-full bg-white dark:bg-slate-800 border-none rounded-2xl py-4 pl-12 pr-4 text-sm focus:ring-2 focus:ring-primary shadow-sm"
        />
      </div>

      {/* Priority Section */}
      <section>
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-lg font-bold">Cocina con Prioridad</h2>
          <button className="text-primary text-sm font-semibold">Ver todo</button>
        </div>
        <div className="flex overflow-x-auto gap-4 pb-4 no-scrollbar -mx-4 px-4 snap-x">
          {[
            { id: '1', title: 'Salmón con Espárragos', img: 'https://images.unsplash.com/photo-1467003909585-2f8a72700288?auto=format&fit=crop&w=300&q=80', tag: 'URGENTE', tagColor: 'bg-danger' },
            { id: '2', title: 'Ensalada Primavera', img: 'https://images.unsplash.com/photo-1512621776951-a57141f2eefd?auto=format&fit=crop&w=300&q=80', tag: 'PRONTO', tagColor: 'bg-warning' }
          ].map((item) => (
            <div key={item.id} className="flex-none w-72 snap-start bg-white dark:bg-slate-800 rounded-2xl overflow-hidden border border-slate-200 dark:border-white/10 shadow-sm">
              <div className="relative h-40 w-full bg-cover bg-center" style={{ backgroundImage: `url(${item.img})` }}>
                <div className={`absolute top-3 left-3 ${item.tagColor} text-white text-[10px] font-bold px-2 py-1 rounded uppercase tracking-wider`}>
                  {item.tag}
                </div>
              </div>
              <div className="p-4 space-y-3">
                <div>
                  <h3 className="font-bold text-base">{item.title}</h3>
                  <p className="text-slate-500 dark:text-primary/70 text-xs mt-1">Usa ingredientes que caducan</p>
                </div>
                <button className="w-full bg-primary text-background-dark font-bold py-2 rounded-xl text-sm flex items-center justify-center gap-2">
                  <span className="material-symbols-outlined text-lg">calendar_add_on</span>
                  Añadir al Plan
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Inventory List */}
      <section>
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-lg font-bold">Mi Despensa</h2>
          <div className="flex gap-2">
            <span className="material-symbols-outlined text-slate-400">sort</span>
            <span className="material-symbols-outlined text-slate-400">filter_list</span>
          </div>
        </div>
        <div className="space-y-3">
          {PANTRY_ITEMS.map((item: PantryItem) => (
            <div key={item.id} className={`bg-white dark:bg-slate-800 border-l-4 ${
              item.status === 'critical' ? 'border-danger' : 
              item.status === 'warning' ? 'border-warning' : 'border-primary'
            } rounded-xl p-4 flex items-center justify-between shadow-sm`}>
              <div className="flex items-center gap-4">
                <div className="size-12 rounded-xl bg-slate-100 dark:bg-slate-900 flex items-center justify-center text-2xl">
                  {item.icon}
                </div>
                <div>
                  <h4 className="font-semibold text-sm">{item.name}</h4>
                  <p className="text-[10px] text-slate-400 uppercase tracking-tighter">Comprado hace pocos días</p>
                </div>
              </div>
              <div className="text-right">
                <div className={`inline-flex items-center px-2 py-0.5 rounded text-[10px] font-bold ${
                  item.status === 'critical' ? 'bg-danger/10 text-danger border-danger/20' : 
                  item.status === 'warning' ? 'bg-warning/10 text-warning border-warning/20' : 
                  'bg-primary/10 text-primary border-primary/20'
                } border mb-1 uppercase`}>
                  {item.status === 'critical' ? 'Hoy' : 'En 2 Días'}
                </div>
                <p className="text-xs text-slate-500 font-medium">{item.quantity}</p>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};

export default PantryView;
