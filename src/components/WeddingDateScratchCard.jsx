import { useEffect, useRef, useState } from 'react';

const weddingTimestamp = Date.parse('2027-01-29T00:00:00+05:30');
const scratchThreshold = 40;
const sampleWidth = 48;
const sampleHeight = 32;

function getRemainingMilliseconds() {
  return Math.max(0, weddingTimestamp - Date.now());
}

function getCountdownUnits(milliseconds) {
  const totalSeconds = Math.floor(milliseconds / 1000);
  const days = Math.floor(totalSeconds / 86400);
  const hours = Math.floor((totalSeconds % 86400) / 3600);
  const minutes = Math.floor((totalSeconds % 3600) / 60);
  const seconds = totalSeconds % 60;

  return [
    { label: 'Days', value: days },
    { label: 'Hours', value: hours },
    { label: 'Minutes', value: minutes },
    { label: 'Seconds', value: seconds }
  ];
}

function drawFoil(context, width, height) {
  const foil = context.createLinearGradient(0, 0, width, height);
  foil.addColorStop(0, '#9d702d');
  foil.addColorStop(0.24, '#d6b66e');
  foil.addColorStop(0.5, '#b88b3b');
  foil.addColorStop(0.76, '#e0c77f');
  foil.addColorStop(1, '#946a2b');

  context.globalCompositeOperation = 'source-over';
  context.fillStyle = foil;
  context.fillRect(0, 0, width, height);

  context.save();
  context.globalAlpha = 0.16;
  context.lineWidth = 1;
  for (let offset = -height; offset < width; offset += 9) {
    context.beginPath();
    context.moveTo(offset, 0);
    context.lineTo(offset + height, height);
    context.strokeStyle = offset % 18 === 0 ? '#fff0bd' : '#69491d';
    context.stroke();
  }
  context.restore();

  context.strokeStyle = 'rgba(77, 48, 15, .55)';
  context.lineWidth = 1;
  context.strokeRect(12, 12, width - 24, height - 24);
  context.strokeStyle = 'rgba(255, 239, 190, .54)';
  context.strokeRect(16, 16, width - 32, height - 32);

  context.textAlign = 'center';
  context.textBaseline = 'middle';
  context.fillStyle = '#4c3518';
  context.font = `600 ${Math.max(14, Math.min(18, width * 0.035))}px Georgia, serif`;
  context.fillText('Scratch gently to reveal', width / 2, height / 2 - 7);
  context.font = '11px Georgia, serif';
  context.letterSpacing = '2px';
  context.fillText('A DATE TO REMEMBER', width / 2, height / 2 + 17);
}

export default function WeddingDateScratchCard() {
  const [isRevealed, setIsRevealed] = useState(false);
  const [scratchPercent, setScratchPercent] = useState(0);
  const [remainingMilliseconds, setRemainingMilliseconds] = useState(getRemainingMilliseconds);
  const [canvasAvailable, setCanvasAvailable] = useState(true);
  const canvasRef = useRef(null);
  const surfaceRef = useRef(null);
  const drawingRef = useRef(false);
  const lastPointRef = useRef(null);
  const lastProgressCheckRef = useRef(0);
  const hasScratchedRef = useRef(false);
  const sampleCanvasRef = useRef(null);
  const sampleContextRef = useRef(null);

  useEffect(() => {
    if (!isRevealed) return undefined;

    const updateCountdown = () => {
      setRemainingMilliseconds(getRemainingMilliseconds());
    };

    updateCountdown();
    const intervalId = window.setInterval(updateCountdown, 1000);
    return () => window.clearInterval(intervalId);
  }, [isRevealed]);

  useEffect(() => {
    const canvas = canvasRef.current;
    const surface = surfaceRef.current;
    if (!canvas || !surface) return undefined;

    const context = canvas.getContext('2d', { willReadFrequently: true });
    const sampleCanvas = document.createElement('canvas');
    sampleCanvas.width = sampleWidth;
    sampleCanvas.height = sampleHeight;
    const sampleContext = sampleCanvas.getContext('2d', { willReadFrequently: true });

    if (!context || !sampleContext) {
      setCanvasAvailable(false);
      return undefined;
    }

    sampleCanvasRef.current = sampleCanvas;
    sampleContextRef.current = sampleContext;

    const resizeCanvas = () => {
      const { width, height } = surface.getBoundingClientRect();
      if (!width || !height) return;

      let scratchedCanvas = null;
      if (hasScratchedRef.current && canvas.width && canvas.height) {
        scratchedCanvas = document.createElement('canvas');
        scratchedCanvas.width = canvas.width;
        scratchedCanvas.height = canvas.height;
        scratchedCanvas.getContext('2d')?.drawImage(canvas, 0, 0);
      }

      const pixelRatio = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.round(width * pixelRatio);
      canvas.height = Math.round(height * pixelRatio);
      context.setTransform(pixelRatio, 0, 0, pixelRatio, 0, 0);

      if (scratchedCanvas) {
        context.drawImage(scratchedCanvas, 0, 0, scratchedCanvas.width, scratchedCanvas.height, 0, 0, width, height);
      } else {
        drawFoil(context, width, height);
      }
    };

    resizeCanvas();
    let resizeObserver;
    if ('ResizeObserver' in window) {
      resizeObserver = new ResizeObserver(resizeCanvas);
      resizeObserver.observe(surface);
    } else {
      window.addEventListener('resize', resizeCanvas);
    }

    return () => {
      resizeObserver?.disconnect();
      window.removeEventListener('resize', resizeCanvas);
      sampleCanvasRef.current = null;
      sampleContextRef.current = null;
    };
  }, []);

  function revealCard() {
    drawingRef.current = false;
    setIsRevealed(true);
  }

  function getPoint(event) {
    const bounds = event.currentTarget.getBoundingClientRect();
    return { x: event.clientX - bounds.left, y: event.clientY - bounds.top };
  }

  function scratchTo(point) {
    const canvas = canvasRef.current;
    const context = canvas?.getContext('2d');
    const bounds = canvas?.getBoundingClientRect();
    if (!canvas || !context || !bounds) return;

    const brushSize = Math.max(28, Math.min(44, bounds.width * 0.085));
    context.globalCompositeOperation = 'destination-out';
    context.lineCap = 'round';
    context.lineJoin = 'round';
    context.lineWidth = brushSize;
    context.beginPath();

    const previousPoint = lastPointRef.current;
    if (previousPoint) {
      context.moveTo(previousPoint.x, previousPoint.y);
      context.lineTo(point.x, point.y);
      context.stroke();
    } else {
      context.arc(point.x, point.y, brushSize / 2, 0, Math.PI * 2);
      context.fill();
    }

    context.globalCompositeOperation = 'source-over';
    lastPointRef.current = point;
    hasScratchedRef.current = true;
  }

  function measureScratchProgress() {
    const canvas = canvasRef.current;
    const sampleCanvas = sampleCanvasRef.current;
    const sampleContext = sampleContextRef.current;
    if (!canvas || !sampleCanvas || !sampleContext) return;

    sampleContext.clearRect(0, 0, sampleWidth, sampleHeight);
    sampleContext.drawImage(canvas, 0, 0, canvas.width, canvas.height, 0, 0, sampleWidth, sampleHeight);
    const pixels = sampleContext.getImageData(0, 0, sampleWidth, sampleHeight).data;
    let transparentPixels = 0;

    for (let index = 3; index < pixels.length; index += 4) {
      if (pixels[index] < 32) transparentPixels += 1;
    }

    const progress = Math.round((transparentPixels / (sampleWidth * sampleHeight)) * 100);
    setScratchPercent(progress);

    if (progress >= scratchThreshold) revealCard();
  }

  function handlePointerDown(event) {
    if (isRevealed || event.button !== 0) return;
    event.preventDefault();
    event.currentTarget.setPointerCapture(event.pointerId);
    drawingRef.current = true;
    lastProgressCheckRef.current = performance.now();
    lastPointRef.current = null;
    scratchTo(getPoint(event));
    measureScratchProgress();
  }

  function handlePointerMove(event) {
    if (!drawingRef.current) return;
    event.preventDefault();
    scratchTo(getPoint(event));

    const now = performance.now();
    if (now - lastProgressCheckRef.current >= 160) {
      lastProgressCheckRef.current = now;
      measureScratchProgress();
    }
  }

  function handlePointerUp() {
    if (!drawingRef.current) return;
    drawingRef.current = false;
    lastPointRef.current = null;
    measureScratchProgress();
  }

  function handleKeyDown(event) {
    if (!isRevealed && (event.key === 'Enter' || event.key === ' ')) {
      event.preventDefault();
      revealCard();
    }
  }

  const countdownUnits = getCountdownUnits(remainingMilliseconds);

  return (
    <section className="wedding-date-card" aria-label="Wedding date scratch card">
      <h3 className="wedding-date-prompt">A Special Date Awaits...</h3>
      <p className="wedding-date-instruction">Gently scratch the gold foil to reveal our wedding date.</p>
      <div
        className="wedding-date-scratch-surface"
        ref={surfaceRef}
        data-scratch-progress={scratchPercent}
      >
        <div className={`wedding-date-reveal${isRevealed ? ' is-revealed' : ''}`} aria-hidden={!isRevealed}>
          <div className="wedding-date-divider" aria-hidden="true"><span />✦<span /></div>
          <p className="wedding-date-value">29th January 2027</p>
          {isRevealed && (
            remainingMilliseconds === 0 ? (
              <p className="wedding-countdown-message" role="status">The celebrations have begun!</p>
            ) : (
              <div className="wedding-countdown" role="timer" aria-label="Time remaining until the wedding">
                {countdownUnits.map((unit) => (
                  <div className="wedding-countdown-unit" key={unit.label}>
                    <span>{String(unit.value).padStart(2, '0')}</span>
                    <span>{unit.label}</span>
                  </div>
                ))}
              </div>
            )
          )}
        </div>
        {canvasAvailable ? (
          <canvas
            ref={canvasRef}
            className={`wedding-date-foil${isRevealed ? ' is-clearing' : ''}`}
            role="button"
            tabIndex={isRevealed ? -1 : 0}
            aria-label="Scratch the gold foil to reveal the wedding date, or press Enter"
            onPointerDown={handlePointerDown}
            onPointerMove={handlePointerMove}
            onPointerUp={handlePointerUp}
            onPointerCancel={handlePointerUp}
            onKeyDown={handleKeyDown}
          />
        ) : (
          <button className="wedding-date-fallback" type="button" onClick={revealCard}>
            Tap to reveal the wedding date
          </button>
        )}
      </div>
    </section>
  );
}
