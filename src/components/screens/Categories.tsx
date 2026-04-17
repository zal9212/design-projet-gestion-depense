import { motion } from 'motion/react';
import { useNavigate } from 'react-router-dom';
import TopBar from '../TopBar';
import BottomNav from '../BottomNav';

export default function Categories() {
  const navigate = useNavigate();

  const categories = [
    { title: 'Alimentation', icon: 'shopping_basket', rubriques: 12, bgColor: 'bg-primary-container', textColor: 'text-on-primary-container', dotColor: 'bg-secondary' },
    { title: 'Transport', icon: 'directions_car', rubriques: 4, bgColor: 'bg-tertiary-container', textColor: 'text-on-tertiary-container', dotColor: 'bg-tertiary' },
    { title: 'Logement', icon: 'house', rubriques: 7, bgColor: 'bg-secondary-container', textColor: 'text-on-secondary-container', dotColor: 'bg-secondary' },
    { title: 'Loisirs', icon: 'fitness_center', rubriques: 5, bgColor: 'bg-primary-container/20', textColor: 'text-primary', dotColor: 'bg-primary' },
    { title: 'Santé', icon: 'medical_services', rubriques: 3, bgColor: 'bg-error-container/30', textColor: 'text-error', dotColor: 'bg-error' },
    { title: 'Éducation', icon: 'school', rubriques: 2, bgColor: 'bg-surface-container-highest', textColor: 'text-on-surface-variant', dotColor: 'bg-outline' },
  ];

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="bg-surface min-h-screen pb-32"
    >
      <TopBar title="Categories" />
      <main className="max-w-screen-xl mx-auto px-6 pb-32">
        <div className="py-8">
          <h1 className="font-headline font-bold text-[1.75rem] text-primary tracking-tight leading-none mb-2">Catégories</h1>
          <p className="text-on-surface-variant font-body text-sm">Organisez vos flux financiers par thématiques personnalisées.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {categories.map((cat, idx) => (
            <div key={idx} className="bento-card hover:bg-surface-container-low cursor-pointer border-outline">
              <div className="flex justify-between items-start mb-4">
                <div className={`w-12 h-12 rounded-xl ${cat.bgColor} flex items-center justify-center`}>
                  <span className={`material-symbols-outlined ${cat.textColor} text-2xl`}>{cat.icon}</span>
                </div>
                <button className="w-8 h-8 rounded-full flex items-center justify-center bg-surface-container-high hover:bg-surface-container-highest transition-colors">
                  <span className="material-symbols-outlined text-sm text-on-surface-variant">edit</span>
                </button>
              </div>
              <div className="flex items-center gap-2 mb-1">
                <div className={`w-2 h-2 rounded-full ${cat.dotColor}`}></div>
                <h3 className="font-headline font-bold text-lg text-on-surface">{cat.title}</h3>
              </div>
              <p className="text-on-surface-variant text-xs font-bold uppercase tracking-widest">{cat.rubriques} Rubriques</p>
            </div>
          ))}
          <div className="bento-card bg-surface-container-low border-2 border-dashed border-outline-variant flex items-center justify-center text-center py-12 hover:bg-surface-container-high cursor-pointer">
            <div>
              <div className="text-3xl text-on-surface-variant mb-2">+</div>
              <div className="font-bold text-on-surface-variant text-sm">Nouvelle Catégorie</div>
            </div>
          </div>
        </div>
      </main>

      <button
        onClick={() => navigate('/add-revenue')}
        className="fixed right-6 bottom-32 bg-primary text-on-primary w-16 h-16 rounded-[24px] editorial-shadow flex items-center justify-center premium-inner-glow transition-transform active:scale-95 z-50"
      >
        <span className="material-symbols-outlined text-3xl">add</span>
      </button>

      <BottomNav />
    </motion.div>
  );
}
