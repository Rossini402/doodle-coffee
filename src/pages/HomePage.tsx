import { Store, Bike, Coffee } from 'lucide-react';
import { CatLatteIllustration } from '../components/CatLatteIllustration';
import { DoodleCard } from '../components/DoodleCard';
import { useNavigate } from 'react-router-dom';
import { useLanguage } from '../context/LanguageContext';

export const HomePage = () => {
  const navigate = useNavigate();
  const { t } = useLanguage();

  return (
    <div className="min-h-screen bg-doodle-bg text-doodle-black font-sans p-6 pb-24 flex flex-col max-w-md mx-auto relative overflow-hidden">
      {/* Header */}
      <header className="flex justify-between items-center mb-4 z-10">
        <h1 className="text-3xl font-bold tracking-tighter text-shadow-doodle rotate-[-2deg]">
          {t.appName}
        </h1>
        <div 
          onClick={() => navigate('/profile')}
          className="w-10 h-10 border-3 border-doodle-black rounded-full flex items-center justify-center bg-white shadow-doodle hover:scale-110 transition-transform cursor-pointer"
        >
           {/* User Avatar Placeholder */}
           <div className="w-6 h-6 border-2 border-doodle-black rounded-full relative">
              <div className="absolute top-1 left-1 w-1 h-1 bg-black rounded-full" />
              <div className="absolute top-1 right-1 w-1 h-1 bg-black rounded-full" />
              <div className="absolute bottom-1 left-1 w-3 h-2 border-b-2 border-black rounded-[50%]" />
           </div>
        </div>
      </header>

      {/* Hero Illustration */}
      <section className="flex-grow flex flex-col items-center justify-center -mt-8 relative z-0">
        <div className="w-full relative">
          <CatLatteIllustration />
        </div>
        <p className="mt-4 text-lg font-bold text-center rotate-1 bg-white border-2 border-doodle-black px-4 py-1 shadow-doodle rounded-full">
          {t.slogan}
        </p>
      </section>

      {/* Main Actions */}
      <section className="grid grid-cols-2 gap-4 mb-8 z-10">
        <DoodleCard 
          className="bg-doodle-yellow flex flex-col items-center justify-center aspect-square"
          title="Pick Up"
          onClick={() => navigate('/menu')}
        >
          <Store size={48} strokeWidth={3} className="mb-2" />
          <span className="text-sm font-bold">{t.orderAhead}</span>
        </DoodleCard>

        <DoodleCard 
          className="bg-doodle-orange text-white flex flex-col items-center justify-center aspect-square"
          title="Delivery"
          onClick={() => navigate('/menu')}
        >
          <Bike size={48} strokeWidth={3} className="mb-2" />
          <span className="text-sm font-bold">{t.weRunToYou}</span>
        </DoodleCard>
      </section>

      {/* Membership Bar (Drip Pot Concept) */}
      <section className="mb-4 z-10">
        <div className="flex justify-between items-end mb-2 px-1">
          <span className="font-bold text-xl">{t.myBeans}</span>
          <span className="font-bold text-xl">850 / 1000</span>
        </div>
        <div className="relative h-8 w-full border-3 border-doodle-black rounded-full bg-white shadow-doodle overflow-hidden">
          {/* Progress Fill - Liquid Style */}
          <div 
            className="absolute top-0 left-0 h-full bg-doodle-caramel border-r-3 border-doodle-black"
            style={{ width: '85%' }}
          >
             {/* Bubbles/Shine in liquid */}
             <div className="absolute top-1 right-2 w-4 h-2 bg-white opacity-30 rounded-full" />
          </div>
          {/* Coffee Pot Spout decoration on the right */}
          <div className="absolute -right-2 top-1/2 -translate-y-1/2">
            <Coffee size={24} strokeWidth={3} />
          </div>
        </div>
      </section>
    </div>
  );
};

