import React, { useRef, useEffect, useState } from 'react';
import { Scale, Ruler as RulerIcon, Moon } from 'lucide-react';

interface RulerPickerProps {
  label: string;
  value: number;
  min: number;
  max: number;
  onChange: (val: number) => void;
  unit: string;
  type: string;
}

export default function RulerPicker({ label, value, min, max, onChange, unit, type }: RulerPickerProps) {
  const viewportRef = useRef<HTMLDivElement>(null);
  const [viewportWidth, setViewportWidth] = useState(0);

  // Measure the track viewport width to keep the custom center alignment pixel-perfect
  useEffect(() => {
    if (!viewportRef.current) return;
    
    setViewportWidth(viewportRef.current.getBoundingClientRect().width);
    
    if (typeof ResizeObserver !== 'undefined') {
      const resizeObserver = new ResizeObserver((entries) => {
        for (let entry of entries) {
          setViewportWidth(entry.contentRect.width);
        }
      });
      resizeObserver.observe(viewportRef.current);
      return () => resizeObserver.disconnect();
    }
  }, []);

  const tickWidth = 14; // balanced width to prevent barcode style clustering
  
  // Center is viewportWidth / 2.
  // We offset the inner track so that the selected tick ends up exactly at center.
  const translationOffset = viewportWidth > 0 
    ? (viewportWidth / 2) - ((value - min) * tickWidth) - (tickWidth / 2)
    : 0;

  // Generate ticks array
  const ticks = [];
  for (let i = min; i <= max; i++) {
    ticks.push(i);
  }

  // Floating top right icons matching the screenshot
  const IconComponent = type === 'weight' 
    ? <Scale className="w-4 h-4 text-[#FF5D22]/70" />
    : type === 'height'
      ? <RulerIcon className="w-4 h-4 text-[#FF5D22]/70" />
      : <Moon className="w-4 h-4 text-[#FF5D22]/70" />;

  return (
    <div className="w-full flex flex-col space-y-2" id={`ruler-picker-wrapper-${type}`}>
      {/* Centered High contrast white title with elegant tracking matching Korah standard */}
      <h4 className="text-center font-sans font-bold text-xs text-neutral-300 tracking-tight" id={`ruler-label-${type}`}>
        {label}
      </h4>

      {/* Styled card with black background and premium hot orange borders */}
      <div 
        className="relative bg-neutral-950 border border-[#FF5D22]/20 rounded-2xl p-2 pt-1.5 pb-1.5 flex flex-col items-center justify-between overflow-hidden shadow-[0_8px_20px_-8px_rgba(255,93,34,0.1)] select-none h-[112px] w-full"
        id={`ruler-card-${type}`}
      >
        {/* Top-Right Floating Icon */}
        <div className="absolute top-2 right-3 opacity-60 scale-90" id={`ruler-icon-${type}`}>
          {IconComponent}
        </div>

        {/* 1. Large Active Number with responsive, precise decrement/increment touch targets */}
        <div className="mt-0 flex items-center justify-between gap-3 w-full max-w-[155px] relative z-40" id={`active-num-display-${type}`}>
          <button
            type="button"
            onClick={(e) => { e.stopPropagation(); onChange(Math.max(min, value - 1)); }}
            className="w-6.5 h-6.5 rounded-full bg-[#FF5D22]/10 border border-[#FF5D22]/20 text-[#FF5D22] hover:bg-[#FF5D22]/20 flex items-center justify-center font-black text-xs transition-all cursor-pointer active:scale-95 select-none shadow-sm shrink-0"
            aria-label="Diminuir"
          >
            -
          </button>
          
          <span className="font-sans font-black text-[21px] text-[#FF5D22] tracking-tight leading-none select-none text-center flex-1">
            {value}
          </span>

          <button
            type="button"
            onClick={(e) => { e.stopPropagation(); onChange(Math.min(max, value + 1)); }}
            className="w-6.5 h-6.5 rounded-full bg-[#FF5D22]/10 border border-[#FF5D22]/20 text-[#FF5D22] hover:bg-[#FF5D22]/20 flex items-center justify-center font-black text-xs transition-all cursor-pointer active:scale-95 select-none shadow-sm shrink-0"
            aria-label="Aumentar"
          >
            +
          </button>
        </div>

        {/* 2. Visual Sliding Ruler Area */}
        <div 
          ref={viewportRef}
          className="relative w-full h-8.5 flex items-center justify-center overflow-hidden my-0.5 bg-neutral-900/40 rounded-xl border border-[#FF5D22]/5" 
          id={`ruler-track-viewport-${type}`}
        >
          {/* Centered Fixed Dark Orange Marker Line pointing exactly at active selection */}
          <div className="absolute top-0 bottom-0 left-1/2 -translate-x-1/2 w-[2px] bg-[#FF5D22] rounded-full z-20 h-4.5 mt-2" id={`ruler-center-marker-${type}`}></div>

          {/* Shifting Ticks Strip */}
          <div 
            className="absolute left-0 top-0 h-full flex items-start transition-transform duration-200 ease-out will-change-transform"
            style={{ 
              transform: `translateX(${translationOffset}px)`,
              width: `${(ticks.length) * tickWidth}px`
            }}
            id={`ruler-ticks-strip-${type}`}
          >
            {ticks.map((val) => {
              const isMajor = val % 10 === 0;
              const isMedium = val % 5 === 0;
              const isSelected = val === value;

              return (
                <div 
                  key={val} 
                  className="flex flex-col items-center justify-start h-full pt-0.5"
                  style={{ width: `${tickWidth}px` }}
                >
                  {/* Major tick numeric labels e.g. 50, 60, 70, 80, 90 */}
                  <div className="h-3 flex items-center justify-center">
                    {isMajor && (
                      <span className={`text-[8px] font-mono font-bold leading-none select-none transition-all ${isSelected ? 'text-[#FF5D22] font-black scale-105' : 'text-neutral-500'}`}>
                        {val}
                      </span>
                    )}
                  </div>

                  {/* Tick line */}
                  <div 
                    className={`w-[1px] rounded-full transition-all ${
                      isSelected 
                        ? 'h-5 bg-[#FF5D22] w-[1.2px]' 
                        : isMajor 
                          ? 'h-3.5 bg-[#FF5D22]/35' 
                          : isMedium 
                            ? 'h-2.5 bg-[#FF5D22]/20' 
                            : 'h-1.5 bg-neutral-800'
                    }`}
                  ></div>
                </div>
              );
            })}
          </div>

          {/* Native Hidden Overlay Range Slider restricted ONLY to the track zone */}
          <input 
            type="range"
            min={min}
            max={max}
            value={value}
            onChange={(e) => onChange(parseInt(e.target.value, 10))}
            className="absolute inset-0 w-full h-full opacity-0 cursor-ew-resize z-30 touch-pan-x"
            id={`ruler-range-input-${type}`}
            aria-label={label}
          />
        </div>

        {/* 3. Sub-Label showing metric unit ("KG" or "CM") */}
        <div className="text-center font-mono font-black text-[10px] tracking-wider text-white uppercase pt-0.5" id={`ruler-unit-${type}`}>
          {unit}
        </div>
      </div>
    </div>
  );
}
