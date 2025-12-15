import React, { useEffect, useState } from 'react';
import Confetti from 'react-confetti';
import { InvitationCard } from './components/InvitationCard';

const App: React.FC = () => {
  const [windowSize, setWindowSize] = useState({
    width: 0,
    height: 0,
  });
  const [isMounted, setIsMounted] = useState(false);
  
  const [guestName, setGuestName] = useState<string | null>(null);

  useEffect(() => {
    // Set mounted state
    setIsMounted(true);
    
    // Set initial size
    setWindowSize({
      width: window.innerWidth,
      height: window.innerHeight,
    });

    // Handle resizing for confetti canvas
    const handleResize = () => {
      setWindowSize({
        width: window.innerWidth,
        height: window.innerHeight,
      });
    };

    window.addEventListener('resize', handleResize);

    // Extract query parameter ?nome=
    const queryParams = new URLSearchParams(window.location.search);
    const nameParam = queryParams.get('nome');
    
    if (nameParam) {
      setGuestName(nameParam);
    }

    return () => window.removeEventListener('resize', handleResize);
  }, []);

  return (
    <div className="min-h-screen w-full bg-luxury-gradient relative overflow-hidden flex flex-col items-center justify-center p-4">
      {/* Background Ambience - subtle glowing orbs */}
      <div className="fixed top-[-10%] left-[-10%] w-[50vw] h-[50vw] bg-gold-600/10 rounded-full blur-[100px] pointer-events-none" />
      <div className="fixed bottom-[-10%] right-[-10%] w-[50vw] h-[50vw] bg-gold-400/5 rounded-full blur-[100px] pointer-events-none" />

      {/* Confetti Celebration - Only render on client to avoid layout shifts/errors */}
      {isMounted && (
        <div className="fixed inset-0 pointer-events-none z-50">
          <Confetti
            width={windowSize.width}
            height={windowSize.height}
            recycle={false}
            numberOfPieces={300}
            gravity={0.05}
            colors={['#D4AF37', '#FDE68A', '#FFFFFF', '#B4941F']}
          />
        </div>
      )}

      {/* Main Content */}
      <main className="w-full max-w-md z-10 my-4">
        <InvitationCard guestName={guestName} />
      </main>

      {/* Footer / Copyright */}
      <footer className="mt-8 text-center text-white/20 text-xs font-sans z-10 mb-4">
        <p>Developer Daniel S. Farias - contato (96) 99125-6601</p>
      </footer>
    </div>
  );
};

export default App;