import { useEffect, useRef, useState } from 'react';
import { FaceMesh, Results } from '@mediapipe/face_mesh';
import { Camera } from '@mediapipe/camera_utils';
import { useAccessibility } from '../contexts/AccessibilityContext';

export function HeadCursor() {
  const { headTracking, setVirtualCursorPos } = useAccessibility();
  const videoRef = useRef<HTMLVideoElement>(null);
  const [isActive, setIsActive] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // Smooth movement variables
  const posRef = useRef({ x: window.innerWidth / 2, y: window.innerHeight / 2 });
  const targetPosRef = useRef({ x: window.innerWidth / 2, y: window.innerHeight / 2 });

  useEffect(() => {
    if (!headTracking) {
      setIsActive(false);
      return;
    }

    let faceMesh: FaceMesh;
    let camera: Camera;

    async function init() {
      try {
        faceMesh = new FaceMesh({
          locateFile: (file) => `https://cdn.jsdelivr.net/npm/@mediapipe/face_mesh/${file}`,
        });

        faceMesh.setOptions({
          maxNumFaces: 1,
          refineLandmarks: true,
          minDetectionConfidence: 0.5,
          minTrackingConfidence: 0.5,
        });

        faceMesh.onResults((results: Results) => {
          if (results.multiFaceLandmarks && results.multiFaceLandmarks.length > 0) {
            const landmarks = results.multiFaceLandmarks[0];
            
            // Use landmark 1 (nose tip) or similar for better stability
            // Landmarks are normalized 0-1
            // We want to map face rotation/movement to screen
            // A simple way is to use the nose position relative to face center
            // but for "pointing", we might want to use head rotation
            
            // Simple mapping: face center position in camera
            // Camera is usually mirrored
            const nose = landmarks[1];
            
            // Sensitive mapping: small head movements = large screen movements
            // We calibrate to a central box
            const sensitivity = 5; // Adjustment factor
            const offsetX = (nose.x - 0.5) * sensitivity;
            const offsetY = (nose.y - 0.5) * sensitivity;
            
            const screenX = (0.5 - offsetX) * window.innerWidth; // Mirror X
            const screenY = (0.5 + offsetY) * window.innerHeight;

            targetPosRef.current = {
              x: Math.max(0, Math.min(window.innerWidth, screenX)),
              y: Math.max(0, Math.min(window.innerHeight, screenY))
            };
          }
        });

        if (videoRef.current) {
          camera = new Camera(videoRef.current, {
            onFrame: async () => {
              if (videoRef.current) {
                await faceMesh.send({ image: videoRef.current });
              }
            },
            width: 640,
            height: 480,
          });
          await camera.start();
          setIsActive(true);
        }
      } catch (err) {
        console.error('Head Tracking Error:', err);
        setError('Erro ao acessar câmera para controle de cabeça.');
      }
    }

    init();

    // Smooth loop
    let animationId: number;
    const update = () => {
      const lerp = 0.15; // Smoothness factor
      posRef.current.x += (targetPosRef.current.x - posRef.current.x) * lerp;
      posRef.current.y += (targetPosRef.current.y - posRef.current.y) * lerp;
      
      setVirtualCursorPos({ x: posRef.current.x, y: posRef.current.y });
      animationId = requestAnimationFrame(update);
    };
    update();

    return () => {
      if (camera) camera.stop();
      if (faceMesh) faceMesh.close();
      cancelAnimationFrame(animationId);
    };
  }, [headTracking, setVirtualCursorPos]);

  if (!headTracking) return null;

  return (
    <>
      <video
        ref={videoRef}
        className="fixed top-4 right-4 w-32 h-24 rounded-lg border-2 border-indigo-500 bg-black z-[100] transform -scale-x-100"
        autoPlay
        playsInline
        muted
      />
      
      {/* Virtual Cursor */}
      <div 
        className="fixed pointer-events-none z-[9999] transition-transform"
        style={{
          left: 0,
          top: 0,
          transform: `translate(${posRef.current.x}px, ${posRef.current.y}px)`,
        }}
      >
        <div className="w-8 h-8 -ml-4 -mt-4 rounded-full border-4 border-indigo-500 bg-indigo-500/20 shadow-[0_0_15px_rgba(99,102,241,0.5)] flex items-center justify-center">
          <div className="w-2 h-2 bg-white rounded-full" />
        </div>
      </div>

      {!isActive && !error && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-[9998] flex items-center justify-center text-white p-8 text-center uppercase">
          <div className="card-minimal-dark">
            <p className="animate-pulse">Iniciando Controle por Cabeça...</p>
            <p className="text-[10px] opacity-50 mt-2">Certifique-se de estar em um local iluminado</p>
          </div>
        </div>
      )}

      {error && (
        <div className="fixed top-20 right-4 w-64 card-minimal border-rose-200 bg-rose-50 text-rose-600 text-xs p-4 z-[100] uppercase">
          {error}
        </div>
      )}
    </>
  );
}
