"use client";

import { useState, useRef } from 'react';
import { Upload, Camera, X } from 'lucide-react';
import { Button } from '@/components/ui/button';

interface IrisUploaderProps {
  onImageUpload: (imageUrl: string) => void;
  isAnalyzing: boolean;
}

export default function IrisUploader({ onImageUpload, isAnalyzing }: IrisUploaderProps) {
  const [preview, setPreview] = useState<string | null>(null);
  const [dragActive, setDragActive] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFile = (file: File) => {
    if (file && file.type.startsWith('image/')) {
      const reader = new FileReader();
      reader.onloadend = () => {
        const result = reader.result as string;
        setPreview(result);
        onImageUpload(result);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleDrag = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === "dragenter" || e.type === "dragover") {
      setDragActive(true);
    } else if (e.type === "dragleave") {
      setDragActive(false);
    }
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);
    
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      handleFile(e.dataTransfer.files[0]);
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    e.preventDefault();
    if (e.target.files && e.target.files[0]) {
      handleFile(e.target.files[0]);
    }
  };

  const clearImage = () => {
    setPreview(null);
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  };

  return (
    <div className="w-full">
      <input
        ref={fileInputRef}
        type="file"
        accept="image/*"
        onChange={handleChange}
        className="hidden"
        disabled={isAnalyzing}
      />
      
      {!preview ? (
        <div
          onDragEnter={handleDrag}
          onDragLeave={handleDrag}
          onDragOver={handleDrag}
          onDrop={handleDrop}
          onClick={() => fileInputRef.current?.click()}
          className={`
            relative border-2 border-dashed rounded-2xl p-8 sm:p-12
            transition-all duration-300 cursor-pointer
            ${dragActive 
              ? 'border-[#98D8C8] bg-[#98D8C8]/10 scale-105' 
              : 'border-[#F4C430]/30 hover:border-[#98D8C8] hover:bg-[#98D8C8]/5'
            }
          `}
        >
          <div className="flex flex-col items-center justify-center gap-4 text-center">
            <div className="p-4 rounded-full bg-gradient-to-br from-[#98D8C8] to-[#F4C430]">
              <Upload className="w-8 h-8 text-white" />
            </div>
            
            <div>
              <h3 className="text-lg sm:text-xl font-semibold text-gray-800 mb-2">
                Carregar Imagem da Íris
              </h3>
              <p className="text-sm text-gray-600 mb-4">
                Arraste e solte ou clique para selecionar
              </p>
              <p className="text-xs text-gray-500">
                Formatos aceitos: JPG, PNG, WEBP
              </p>
            </div>

            <Button 
              type="button"
              className="bg-gradient-to-r from-[#98D8C8] to-[#F4C430] hover:opacity-90 text-white"
            >
              <Camera className="w-4 h-4 mr-2" />
              Selecionar Imagem
            </Button>
          </div>
        </div>
      ) : (
        <div className="relative rounded-2xl overflow-hidden border-2 border-[#98D8C8] shadow-lg">
          <img 
            src={preview} 
            alt="Íris Preview" 
            className="w-full h-64 sm:h-80 object-cover"
          />
          
          {!isAnalyzing && (
            <button
              onClick={clearImage}
              className="absolute top-4 right-4 p-2 rounded-full bg-red-500 hover:bg-red-600 text-white transition-colors shadow-lg"
            >
              <X className="w-5 h-5" />
            </button>
          )}
          
          {isAnalyzing && (
            <div className="absolute inset-0 bg-black/50 flex items-center justify-center">
              <div className="text-center text-white">
                <div className="animate-spin rounded-full h-12 w-12 border-4 border-white border-t-transparent mx-auto mb-4"></div>
                <p className="text-lg font-semibold">Analisando íris...</p>
                <p className="text-sm opacity-80">Processando padrões e características</p>
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
