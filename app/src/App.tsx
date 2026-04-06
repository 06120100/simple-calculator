import { Calculator } from '@/components/Calculator';
import './App.css';

function App() {
  return (
    <div className="min-h-screen w-full relative overflow-hidden">
      {/* Logo Background */}
      <div 
        className="absolute inset-0 logo-background"
        style={{
          backgroundImage: 'url(/logo-bg.png)',
          backgroundSize: '300px',
          backgroundPosition: 'center',
          backgroundRepeat: 'repeat',
          opacity: 0.15,
        }}
      />
      
      {/* Gradient Overlay */}
      <div 
        className="absolute inset-0"
        style={{
          background: 'linear-gradient(135deg, rgba(59, 130, 246, 0.3) 0%, rgba(147, 51, 234, 0.3) 50%, rgba(236, 72, 153, 0.3) 100%)',
        }}
      />

      {/* Content */}
      <div className="relative z-10 min-h-screen flex flex-col items-center justify-center p-4">
        {/* Title */}
        <h1 className="text-4xl md:text-5xl font-bold text-white mb-8 drop-shadow-lg">
          Logo计算器
        </h1>
        
        {/* Calculator */}
        <Calculator className="w-full max-w-sm" />
        
        {/* Footer */}
        <p className="mt-8 text-white/70 text-sm">
          点击按钮进行计算
        </p>
      </div>
    </div>
  );
}

export default App;
