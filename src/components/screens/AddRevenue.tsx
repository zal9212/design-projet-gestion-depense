import { FormEvent } from 'react';
import { motion } from 'motion/react';
import { useNavigate } from 'react-router-dom';
import TopBar from '../TopBar';

export default function AddRevenue() {
  const navigate = useNavigate();

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    navigate('/dashboard');
  };

  const handleBack = () => {
    navigate('/dashboard');
  };

  return (
    <motion.div
      initial={{ y: '100%', opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      exit={{ y: '100%', opacity: 0 }}
      transition={{ type: 'spring', damping: 25, stiffness: 200 }}
      className="bg-background min-h-screen"
    >
      <TopBar title="Ajouter un Revenu" showBack onBack={handleBack} />
      <main className="max-w-4xl mx-auto px-6 py-8 pb-32">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <section className="md:col-span-2">
            <h2 className="text-2xl font-headline font-extrabold text-[#1E293B] tracking-tight">Détails du versement</h2>
            <p className="text-on-surface-variant text-sm font-medium mt-1">Ajoutez les détails de votre rentrée d'argent</p>
          </section>

          <form onSubmit={handleSubmit} className="md:col-span-2 grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="bento-card md:col-span-2 shadow-sm">
              <label className="card-title">Montant</label>
              <div className="flex items-baseline gap-3">
                <input
                  className="w-full bg-transparent border-none p-0 text-5xl font-bold text-primary focus:ring-0 placeholder:text-surface-container-highest"
                  placeholder="0"
                  type="text"
                  defaultValue="150 000"
                />
                <span className="text-2xl font-bold text-on-surface-variant">FCFA</span>
              </div>
            </div>

            <div className="bento-card">
              <label className="card-title">Source</label>
              <div className="relative">
                <select className="w-full appearance-none bg-surface-container-high border border-outline rounded-xl px-4 py-3 text-on-surface font-bold focus:ring-2 focus:ring-primary/20 transition-all">
                  <option>Salaire mensuel</option>
                  <option>Freelance / Projet</option>
                  <option>Vente de biens</option>
                  <option>Cadeau / Autre</option>
                </select>
                <span className="material-symbols-outlined absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none text-on-surface-variant">expand_more</span>
              </div>
            </div>

            <div className="bento-card">
              <label className="card-title">Date</label>
              <input
                className="w-full bg-surface-container-high border border-outline rounded-xl px-4 py-3 text-on-surface font-bold focus:ring-2 focus:ring-primary/20 transition-all"
                type="date"
                defaultValue="2026-04-24"
              />
            </div>

            <div className="bento-card md:col-span-2">
              <label className="card-title">Description</label>
              <textarea
                className="w-full bg-surface-container-high border border-outline rounded-xl px-4 py-3 text-on-surface font-medium focus:ring-2 focus:ring-primary/20 transition-all resize-none placeholder:text-on-surface-variant/40"
                placeholder="Notez ici les détails..."
                rows={3}
              ></textarea>
            </div>

            <div className="md:col-span-2">
              <button
                type="submit"
                className="w-full bg-primary text-white font-bold text-lg py-4 rounded-xl shadow-lg hover:bg-primary/90 active:scale-[0.98] transition-all flex items-center justify-center gap-2"
              >
                <span className="material-symbols-outlined">check_circle</span>
                Enregistrer le revenu
              </button>
            </div>
          </form>
        </div>
      </main>
    </motion.div>
  );
}
