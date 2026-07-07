import React from 'react';
import { Volume2, VolumeX, Shield, Zap, RefreshCw, Activity } from 'lucide-react';
import { playClickSound, playGravitySwitchSound } from '../utils/sounds';
import confetti from 'canvas-confetti';

export const GravityControls = ({
  gravityActive,
  setGravityActive,
  speedMultiplier,
  setSpeedMultiplier,
  isMuted,
  setIsMuted,
  onScatter,
  onRecalibrate,
  isMobile
}) => {
  const handleGravityToggle = () => {
    playGravitySwitchSound();
    setGravityActive(!gravityActive);
  };

  const handleMuteToggle = () => {
    setIsMuted(!isMuted);
    playClickSound();
  };

  const handleScatter = () => {
    playClickSound();
    
    // Trigger confetti explosion from the center of the screen
    confetti({
      particleCount: 100,
      spread: 75,
      origin: { y: 0.6 },
      colors: ['#00d4ff', '#f59e0b', '#020617', '#e2e8f0']
    });

    if (onScatter) {
      onScatter();
    }
  };

  return (
    <div className="flex flex-col gap-4 w-full text-slate-300">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <Activity className="w-4 h-4 text-brand-cyan animate-pulse" />
          <span className="font-mono text-xs text-slate-400 tracking-wider">SYSTEM STATUS: NOMINAL</span>
        </div>
        <button
          onClick={handleMuteToggle}
          className="p-1.5 rounded border border-slate-700 bg-slate-800/40 hover:bg-slate-700/50 hover:text-brand-cyan transition-colors"
          title={isMuted ? "Unmute sound" : "Mute sound"}
        >
          {isMuted ? <VolumeX className="w-3.5 h-3.5 text-slate-400" /> : <Volume2 className="w-3.5 h-3.5 text-brand-cyan" />}
        </button>
      </div>

      <div className="border-t border-slate-800 my-1"></div>

      {/* Grid status details */}
      <div className="grid grid-cols-2 gap-2 text-left font-mono text-[11px] bg-slate-950/50 p-2 rounded border border-slate-900">
        <div>
          <span className="text-slate-500">GRAVITY FIELD:</span>{" "}
          <span className={gravityActive ? "text-brand-cyan font-bold" : "text-brand-amber font-bold"}>
            {gravityActive ? "1.0G (DOWN)" : "0.0G (DRIFT)"}
          </span>
        </div>
        <div>
          <span className="text-slate-500">CORE INTEGRITY:</span> <span className="text-green-400 font-bold">100%</span>
        </div>
        <div>
          <span className="text-slate-500">SECURE SHELL:</span> <span className="text-brand-cyan">ACTIVE</span>
        </div>
        <div>
          <span className="text-slate-500">DB QUERIES:</span> <span className="text-slate-400">SYNCED</span>
        </div>
      </div>

      {/* Control Actions */}
      <div className="flex flex-col gap-3">
        {/* Gravity Field Toggle */}
        <div className="flex flex-col gap-1.5">
          <label className="font-mono text-[10px] text-slate-500 tracking-wider text-left">GRAVITY COIL STATE</label>
          <button
            onClick={handleGravityToggle}
            className={`w-full flex items-center justify-center gap-2 py-2 px-3 rounded font-mono text-xs font-semibold tracking-widest border transition-all cursor-pointer ${
              gravityActive
                ? "bg-brand-cyan/10 border-brand-cyan/40 text-brand-cyan hover:bg-brand-cyan/20"
                : "bg-brand-amber/10 border-brand-amber/40 text-brand-amber hover:bg-brand-amber/20"
            }`}
          >
            <Shield className="w-3.5 h-3.5" />
            {gravityActive ? "STABILIZE GRAVITY" : "DISENGAGE GRAVITY"}
          </button>
        </div>

        {/* Speed Multiplier slider */}
        <div className="flex flex-col gap-1.5">
          <div className="flex justify-between items-center font-mono text-[10px] text-slate-500 tracking-wider">
            <span>OSCILLATION RATE</span>
            <span className="text-brand-cyan font-bold">{speedMultiplier.toFixed(1)}x</span>
          </div>
          <input
            type="range"
            min="0.2"
            max="3"
            step="0.1"
            value={speedMultiplier}
            onChange={(e) => {
              setSpeedMultiplier(parseFloat(e.target.value));
              playClickSound();
            }}
            className="w-full accent-brand-cyan cursor-pointer h-1 bg-slate-800 rounded-lg appearance-none"
          />
        </div>

        {/* Shockwave / Scatter Trigger */}
        {!isMobile && (
          <div className="flex flex-col gap-3">
            <div className="flex flex-col gap-1.5">
              <label className="font-mono text-[10px] text-slate-500 tracking-wider text-left">ZERO GRAVITY SPARK</label>
              <button
                onClick={handleScatter}
                className="w-full flex items-center justify-center gap-2 py-2 px-3 rounded font-mono text-xs font-semibold tracking-widest bg-slate-900 border border-slate-700 hover:border-brand-amber hover:text-brand-amber hover:shadow-[0_0_10px_rgba(245,158,11,0.15)] transition-all cursor-pointer text-slate-300"
              >
                <Zap className="w-3.5 h-3.5 text-brand-amber" />
                TRIGGER ANOMALY
              </button>
            </div>

            <div className="flex flex-col gap-1.5">
              <label className="font-mono text-[10px] text-slate-500 tracking-wider text-left">GRID ALIGNMENT</label>
              <button
                onClick={() => {
                  playClickSound();
                  if (onRecalibrate) onRecalibrate();
                }}
                className="w-full flex items-center justify-center gap-2 py-2 px-3 rounded font-mono text-xs font-semibold tracking-widest bg-slate-900 border border-slate-700 hover:border-brand-cyan hover:text-brand-cyan hover:shadow-[0_0_10px_rgba(0,212,255,0.15)] transition-all cursor-pointer text-slate-300"
              >
                <RefreshCw className="w-3.5 h-3.5 text-brand-cyan" />
                RECALIBRATE GRID
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
export default GravityControls;
