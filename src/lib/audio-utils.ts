'use client';

export const playBeep = () => {
  if (typeof window === 'undefined') return;
  
  try {
    const audioCtx = new (window.AudioContext || (window as any).webkitAudioContext)();
    const oscillator = audioCtx.createOscillator();
    const gainNode = audioCtx.createGain();

    oscillator.connect(gainNode);
    gainNode.connect(audioCtx.destination);

    oscillator.type = 'sine';
    // Classic EVM beep frequency (approx 1000Hz - 1200Hz)
    oscillator.frequency.setValueAtTime(1000, audioCtx.currentTime); 
    
    gainNode.gain.setValueAtTime(0.15, audioCtx.currentTime);
    // Longer decay for a "slight long" beep
    const duration = 1.5; 
    gainNode.gain.exponentialRampToValueAtTime(0.0001, audioCtx.currentTime + duration);

    oscillator.start();
    oscillator.stop(audioCtx.currentTime + duration);
  } catch (e) {
    console.error('Failed to play beep:', e);
  }
};
