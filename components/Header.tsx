import React from 'react';
import { MODELS } from '../constants';
import { ModelConfig } from '../types';

interface HeaderProps {
  selectedModel: string;
  onModelChange: (model: string) => void;
}

const Header: React.FC<HeaderProps> = ({ selectedModel, onModelChange }) => {
  return (
    <header className="sticky top-0 z-20 w-full bg-slate-900/90 backdrop-blur border-b border-slate-800">
      <div className="max-w-5xl mx-auto px-4 py-3 flex flex-col md:flex-row items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-gradient-to-br from-pug-400 to-pug-700 rounded-lg flex items-center justify-center shadow-lg shadow-pug-900/30">
            <span className="text-xl font-bold text-white">P</span>
          </div>
          <div>
            <h1 className="text-lg font-bold text-slate-100 leading-tight">PugMaster AI</h1>
            <p className="text-xs text-pug-400 font-mono">expert-pug-agent</p>
          </div>
        </div>

        <div className="flex bg-slate-800 p-1 rounded-lg border border-slate-700">
          {MODELS.map((model: ModelConfig) => (
            <button
              key={model.modelName}
              onClick={() => onModelChange(model.modelName)}
              className={`
                px-3 py-1.5 rounded-md text-xs font-medium transition-all
                ${selectedModel === model.modelName 
                  ? 'bg-slate-700 text-pug-300 shadow-sm' 
                  : 'text-slate-400 hover:text-slate-200 hover:bg-slate-700/50'}
              `}
              title={model.description}
            >
              {model.displayName}
            </button>
          ))}
        </div>
      </div>
    </header>
  );
};

export default Header;
