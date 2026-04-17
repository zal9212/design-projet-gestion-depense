import { motion } from 'motion/react';
import { useNavigate } from 'react-router-dom';

export default function SplashScreen() {
  const navigate = useNavigate();

  return (
    <motion.main
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      onClick={() => navigate('/dashboard')}
      className="relative h-screen w-full flex flex-col items-center justify-center bg-[#F0F2F5] overflow-hidden cursor-pointer"
    >
      <div className="absolute inset-0 opacity-5 pointer-events-none overflow-hidden">
        <div className="absolute top-[-10%] left-[-10%] w-[50%] h-[50%] rounded-full bg-primary blur-[120px]"></div>
        <div className="absolute bottom-[-10%] right-[-10%] w-[50%] h-[50%] rounded-full bg-primary blur-[120px]"></div>
      </div>

      <div className="relative flex flex-col items-center gap-8 px-6 text-center">
        <div className="relative">
          <div className="flex items-center justify-center w-24 h-24 rounded-[32px] bg-white border border-[#E2E8F0] shadow-xl">
            <span
              className="material-symbols-outlined text-primary text-5xl"
              style={{ fontVariationSettings: "'FILL' 1" }}
            >
              account_balance_wallet
            </span>
          </div>
        </div>

        <div className="space-y-3">
          <h1 className="font-headline text-5xl font-extrabold tracking-tighter text-[#1E293B]">
            <span className="text-primary mr-2">◈</span>
            Financière
          </h1>
          <p className="font-body text-[#64748B] text-lg font-medium tracking-wide">
            Gérez vos finances simplement
          </p>
        </div>
      </div>

      <div className="absolute bottom-16 w-full flex flex-col items-center gap-4">
        <div className="w-16 h-1.5 bg-[#E2E8F0] rounded-full overflow-hidden">
          <motion.div
            initial={{ x: '-100%' }}
            animate={{ x: '100%' }}
            transition={{ repeat: Infinity, duration: 1.5, ease: 'linear' }}
            className="h-full w-1/3 bg-primary rounded-full"
          />
        </div>
        <span className="text-[#94A3B8] text-[10px] font-bold uppercase tracking-[0.2em]">
          Efficacité • Simplicité • Sécurité
        </span>
      </div>
    </motion.main>
  );
}
