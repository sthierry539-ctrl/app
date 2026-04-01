import { useState, useRef, useCallback } from "react";

const BEFORE_IMG = "https://static.prod-images.emergentagent.com/jobs/db1991f2-4272-42fb-8359-9b1347550866/images/140b1995e548d2eab15d7d9b101211ac71a37a15c33bcdb3db02acae46e76ffe.png";
const AFTER_IMG = "https://static.prod-images.emergentagent.com/jobs/db1991f2-4272-42fb-8359-9b1347550866/images/a7adb0d5d87f6ab09399dfaaf8a6f829d452e4b26a3a255ab8a856a72b0e9cf1.png";

export default function InteractiveSlider() {
  const [sliderPos, setSliderPos] = useState(50);
  const containerRef = useRef(null);
  const isDragging = useRef(false);

  const updatePosition = useCallback((clientX) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const x = clientX - rect.left;
    const percentage = Math.max(0, Math.min(100, (x / rect.width) * 100));
    setSliderPos(percentage);
  }, []);

  const handleStart = useCallback((e) => {
    isDragging.current = true;
    const clientX = e.touches ? e.touches[0].clientX : e.clientX;
    updatePosition(clientX);
  }, [updatePosition]);

  const handleMove = useCallback((e) => {
    if (!isDragging.current) return;
    e.preventDefault();
    const clientX = e.touches ? e.touches[0].clientX : e.clientX;
    updatePosition(clientX);
  }, [updatePosition]);

  const handleEnd = useCallback(() => {
    isDragging.current = false;
  }, []);

  return (
    <section
      id="preview"
      data-testid="interactive-slider-section"
      className="py-24 md:py-32 lg:py-40 bg-black"
    >
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        {/* Section header */}
        <div className="mb-16 md:mb-20">
          <p className="font-['JetBrains_Mono'] text-xs uppercase tracking-[0.2em] text-[#00FF00] mb-4">
            // Previa interativa
          </p>
          <h2 className="font-['Outfit'] text-3xl md:text-4xl lg:text-5xl font-normal tracking-tight text-white">
            A <span className="text-[#00FF00]">magia</span> da Advanse IA
          </h2>
          <p className="text-base md:text-lg text-white/50 mt-4 max-w-xl">
            Arraste para ver a transformacao. De uma foto simples a uma imagem de estudio profissional.
          </p>
        </div>

        {/* Slider */}
        <div
          ref={containerRef}
          data-testid="before-after-slider"
          className="slider-container relative w-full aspect-[4/3] md:aspect-[16/9] max-h-[600px] border border-white/10"
          onMouseDown={handleStart}
          onMouseMove={handleMove}
          onMouseUp={handleEnd}
          onMouseLeave={handleEnd}
          onTouchStart={handleStart}
          onTouchMove={handleMove}
          onTouchEnd={handleEnd}
        >
          {/* After image (full background) */}
          <img
            src={AFTER_IMG}
            alt="Depois - Imagem de estudio com IA"
            className="absolute inset-0 w-full h-full object-cover"
          />

          {/* Before image (clipped) */}
          <div
            className="slider-overlay absolute inset-0"
            style={{ width: `${sliderPos}%` }}
          >
            <img
              src={BEFORE_IMG}
              alt="Antes - Foto original"
              className="absolute inset-0 h-full object-cover"
              style={{ width: `${containerRef.current ? containerRef.current.offsetWidth : 1000}px` }}
            />
          </div>

          {/* Slider handle */}
          <div
            className="slider-handle"
            style={{ left: `${sliderPos}%` }}
          />

          {/* Labels */}
          <div className="absolute top-4 left-4 z-20 bg-black/70 px-3 py-1.5 border border-white/10">
            <span className="font-['JetBrains_Mono'] text-xs tracking-wider text-white/70">ANTES</span>
          </div>
          <div className="absolute top-4 right-4 z-20 bg-black/70 px-3 py-1.5 border border-[#00FF00]/30">
            <span className="font-['JetBrains_Mono'] text-xs tracking-wider text-[#00FF00]">DEPOIS</span>
          </div>
        </div>
      </div>
    </section>
  );
}
