import { motion } from 'framer-motion';
import { Settings, Globe, Info, User, Star } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { DoodleCard } from '../components/DoodleCard';

export const ProfilePage = () => {
  const { t, language, setLanguage } = useLanguage();

  return (
    <div className="min-h-screen bg-doodle-bg text-doodle-black font-sans p-6 pb-24 flex flex-col max-w-md mx-auto relative overflow-hidden">
      {/* Header */}
      <header className="flex justify-between items-center mb-8 z-10">
        <h1 className="text-3xl font-bold tracking-tighter rotate-[-2deg]">
          {t.me}
        </h1>
      </header>

      {/* Profile Card */}
      <motion.div
        initial={{ y: 20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        className="mb-8"
      >
        <div className="bg-white border-3 border-doodle-black rounded-xl p-6 shadow-doodle flex items-center gap-4 relative overflow-hidden">
            {/* Background decoration */}
            <div className="absolute top-0 right-0 w-24 h-24 bg-doodle-yellow rounded-full -mr-10 -mt-10 opacity-50 z-0" />
            
            <div className="w-20 h-20 border-3 border-doodle-black rounded-full bg-gray-100 flex items-center justify-center relative z-10">
                <User size={40} className="text-doodle-black" />
            </div>
            <div className="relative z-10">
                <h2 className="text-xl font-bold">{t.hello}</h2>
                <div className="flex items-center gap-1 text-doodle-orange font-bold mt-1">
                    <Star size={16} fill="currentColor" />
                    <span className="text-sm">{t.goldMember}</span>
                </div>
            </div>
        </div>
      </motion.div>

      {/* Settings Section */}
      <h3 className="text-xl font-bold mb-4 flex items-center gap-2">
        <Settings size={20} />
        {t.settings}
      </h3>

      <div className="space-y-4">
        {/* Language Switcher */}
        <DoodleCard className="bg-white flex justify-between items-center p-4">
            <div className="flex items-center gap-3">
                <Globe size={24} />
                <span className="font-bold">{t.language}</span>
            </div>
            <div className="flex border-2 border-doodle-black rounded-lg overflow-hidden">
                <button 
                    onClick={() => setLanguage('zh')}
                    className={`px-3 py-1 font-bold transition-colors ${language === 'zh' ? 'bg-doodle-black text-white' : 'bg-white text-doodle-black hover:bg-gray-100'}`}
                >
                    中文
                </button>
                <div className="w-0.5 bg-doodle-black" />
                <button 
                    onClick={() => setLanguage('en')}
                    className={`px-3 py-1 font-bold transition-colors ${language === 'en' ? 'bg-doodle-black text-white' : 'bg-white text-doodle-black hover:bg-gray-100'}`}
                >
                    EN
                </button>
            </div>
        </DoodleCard>

        {/* About App */}
        <DoodleCard className="bg-white flex flex-col p-4 gap-2">
            <div className="flex items-center gap-3 mb-2">
                <Info size={24} />
                <span className="font-bold">{t.about}</span>
            </div>
            <p className="text-sm text-gray-500 pl-9">
                {t.version}
            </p>
            <p className="text-sm text-gray-400 pl-9 italic">
                Made with ❤️ and ☕️
            </p>
        </DoodleCard>
      </div>
    </div>
  );
};
