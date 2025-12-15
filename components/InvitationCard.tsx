import React from 'react';
import { motion } from 'framer-motion';
import { Calendar, Clock, MapPin, GraduationCap } from 'lucide-react';
import { TypewriterName } from './TypewriterName';

interface InvitationCardProps {
  guestName: string | null;
}

export const InvitationCard: React.FC<InvitationCardProps> = ({ guestName }) => {
  
  // Helper function to format name to Title Case (e.g., "JOÃO SILVA" -> "João Silva")
  const formatName = (name: string) => {
    return name
      .toLowerCase()
      .split(' ')
      .map(word => word.charAt(0).toUpperCase() + word.slice(1))
      .join(' ');
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 50, scale: 0.95 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ duration: 1, ease: "easeOut" }}
      className="relative"
    >
      {/* Glassmorphism Card */}
      <div className="relative bg-white/5 backdrop-blur-xl border border-white/10 rounded-2xl shadow-2xl p-6 md:p-8 overflow-hidden">
        
        {/* Decor: Top Golden Line */}
        <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-gold-400 to-transparent opacity-70" />

        {/* Header Section */}
        <div className="text-center mb-8">
          <motion.div 
            initial={{ scale: 0 }}
            animate={{ scale: 1, rotate: [0, -10, 10, 0] }}
            transition={{ delay: 0.5, duration: 0.8 }}
            className="inline-flex items-center justify-center p-4 bg-gold-400/20 rounded-full mb-4 border border-gold-400/30 ring-1 ring-gold-400/20 shadow-[0_0_15px_rgba(212,175,55,0.3)]"
          >
            <GraduationCap className="w-10 h-10 text-gold-400" />
          </motion.div>
          
          <motion.h1 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.8 }}
            className="text-white text-xl uppercase tracking-[0.2em] font-light"
          >
            Formatura
          </motion.h1>
          <motion.div 
            initial={{ width: 0 }}
            animate={{ width: "100px" }}
            transition={{ delay: 1, duration: 0.5 }}
            className="h-[1px] bg-gold-400 mx-auto my-2"
          />
          <motion.p 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.1 }}
            className="text-gold-300 font-handwriting text-3xl"
          >
            2025
          </motion.p>
        </div>

        {/* Introduction */}
        <div className="text-center space-y-2 mb-8">
          <p className="text-gray-300 font-sans text-sm md:text-base leading-relaxed">
            A turma <strong className="text-white">3A – Ensino Médio</strong><br/>
            da <strong className="text-white">E.Q.E. Daniel de Carvalho</strong><br/>
            tem a honra de convidar
          </p>
        </div>

        {/* Personalized Name Section */}
        <div className="mb-10 py-2 min-h-[100px] flex items-center justify-center">
          {guestName ? (
            <div className="w-full">
              <p className="text-center text-xs text-gold-500 uppercase tracking-widest mb-1 opacity-80">
                Especialmente para cerimônia de formatura
              </p>
              <TypewriterName text={formatName(guestName)} />
            </div>
          ) : (
             <div className="w-full">
              <p className="text-center text-xs text-gold-500 uppercase tracking-widest mb-1 opacity-80">
                Você e sua família
              </p>
              <TypewriterName text="Convidado(a)" />
            </div>
          )}
        </div>

        {/* Details Grid */}
        <div className="grid gap-4 mb-10">
            
          <motion.div 
            whileHover={{ scale: 1.02, backgroundColor: 'rgba(255,255,255,0.08)' }}
            className="flex items-center space-x-4 bg-white/5 p-4 rounded-xl border border-white/5"
          >
            <div className="bg-gold-400/10 p-2 rounded-full">
              <Calendar className="w-5 h-5 text-gold-400" />
            </div>
            <div>
              <p className="text-xs text-gray-400 uppercase tracking-wide">Data</p>
              <p className="text-white font-sans font-semibold">20 de Dezembro, 2025</p>
            </div>
          </motion.div>

          <motion.div 
            whileHover={{ scale: 1.02, backgroundColor: 'rgba(255,255,255,0.08)' }}
            className="flex items-center space-x-4 bg-white/5 p-4 rounded-xl border border-white/5"
          >
            <div className="bg-gold-400/10 p-2 rounded-full">
              <Clock className="w-5 h-5 text-gold-400" />
            </div>
            <div>
              <p className="text-xs text-gray-400 uppercase tracking-wide">Hora</p>
              <p className="text-white font-sans font-semibold">18:00 horas</p>
            </div>
          </motion.div>

          <motion.div 
             whileHover={{ scale: 1.02, backgroundColor: 'rgba(255,255,255,0.08)' }}
             className="flex items-center space-x-4 bg-white/5 p-4 rounded-xl border border-white/5"
          >
            <div className="bg-gold-400/10 p-2 rounded-full">
              <MapPin className="w-5 h-5 text-gold-400" />
            </div>
            <div>
              <p className="text-xs text-gray-400 uppercase tracking-wide">Local</p>
              <p className="text-white font-sans font-semibold">Quadra da Escola</p>
            </div>
          </motion.div>

        </div>

        {/* Message */}
        <div className="text-center mb-8">
            <p className="font-handwriting text-2xl text-gray-200 leading-relaxed opacity-90">
              "Venha celebrar conosco esse momento especial. <br/> Esperamos você lá."
            </p>
        </div>

        {/* Signature */}
        <div className="text-center pt-6 border-t border-white/10">
          <p className="text-xs text-gray-400 uppercase mb-2">Atenciosamente</p>
          <p className="text-gold-400 font-bold tracking-widest uppercase">Terceirão 2025</p>
        </div>

        {/* Decor: Bottom Shine */}
        <div className="absolute bottom-0 right-0 w-32 h-32 bg-gold-400/10 blur-[50px] rounded-full pointer-events-none" />
      </div>
    </motion.div>
  );
};