
import React, { useRef, useState, useEffect } from 'react';

interface ScannerViewProps {
  onCancel: () => void;
  onResult: (items: string[]) => void;
}

const ScannerView: React.FC<ScannerViewProps> = ({ onCancel, onResult }) => {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [scanning, setScanning] = useState(false);

  useEffect(() => {
    async function startCamera() {
      try {
        const stream = await navigator.mediaDevices.getUserMedia({ video: { facingMode: 'environment' } });
        if (videoRef.current) {
          videoRef.current.srcObject = stream;
        }
      } catch (err) {
        console.error("Camera error:", err);
      }
    }
    startCamera();
    return () => {
      if (videoRef.current?.srcObject) {
        (videoRef.current.srcObject as MediaStream).getTracks().forEach(track => track.stop());
      }
    };
  }, []);

  const handleScan = () => {
    setScanning(true);
    setTimeout(() => {
      setScanning(false);
      onResult(['Leche', 'Huevos', 'Pan', 'Aguacates']);
    }, 2000);
  };

  return (
    <div className="fixed inset-0 z-[60] bg-black flex flex-col">
      <div className="relative flex-1">
        <video ref={videoRef} autoPlay playsInline className="w-full h-full object-cover opacity-80" />
        
        {/* Overlays */}
        <div className="absolute inset-0 flex flex-col justify-between p-8">
          <div className="flex justify-between items-center text-white">
            <button onClick={onCancel} className="size-10 bg-white/20 backdrop-blur-md rounded-full flex items-center justify-center">
              <span className="material-symbols-outlined">close</span>
            </button>
            <h2 className="text-lg font-bold">Escáner IA</h2>
            <div className="size-10"></div>
          </div>

          <div className="flex-1 flex items-center justify-center">
            <div className="relative w-64 h-64 border-2 border-primary rounded-3xl overflow-hidden">
               <div className={`absolute inset-x-0 h-1 bg-primary/50 shadow-[0_0_15px_rgba(19,236,109,0.8)] animate-pulse transition-all duration-700 ${scanning ? 'top-full' : 'top-0'}`} />
            </div>
          </div>

          <div className="text-center text-white space-y-6">
            <p className="text-sm font-medium opacity-80 px-10">Enfoca tu ticket de compra o tu nevera para añadir productos automáticamente</p>
            <button 
              onClick={handleScan}
              disabled={scanning}
              className={`size-20 rounded-full bg-white flex items-center justify-center mx-auto shadow-2xl active:scale-90 transition-all ${scanning ? 'opacity-50' : ''}`}
            >
              <div className="size-16 rounded-full border-4 border-black/5 flex items-center justify-center">
                <div className="size-12 rounded-full bg-primary flex items-center justify-center text-background-dark shadow-inner">
                  <span className="material-symbols-outlined text-3xl font-bold">photo_camera</span>
                </div>
              </div>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ScannerView;
