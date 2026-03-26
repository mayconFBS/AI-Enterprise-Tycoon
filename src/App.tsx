/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Play, Settings, Save, PlayCircle, Menu, Cpu } from 'lucide-react';

export default function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  
  // Variável simulando se o jogador já tem um save game
  const hasSaveGame = true; 

  return (
    <div className="relative w-screen h-screen overflow-hidden bg-slate-950 text-white font-sans flex items-center justify-center">
      
      {/* Fundo: Gradiente e Grid Tecnológico */}
      <div className="absolute inset-0 bg-gradient-to-br from-slate-950 via-slate-900 to-emerald-950" />
      <div className="absolute inset-0 bg-grid" />
      
      {/* Brilho radial verde para dar o tom "Vívido" */}
      <div className="absolute inset-0 opacity-30 bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-emerald-500/40 via-transparent to-transparent" />
      <div className="absolute inset-0 opacity-20 bg-[radial-gradient(ellipse_at_bottom_left,_var(--tw-gradient-stops))] from-emerald-600/30 via-transparent to-transparent" />

      {/* Container Principal - Layout Horizontal (Landscape) */}
      {/* Usamos flex-row para garantir que o título fique de um lado e o menu do outro */}
      <div className="relative z-10 w-full h-full max-w-7xl mx-auto flex flex-row items-center justify-between px-12 md:px-24 py-8">

        {/* Lado Esquerdo: Título do Jogo e Branding */}
        <div className="flex flex-col items-start justify-center w-1/2">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 1, ease: "easeOut" }}
            className="flex flex-col gap-2"
          >
            <div className="flex items-center gap-3 text-emerald-400 mb-2">
              <Cpu className="w-8 h-8" />
              <span className="font-mono text-sm tracking-widest uppercase opacity-80">v1.0.4 - Build 892</span>
            </div>
            <h1 className="text-6xl md:text-8xl font-black tracking-tighter text-transparent bg-clip-text bg-gradient-to-r from-emerald-300 to-emerald-600 drop-shadow-lg leading-none">
              SYNAPSE
            </h1>
            <h2 className="text-2xl md:text-3xl font-light tracking-[0.2em] text-emerald-100/70 uppercase mt-2">
              AI Tycoon
            </h2>
          </motion.div>
        </div>

        {/* Lado Direito: Área de Interação / Menu */}
        <div className="flex flex-col items-end justify-center w-1/2 h-full">
          <AnimatePresence mode="wait">
            {!menuOpen ? (
              /* Botão Inicial de Menu */
              <motion.button
                key="open-menu-btn"
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9, filter: "blur(10px)" }}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => setMenuOpen(true)}
                className="group relative flex items-center gap-4 px-10 py-5 bg-emerald-500/10 hover:bg-emerald-500/20 border border-emerald-500/30 rounded-full backdrop-blur-md transition-all duration-300 shadow-[0_0_40px_-10px_rgba(16,185,129,0.3)]"
              >
                <div className="absolute inset-0 rounded-full bg-emerald-400/10 blur-xl group-hover:bg-emerald-400/20 transition-all" />
                <Menu className="w-8 h-8 text-emerald-400" />
                <span className="text-2xl font-medium tracking-wide text-emerald-50">MENU PRINCIPAL</span>
              </motion.button>
            ) : (
              /* Lista de Opções do Menu */
              <motion.div
                key="menu-options"
                initial="hidden"
                animate="visible"
                exit="hidden"
                variants={{
                  hidden: { opacity: 0, x: 50 },
                  visible: {
                    opacity: 1,
                    x: 0,
                    transition: { staggerChildren: 0.1 }
                  }
                }}
                className="flex flex-col gap-4 w-full max-w-md"
              >
                {/* Opção Condicional: Iniciar de onde parou */}
                {hasSaveGame && (
                  <MenuOption 
                    icon={<PlayCircle className="w-6 h-6" />} 
                    label="Iniciar de onde parou" 
                    primary 
                  />
                )}
                
                <MenuOption icon={<Play className="w-6 h-6" />} label="Iniciar Jogo" />
                <MenuOption icon={<Save className="w-6 h-6" />} label="Jogos Salvos" />
                <MenuOption icon={<Settings className="w-6 h-6" />} label="Configurações" />

                {/* Botão de Voltar para esconder o menu */}
                <motion.button
                  variants={{
                    hidden: { opacity: 0 },
                    visible: { opacity: 1 }
                  }}
                  whileHover={{ x: -5, color: "#34d399" }}
                  onClick={() => setMenuOpen(false)}
                  className="mt-6 text-sm font-mono text-emerald-500/50 hover:text-emerald-400 uppercase tracking-widest self-end transition-colors flex items-center gap-2"
                >
                  <span className="text-lg leading-none">&times;</span> Fechar Menu
                </motion.button>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

      </div>
    </div>
  );
}

// Componente reutilizável para os botões do menu
function MenuOption({ icon, label, primary = false }: { icon: React.ReactNode, label: string, primary?: boolean }) {
  return (
    <motion.button
      variants={{
        hidden: { opacity: 0, x: 20 },
        visible: { opacity: 1, x: 0 }
      }}
      whileHover={{ scale: 1.02, x: -10 }}
      whileTap={{ scale: 0.98 }}
      className={`flex items-center gap-5 px-6 py-4 rounded-2xl backdrop-blur-md border transition-all duration-300 w-full text-left group
        ${primary
          ? 'bg-emerald-500/20 border-emerald-400/50 text-emerald-50 shadow-[0_0_30px_-5px_rgba(16,185,129,0.2)] hover:bg-emerald-500/30 hover:shadow-[0_0_40px_-5px_rgba(16,185,129,0.4)]'
          : 'bg-slate-900/60 border-white/5 text-slate-300 hover:bg-slate-800/80 hover:border-emerald-500/30 hover:text-emerald-50'
        }
      `}
    >
      <div className={`p-2 rounded-xl transition-colors ${primary ? 'bg-emerald-500/30 text-emerald-300' : 'bg-slate-800 text-emerald-500/70 group-hover:bg-emerald-500/20 group-hover:text-emerald-400'}`}>
        {icon}
      </div>
      <span className="text-xl font-medium tracking-wide">{label}</span>
    </motion.button>
  );
}
