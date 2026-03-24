import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Eye, Zap } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { SystemWindow } from '@/components/SystemWindow';
import { useProfile } from '@/hooks/useProfile';

export const SystemButton = () => {
  const [isSystemOpen, setIsSystemOpen] = useState(false);
  const { profile } = useProfile();

  const handleSystemOpen = () => {
    setIsSystemOpen(true);
  };

  const handleSystemClose = () => {
    setIsSystemOpen(false);
  };

  return (
    <>
      <motion.div
        className="fixed bottom-6 right-6 z-40"
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
      >
        <Button
          onClick={handleSystemOpen}
          className="relative w-16 h-16 rounded-full bg-gradient-to-br from-cyan-500 to-blue-600 hover:from-cyan-400 hover:to-blue-500 shadow-lg shadow-cyan-500/50 border-2 border-cyan-300 font-mono font-bold text-white"
          variant="default"
        >
          <div className="absolute inset-0 rounded-full bg-cyan-400 animate-ping opacity-30"></div>
          <Eye className="h-8 w-8 relative z-10" />
          <motion.div
            className="absolute -inset-2 rounded-full border-2 border-cyan-400"
            animate={{
              scale: [1, 1.2, 1],
              opacity: [0.5, 0, 0.5],
            }}
            transition={{
              duration: 2,
              repeat: Infinity,
              ease: "easeInOut"
            }}
          />
        </Button>
        
        {/* System Status Indicator */}
        <motion.div 
          className="absolute -top-2 -right-2 w-6 h-6 bg-green-500 rounded-full border-2 border-white"
          animate={{ 
            scale: [1, 1.2, 1],
          }}
          transition={{
            duration: 1.5,
            repeat: Infinity,
            ease: "easeInOut"
          }}
        >
          <div className="w-full h-full rounded-full bg-green-400 animate-pulse"></div>
        </motion.div>
      </motion.div>

      {/* System Activation Animation */}
      <AnimatePresence>
        {isSystemOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center pointer-events-none"
          >
            <motion.div
              className="text-center"
              initial={{ scale: 0.5, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.5, opacity: 0 }}
            >
              <div className="relative">
                <motion.div
                  className="w-32 h-32 mx-auto mb-4 bg-gradient-to-br from-cyan-500 to-blue-600 rounded-full flex items-center justify-center shadow-2xl shadow-cyan-500/50"
                  animate={{
                    rotate: 360,
                  }}
                  transition={{
                    duration: 3,
                    repeat: Infinity,
                    ease: "linear"
                  }}
                >
                  <Eye className="h-16 w-16 text-white" />
                </motion.div>
                
                <motion.h2
                  className="font-mono text-2xl font-bold text-cyan-400 mb-2 tracking-wider"
                  initial={{ y: 20, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{ delay: 0.3 }}
                >
                  SYSTEM ACTIVATED
                </motion.h2>
                
                <motion.p
                  className="font-mono text-cyan-600"
                  initial={{ y: 20, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{ delay: 0.5 }}
                >
                  Welcome, {profile?.username || 'Hunter'}
                </motion.p>
                
                <motion.div
                  className="mt-4 flex justify-center gap-2"
                  initial={{ y: 20, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{ delay: 0.7 }}
                >
                  {[...Array(3)].map((_, i) => (
                    <motion.div
                      key={i}
                      className="w-2 h-2 bg-cyan-500 rounded-full"
                      animate={{
                        scale: [1, 1.5, 1],
                        opacity: [1, 0.3, 1],
                      }}
                      transition={{
                        duration: 1,
                        repeat: Infinity,
                        delay: i * 0.2,
                      }}
                    />
                  ))}
                </motion.div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      <SystemWindow isOpen={isSystemOpen} onClose={handleSystemClose} />
    </>
  );
};