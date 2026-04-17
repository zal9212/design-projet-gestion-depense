import { motion } from 'motion/react';
import { useNavigate } from 'react-router-dom';
import TopBar from '../TopBar';
import BottomNav from '../BottomNav';

export default function Dashboard() {
  const navigate = useNavigate();

  const transactions = [
    { id: 1, title: 'Alimentation - Marché', date: '12/04/2026', amount: -3500, icon: 'shopping_cart', color: 'error' },
    { id: 2, title: 'Salaire', date: '01/04/2026', amount: 200000, icon: 'work', color: 'secondary' },
    { id: 3, title: 'Electricité (Senelec)', date: '28/03/2026', amount: -15000, icon: 'bolt', color: 'error' },
    { id: 4, title: 'Carburant', date: '25/03/2026', amount: -10000, icon: 'directions_car', color: 'error' },
    { id: 5, title: 'Achat Crédit - Orange', date: '20/03/2026', amount: -2000, icon: 'phone_android', color: 'error' },
  ];

  return (
    <motion.div
      initial={{ x: 300, opacity: 0 }}
      animate={{ x: 0, opacity: 1 }}
      exit={{ x: -300, opacity: 0 }}
      className="pb-32 bg-surface min-h-screen"
    >
      <TopBar />
      <main className="px-6 max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-6 mt-4">
        <header className="md:col-span-4 flex justify-between items-end mb-2">
          <div>
            <h1 className="text-3xl font-headline font-extrabold tracking-tight text-[#1E293B]">Bonjour 👋</h1>
            <p className="text-on-surface-variant font-medium">Voici le résumé de votre semaine</p>
          </div>
          <button
            onClick={() => navigate('/add-revenue')}
            className="bg-primary text-white px-6 py-3 rounded-xl font-bold transition-all active:scale-95 flex items-center gap-2"
          >
            <span className="material-symbols-outlined">add</span>
            Ajouter
          </button>
        </header>

        <section className="bento-card md:col-span-2 bg-primary !border-none text-white shadow-lg overflow-hidden relative">
          <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 rounded-full -mr-16 -mt-16 blur-3xl"></div>
          <div className="relative z-10 flex flex-col h-full">
            <div className="card-title !text-white/70">Solde Disponible</div>
            <div className="card-value !text-white !text-[42px] mt-2">+ 127 500 FCFA</div>
            <div className="mt-auto pt-6 text-sm opacity-80">+ 12.5% vs mois dernier</div>
          </div>
        </section>

        <section className="bento-card md:col-span-2">
          <div className="card-title">Budget Global</div>
          <div className="card-value">72 500 / 200 000 FCFA</div>
          <div className="mt-4 h-2 w-full bg-surface-container-highest rounded-full overflow-hidden">
            <div className="h-full bg-primary rounded-full" style={{ width: '36.25%' }}></div>
          </div>
          <div className="flex justify-between items-center mt-3 text-xs font-bold">
            <span className="text-on-surface-variant">Reliquat: 127 500 FCFA</span>
            <span className="text-primary">36% utilisé</span>
          </div>
        </section>

        <section className="bento-card md:col-span-2 md:row-span-1">
          <div className="card-title">Alertes Budget</div>
          <div className="mt-2 space-y-4">
            <div className="flex justify-between items-end">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-orange-100 flex items-center justify-center">
                  <span className="material-symbols-outlined text-orange-600">restaurant</span>
                </div>
                <div>
                  <p className="font-bold text-on-surface text-sm">Alimentation</p>
                  <p className="text-[10px] text-on-surface-variant font-bold uppercase">Proche de la limite</p>
                </div>
              </div>
              <span className="text-sm font-bold text-orange-600">85%</span>
            </div>
            <div className="h-2 w-full bg-surface-container-highest rounded-full overflow-hidden">
              <div className="h-full bg-orange-500 rounded-full w-[85%]"></div>
            </div>
          </div>
        </section>

        <section className="bento-card md:col-span-2">
          <div className="card-title">Transactions Récentes</div>
          <div className="mt-2 space-y-4">
            {transactions.slice(0, 3).map((tx) => (
              <div key={tx.id} className="flex items-center justify-between pb-3 border-b border-outline last:border-none last:pb-0">
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-lg bg-surface-container-high flex items-center justify-center">
                    <span className="material-symbols-outlined text-[18px] text-on-surface-variant">{tx.icon}</span>
                  </div>
                  <div>
                    <p className="font-bold text-on-surface text-sm">{tx.title}</p>
                    <p className="text-[10px] text-on-surface-variant font-bold uppercase">{tx.date}</p>
                  </div>
                </div>
                <p className={`font-bold text-sm ${tx.amount > 0 ? 'text-secondary' : 'text-error'}`}>
                  {tx.amount > 0 ? '+' : '-'} {Math.abs(tx.amount).toLocaleString()}
                </p>
              </div>
            ))}
          </div>
        </section>
      </main>

      <button
        onClick={() => navigate('/add-revenue')}
        className="fixed bottom-24 right-6 w-14 h-14 bg-primary text-on-primary rounded-2xl shadow-lg shadow-primary/30 flex items-center justify-center active:scale-90 transition-transform z-50"
      >
        <span className="material-symbols-outlined text-3xl">add</span>
      </button>

      <BottomNav />
    </motion.div>
  );
}
