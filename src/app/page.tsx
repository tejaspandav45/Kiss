"use client";
import React, { useRef, useState, useEffect } from 'react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';

export default function RoyalKissCinema() {
  const container = useRef<HTMLDivElement>(null);
  const audioRef = useRef<HTMLAudioElement>(null);
  const heartbeatRef = useRef<HTMLAudioElement>(null);
  const candleRef = useRef<HTMLDivElement>(null);
  
  const [scene, setScene] = useState(0); 
  const [isMounted, setIsMounted] = useState(false);
  const [retroObjects, setRetroObjects] = useState<any[]>([]);
  const [frameIndex, setFrameIndex] = useState(0);
  const [qIndex, setQIndex] = useState(0);

  const visualFrames = ["💝", "❤️", "🐼", "🧸", "🕯️", "🏛️", "🔱", "🌌", "💍", "🕰️"];
  const animatedIcons = ["💝", "❤️", "🐼", "🧸", "✨", "⚜️"];
  
  const royalQuestions = [
    "Will you allow me to be the silence that protects your peace? 🏛️",
    "May I remain the anchor that keeps your world steady? 🔱",
    "Will you promise to always remember the majesty within your soul? 👑"
  ];

  useEffect(() => {
    setIsMounted(true);
    // Generate animated objects (Hearts, Bears, Pandas) once mounted
    const objects = [...Array(40)].map((_, i) => ({
      id: i,
      icon: animatedIcons[Math.floor(Math.random() * animatedIcons.length)],
      left: `${Math.random() * 100}%`,
      delay: `${Math.random() * 12}s`,
      size: `${25 + Math.random() * 35}px`
    }));
    setRetroObjects(objects);

    const handleMouseMove = (e: MouseEvent) => {
      if (candleRef.current) {
        gsap.to(candleRef.current, {
          x: e.clientX - 250,
          y: e.clientY - 250,
          duration: 0.8,
          ease: "power2.out"
        });
      }
    };
    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  const startFilm = () => {
    setScene(1);
    if (audioRef.current) {
      audioRef.current.volume = 0;
      audioRef.current.play().catch(() => {});
      gsap.to(audioRef.current, { volume: 0.6, duration: 6 });
    }
  };

  useGSAP(() => {
    if (!isMounted) return;
    
    if (scene === 1) {
      const tl = gsap.timeline();
      tl.to(".prologue-msg", { opacity: 1, y: 0, duration: 3.5, stagger: 2.5 })
        .to(".scene-1", { opacity: 0, duration: 2, delay: 2, onComplete: () => setScene(2) });
    }

    if (scene === 4) {
      if (heartbeatRef.current) {
        heartbeatRef.current.volume = 0.5;
        heartbeatRef.current.play().catch(() => {});
      }
      const frameTl = gsap.timeline();
      visualFrames.forEach((_, i) => {
        frameTl.to({}, {
          duration: 3.5,
          onStart: () => setFrameIndex(i),
          onComplete: () => {
            if (i === visualFrames.length - 1) {
              gsap.to(heartbeatRef.current, { volume: 0, duration: 3, onComplete: () => {
                heartbeatRef.current?.pause();
                setScene(5);
              }});
            }
          }
        });
      });
    }
  }, { scope: container, dependencies: [scene, isMounted] });

  if (!isMounted) return null;

  return (
    <main ref={container} className="relative h-screen w-full bg-[#030508] film-burn overflow-hidden">
      {/* Background Score - Ensure 'new.mp3' is in /public */}
      <audio ref={audioRef} loop><source src="/new.mp3" type="audio/mp3" /></audio>
      {/* Heartbeat sync sound - Ensure 'heartbeat.mp3' is in /public */}
      <audio ref={heartbeatRef} loop><source src="/heartbeat.mp3" type="audio/mp3" /></audio>
      
      <div ref={candleRef} className="candle-glow" />

      {/* Persistent Animated Royal Objects (Hearts, Pandas, Bears) */}
      <div className="absolute inset-0 z-10 pointer-events-none">
        {retroObjects.map((obj) => (
          <div key={obj.id} className="retro-object" style={{ left: obj.left, fontSize: obj.size, animationDelay: obj.delay }}>{obj.icon}</div>
        ))}
      </div>

      {scene === 0 && (
        <div onClick={startFilm} className="absolute inset-0 z-[100] flex flex-col items-center justify-center cursor-pointer">
          <div className="w-px h-32 bg-gradient-to-b from-transparent via-[#c5a059]/40 to-transparent mb-8" />
          <p className="text-[#fffef2] tracking-[1.2em] text-[10px] uppercase font-light animate-pulse text-center">Commence The Royal Tribute</p>
          {/* <p className="mt-4 text-[8px] tracking-[0.4em] text-white/20 uppercase italic">Pal Pal Dil Ke Paas • 1990 Archive</p> */}
        </div>
      )}

      {scene === 1 && (
        <div className="scene-1 absolute inset-0 flex flex-col items-center justify-center z-20 px-10 text-center">
          <p className="prologue-msg opacity-0 translate-y-10 serif-royal italic text-3xl text-[#c5a059]/80 mb-8 leading-relaxed">
            "The Song that you will like the most....."
          </p>
          <p className="prologue-msg opacity-0 translate-y-10 serif-royal text-4xl text-[#fffef2]">
            You are the poetry that my soul finally learned to recite.
          </p>
        </div>
      )}

      {scene === 2 && (
        <div className="absolute inset-0 flex flex-col items-center justify-center z-20 px-6 text-center animate-in fade-in zoom-in duration-[3000ms]">
          <h1 className="serif-royal text-6xl md:text-[9.5rem] text-[#fffef2] font-light mb-6">Her Highness Vaishnavi</h1>
          <div className="max-w-2xl space-y-4 mb-10">
             <p className="text-[#c5a059] tracking-[0.3em] uppercase text-[11px]">A Grace That Outshines The Palace Moonlight</p>
             <p className="serif-royal italic text-[#fffef2]/60 text-lg">Your presence is a sanctuary where my chaotic world finds its silent, perfect order.</p>
          </div>
          <button onClick={() => setScene(3)} className="text-[10px] tracking-[0.6em] text-[#c5a059] uppercase border-b border-[#c5a059]/20 pb-1">Enter The Inner Sanctuary</button>
        </div>
      )}

      {scene === 3 && (
        <div className="absolute inset-0 flex flex-col items-center justify-center z-[70] p-6 animate-in fade-in duration-[2000ms] text-center">
           <div className="royal-glass w-full max-w-3xl p-16 md:p-24 space-y-12">
            <p className="serif-royal italic text-[#fffef2] text-2xl md:text-3xl leading-relaxed">
               {royalQuestions[qIndex]}
            </p>
            <div className="flex flex-col sm:flex-row gap-6 justify-center">
               <button onClick={() => qIndex < royalQuestions.length - 1 ? setQIndex(qIndex+1) : setScene(4)} 
                       className="px-12 py-4 bg-[#c5a059] text-[#030508] font-bold tracking-widest uppercase text-xs">Yes, Always ⚜️</button>
               <button onClick={() => qIndex < royalQuestions.length - 1 ? setQIndex(qIndex+1) : setScene(4)}
                       className="px-12 py-4 border border-[#c5a059] text-[#c5a059] font-bold tracking-widest uppercase text-xs">Of Course ✨</button>
            </div>
          </div>
        </div>
      )}

      {scene === 4 && (
        <div className="absolute inset-0 flex flex-col items-center justify-center z-50 text-center">
          <p className="absolute top-20 serif-royal italic text-xl text-[#fffef2]/40 animate-pulse px-6">Close your eyes and feel the melody... let the heart speak where lips cannot.</p>
          <div key={frameIndex} className="animate-in fade-in zoom-in duration-[2500ms] flex flex-col items-center">
            <div className="w-80 h-80 rounded-full flex items-center justify-center shadow-[0_0_100px_rgba(197,160,89,0.2)] animate-royal-heartbeat">
              <span className="text-[13rem] filter sepia(0.8) contrast(1.1) opacity-40">{visualFrames[frameIndex]}</span>
            </div>
            <p className="mt-20 text-[10px] tracking-[1.2em] text-[#c5a059]/60 uppercase font-light">Feel Every Heartbeat • Act {frameIndex + 1}</p>
          </div>
        </div>
      )}

      {scene === 5 && (
        <div className="absolute inset-0 flex flex-col items-center justify-center z-[80] text-center px-8 animate-in fade-in duration-[5000ms]">
          <div className="mb-20 space-y-6">
            <p className="serif-royal italic text-2xl text-white/30">Sanctuary. Honor. Eternity.</p>
            <h1 className="serif-royal italic text-6xl md:text-[11rem] text-[#fffef2] leading-none drop-shadow-[0_0_40px_rgba(197,160,89,0.4)]">Happy Kiss Day</h1>
            <p className="serif-royal text-[#c5a059] text-3xl mt-8 font-bold">Vaishnavi</p>
            <div className="max-w-2xl mx-auto pt-10 border-t border-[#c5a059]/20">
               <p className="serif-royal italic text-[#fffef2] text-3xl mb-4 leading-snug">
                  "Tonight, I do not seek your lips; I choose your forehead."
               </p>
               <p className="serif-royal text-[#fffef2]/80 text-xl leading-relaxed">
                  Because that is where my respect rests, where my quiet promises live, and where my devotion stands—composed, unwavering, and eternal.
               </p>
            </div>
          </div>
          <div className="absolute bottom-12 flex flex-col items-center opacity-30 gap-4">
             <div className="w-24 h-px bg-[#c5a059]" />
             <p className="text-[9px] tracking-[0.6em] uppercase">Produced by Tejas • Royal Cinematic Archive</p>
          </div>
        </div>
      )}
    </main>
  );
}
