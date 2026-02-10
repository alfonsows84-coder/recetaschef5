
import React, { useState } from 'react';
import { SHOPPING_LIST } from '../mockData';
import { Supermarket, ShopItem } from '../types';

interface ListViewProps {
  onOpenScanner: () => void;
}

const ListView: React.FC<ListViewProps> = ({ onOpenScanner }) => {
  const [lists, setLists] = useState<Supermarket[]>(SHOPPING_LIST);

  const toggleItem = (marketId: string, itemId: string) => {
    setLists((prev: Supermarket[]) => prev.map((market: Supermarket) => {
      if (market.id === marketId) {
        return {
          ...market,
          items: market.items.map((item: ShopItem) => item.id === itemId ? { ...item, completed: !item.completed } : item)
        };
      }
      return market;
    }));
  };

  return (
    <div className="flex flex-col gap-6 pb-20">
      {/* Header Info */}
      <div className="bg-primary/10 rounded-3xl p-6 border border-primary/20">
        <div className="flex justify-between items-start mb-4">
          <div>
            <h2 className="text-xl font-bold text-primary">Mejor Opción: Mercadona</h2>
            <p className="text-sm text-slate-600 dark:text-slate-300">Ahorras un 15% comparado con la media.</p>
          </div>
          <div className="size-12 bg-white dark:bg-slate-800 rounded-2xl flex items-center justify-center shadow-sm">
            <span className="material-symbols-outlined text-primary text-2xl">insights</span>
          </div>
        </div>
        <div className="flex gap-4">
          <div className="flex-1 bg-white/50 dark:bg-slate-900/50 rounded-2xl p-3">
            <span className="text-[10px] uppercase font-bold text-slate-400 block mb-1">Subtotal</span>
            <span className="text-lg font-bold">50,95€</span>
          </div>
          <div className="flex-1 bg-white/50 dark:bg-slate-900/50 rounded-2xl p-3">
            <span className="text-[10px] uppercase font-bold text-slate-400 block mb-1">Ahorro</span>
            <span className="text-lg font-bold text-primary">7,40€</span>
          </div>
        </div>
      </div>

      {/* Supermarket Lists */}
      <div className="space-y-8">
        {lists.map((market: Supermarket) => (
          <section key={market.id}>
            <div className="flex items-center justify-between mb-4 px-2">
              <div className="flex items-center gap-3">
                <div className="size-10 bg-white dark:bg-slate-800 rounded-xl p-2 shadow-sm border border-slate-100 dark:border-slate-700 flex items-center justify-center">
                  <img src={market.logo} className="w-full h-auto" alt={market.name} />
                </div>
                <h3 className="font-bold text-lg">{market.name}</h3>
                {market.isBestOption && (
                  <span className="bg-primary text-background-dark text-[10px] font-bold px-2 py-0.5 rounded-full">RECOMENDADO</span>
                )}
              </div>
              <p className="font-bold text-slate-400">{market.items.filter((i: ShopItem) => i.completed).length}/{market.items.length}</p>
            </div>

            <div className="bg-white dark:bg-slate-800 rounded-3xl overflow-hidden shadow-sm border border-slate-100 dark:border-slate-700">
              {market.items.map((item: ShopItem, idx: number) => (
                <div 
                  key={item.id} 
                  onClick={() => toggleItem(market.id, item.id)}
                  className={`flex items-center gap-4 p-5 cursor-pointer active:bg-slate-50 dark:active:bg-slate-900 transition-colors ${
                    idx !== market.items.length - 1 ? 'border-b border-slate-100 dark:border-slate-700' : ''
                  }`}
                >
                  <div className={`size-6 rounded-lg border-2 flex items-center justify-center transition-all ${
                    item.completed ? 'bg-primary border-primary' : 'border-slate-200 dark:border-slate-600'
                  }`}>
                    {item.completed && <span className="material-symbols-outlined text-background-dark text-sm font-bold">check</span>}
                  </div>
                  <div className="flex-1">
                    <h4 className={`font-semibold text-sm ${item.completed ? 'text-slate-400 line-through' : ''}`}>
                      {item.name}
                    </h4>
                    {item.discountNote && (
                      <p className="text-[10px] text-primary font-bold uppercase mt-0.5">{item.discountNote}</p>
                    )}
                  </div>
                  <div className="text-right">
                    <p className={`font-bold text-sm ${item.completed ? 'text-slate-400' : ''}`}>
                      {item.price.toFixed(2)}€
                    </p>
                    {item.originalPrice && (
                      <p className="text-[10px] text-slate-400 line-through">{(item.originalPrice).toFixed(2)}€</p>
                    )}
                  </div>
                </div>
              ))}
              <div className="bg-slate-50 dark:bg-slate-900/50 p-4 flex justify-between items-center px-6">
                <span className="text-xs font-bold text-slate-400 uppercase">Subtotal {market.name}</span>
                <span className="font-bold text-lg">{market.subtotal.toFixed(2)}€</span>
              </div>
            </div>
          </section>
        ))}
      </div>

      {/* Floating Action for Scanner */}
      <div className="fixed bottom-24 right-6 z-30">
        <button 
          onClick={onOpenScanner}
          className="size-14 bg-secondary text-white rounded-full shadow-xl flex items-center justify-center hover:scale-110 active:scale-95 transition-all"
        >
          <span className="material-symbols-outlined text-3xl">receipt_long</span>
        </button>
      </div>
    </div>
  );
};

export default ListView;
