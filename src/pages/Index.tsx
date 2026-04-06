import { useState, useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';

// Adjust these paths if your files are in different folders!
import Login from './Login'; 
import Monitor from './Monitor'; 

export default function Index() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [isChecking, setIsChecking] = useState(true);

  // THE MEMORY CHECK
  useEffect(() => {
    const savedUser = localStorage.getItem('turf_app_user');
    if (savedUser) {
      setIsAuthenticated(true);
    }
    setIsChecking(false);
  }, []);

  if (isChecking) return null; // Prevents a blank flash

  return (
    <AnimatePresence mode="wait">
      {!isAuthenticated ? (
        <motion.div 
          key="login"
          exit={{ opacity: 0, scale: 0.95, filter: "blur(10px)" }}
          transition={{ duration: 0.5, ease: "easeInOut" }}
          className="min-h-screen bg-[#030712]"
        >
          {/* Wait for the login form to succeed, then change status! */}
          <Login onLogin={() => setIsAuthenticated(true)} />
        </motion.div>
      ) : (
        <motion.div 
          key="dashboard"
          initial={{ opacity: 0, scale: 1.05 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5, ease: "easeOut" }}
          className="min-h-screen bg-background"
        >
          {/* They are logged in! Show the main dashboard. */}
          <Monitor /> 
        </motion.div>
      )}
    </AnimatePresence>
  );
}