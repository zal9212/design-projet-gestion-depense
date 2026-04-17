import { motion } from 'motion/react';
import { useNavigate } from 'react-router-dom';
import TopBar from '../TopBar';
import BottomNav from '../BottomNav';

export default function Budgets() {
  const navigate = useNavigate();

  const budgets = [
    { title: 'Alimentation', spent: 45000, total: 100000, icon: 'restaurant', color: 'secondary' },
    { title: 'Transport', spent: 20500, total: 25000, icon: 'commute', color: 'tertiary' },
    { title: 'Loisirs', spent: 14100, total: 15000, icon: 'local_activity', color: 'error' },
    { title: 'Santé', spent: 7500, total: 50000, icon: 'medical_services', color: 'secondary' },
  ];

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="bg-surface text-on-surface min-h-screen pb-32"
    >
      <TopBar title="Budgets" />
      <main className="px-6 py-8 max-w-2xl mx-auto">
        <div className="mb-10">
          <h1 className="text-[2.5rem] font-headline font-bold leading-tight tracking-tight text-primary">Mes Budgets</h1>
          <p className="text-on-surface-variant font-body text-lg opacity-80 mt-1">Mois d'Avril 2026</p>
        </div>

        <section className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="bento-card md:col-span-2 bg-primary !border-none text-white relative overflow-hidden">
            <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full -mr-20 -mt-20 blur-3xl"></div>
            <div className="relative z-10">
              <div className="card-title !text-white/70">Budget global mensuel</div>
              <div className="flex justify-between items-end">
                <div className="text-4xl font-headline font-bold">72 500 <span className="text-xl font-normal opacity-70">FCFA</span></div>
                <div className="bg-white/20 backdrop-blur-md px-4 py-2 rounded-xl text-xs font-bold uppercase tracking-wider">TOTAL: 200 000 FCFA</div>
              </div>
              <div className="w-full bg-white/20 h-2 rounded-full mt-6 overflow-hidden">
                <div className="h-full bg-white rounded-full" style={{ width: '36.25%' }}></div>
              </div>
              <div className="flex justify-between items-center mt-3 text-xs font-bold uppercase tracking-wider">
                <span>Reliquat: 127 500 FCFA</span>
                <span className="bg-black/20 px-2 py-1 rounded-md">36% UTILISÉ</span>
              </div>
            </div>
          </div>

          <div className="md:col-span-2">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-xl font-headline font-bold text-on-surface">Répartition</h3>
              <span className="text-xs font-bold text-on-surface-variant uppercase tracking-widest">4 ACTIVES</span>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {budgets.map((b, idx) => {
                const percentage = Math.round((b.spent / b.total) * 100);
                return (
                  <div key={idx} className="bento-card">
                    <div className="flex items-center gap-3 mb-4">
                      <div className={`w-10 h-10 rounded-xl bg-surface-container-high flex items-center justify-center text-${b.color}`}>
                        <span className="material-symbols-outlined text-xl">{b.icon}</span>
                      </div>
                      <span className="font-headline font-bold text-on-surface">{b.title}</span>
                    </div>
                    <div className={`text-2xl font-bold text-${b.color}`}>{percentage}%</div>
                    <div className="h-1.5 w-full bg-surface-container-highest rounded-full mt-2 overflow-hidden">
                      <div className={`h-full bg-${b.color} rounded-full`} style={{ width: `${percentage}%` }}></div>
                    </div>
                    <div className="mt-3 flex justify-between items-center text-[10px] font-bold text-on-surface-variant uppercase tracking-widest">
                      <span>Restant: {(b.total - b.spent).toLocaleString()} FCFA</span>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </section>
      </main>

      <button
        onClick={() => navigate('/add-revenue')}
        className="fixed bottom-28 right-6 w-16 h-16 bg-primary-container text-on-primary-container rounded-3xl flex items-center justify-center shadow-2xl active:scale-90 transition-transform z-50"
      >
        <span className="material-symbols-outlined text-3xl">add</span>
      </button>

      <BottomNav />
    </motion.div>
  );
}
