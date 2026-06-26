import React, { useState } from 'react';
import { ChevronDown, ChevronUp, Plus, Trash2, Heart, ShieldAlert, Award, FileText, Activity } from 'lucide-react';

interface SaudeLimitacoesProps {
  answers: {
    lesoesAtuais: string;
    historicoLesoes: string;
    medicamentos: string;
    doencasCronicas: string;
    limitacoesFisicas: string;
  };
  onChange: (field: string, value: string) => void;
  onNext: () => void;
  onBack: () => void;
}

export default function SaudeLimitacoes({ answers, onChange, onNext, onBack }: SaudeLimitacoesProps) {
  // Accordion active open states
  const [openSections, setOpenSections] = useState<{ [key: string]: boolean }>({
    lesoesAtuais: true,
    historicoLesoes: false,
    medicamentos: false,
    doencasCronicas: false,
    limitacoesFisicas: false,
  });

  // Local state for interactive adders
  const [newLesion, setNewLesion] = useState('');
  const [newHistory, setNewHistory] = useState('');
  const [newMedicine, setNewMedicine] = useState('');
  const [newChronic, setNewChronic] = useState('');
  const [newLimitation, setNewLimitation] = useState('');

  const toggleSection = (section: string) => {
    setOpenSections((prev) => ({
      ...prev,
      [section]: !prev[section],
    }));
  };

  // Generic list adders
  const handleAddItem = (field: string, valueToAdd: string, clearInputValue: () => void) => {
    if (!valueToAdd.trim()) return;
    const currentList = answers[field as keyof typeof answers] 
      ? answers[field as keyof typeof answers].split(',').map((s: string) => s.trim()).filter(Boolean) 
      : [];
    if (!currentList.includes(valueToAdd.trim())) {
      const updatedList = [...currentList, valueToAdd.trim()].join(', ');
      onChange(field, updatedList);
    }
    clearInputValue();
  };

  const handleRemoveItem = (field: string, indexToRemove: number) => {
    const currentList = answers[field as keyof typeof answers]
      ? answers[field as keyof typeof answers].split(',').map((s: string) => s.trim()).filter(Boolean)
      : [];
    const updatedList = currentList.filter((_, idx) => idx !== indexToRemove).join(', ');
    onChange(field, updatedList);
  };

  const parseList = (field: string) => {
    const val = answers[field as keyof typeof answers];
    return val ? val.split(',').map((s: string) => s.trim()).filter(Boolean) : [];
  };

  return (
    <div className="w-full max-w-xl mx-auto flex flex-col space-y-6" id="saude-limitacoes-step">
      <div className="text-center md:text-left mb-2">
        <div className="flex items-center gap-2 justify-center md:justify-start mb-2">
          <Heart className="w-5 h-5 text-[#FF5D22]" />
          <span className="text-xs font-black font-mono tracking-widest text-[#FF5D22] uppercase">Ficha Médica & Prevenção</span>
        </div>
        <h2 className="font-sans font-black text-2xl md:text-3.5xl text-white tracking-tight">
          Saúde e Limitações
        </h2>
        <p className="text-neutral-400 text-xs md:text-sm mt-1.5 leading-relaxed">
          Nossos algoritmos adaptam seu ritmo com base em possíveis restrições articulares ou cardíacas. Adicione as informações abaixo.
        </p>
      </div>

      {/* Accordion Stack - All matching the premium tag-adding workflow of Lesões Atuais */}
      <div className="space-y-4.5" id="accordion-container">
        
        {/* 1. Lesões Atuais Section */}
        <div className={`bg-neutral-900/60 border ${openSections.lesoesAtuais ? 'border-[#FF5D22]/40 bg-neutral-900/80 shadow-[0_4px_20px_-10px_rgba(255,93,34,0.15)]' : 'border-neutral-800'} rounded-2xl overflow-hidden transition-all duration-300`} id="accordion-lesoes-atuais">
          <button
            type="button"
            onClick={() => toggleSection('lesoesAtuais')}
            className="w-full flex items-center justify-between p-4.5 text-left text-neutral-200 hover:text-white transition-colors cursor-pointer"
          >
            <div className="flex items-center gap-3">
              <div className={`p-2 rounded-xl ${openSections.lesoesAtuais ? 'bg-[#FF5D22]/15 text-[#FF5D22]' : 'bg-neutral-950/60 text-neutral-500'}`}>
                <ShieldAlert className="w-4.5 h-4.5" />
              </div>
              <div>
                <h3 className="font-bold text-sm md:text-base text-white">Lesões Atuais</h3>
                <p className="text-[11px] text-neutral-500 mt-0.5">Dores ou incômodos que você está sentindo hoje em dia.</p>
              </div>
            </div>
            {openSections.lesoesAtuais ? <ChevronUp className="w-4 h-4 text-neutral-400" /> : <ChevronDown className="w-4 h-4 text-neutral-400" />}
          </button>
          
          {openSections.lesoesAtuais && (
            <div className="p-4.5 pt-0 border-t border-neutral-800/40 space-y-3">
              <div className="flex gap-2 mt-2">
                <input
                  type="text"
                  value={newLesion}
                  onChange={(e) => setNewLesion(e.target.value)}
                  onKeyDown={(e) => { if (e.key === 'Enter') { e.preventDefault(); handleAddItem('lesoesAtuais', newLesion, () => setNewLesion('')); } }}
                  placeholder="ex: Tendinite patelar, canelite"
                  className="flex-1 bg-neutral-950/90 border border-neutral-800 focus:border-[#FF5D22] focus:ring-1 focus:ring-[#FF5D22] rounded-xl p-3 text-white text-xs md:text-sm focus:outline-none transition-all placeholder:text-neutral-700"
                  id="input-new-lesion"
                />
                <button
                  type="button"
                  onClick={() => handleAddItem('lesoesAtuais', newLesion, () => setNewLesion(''))}
                  className="bg-neutral-800 hover:bg-[#FF5D22] hover:text-white text-neutral-300 p-3 rounded-xl flex items-center justify-center transition-all shrink-0 cursor-pointer"
                  id="btn-add-lesion"
                >
                  <Plus className="w-5 h-5" />
                </button>
              </div>

              {parseList('lesoesAtuais').length > 0 ? (
                <div className="flex flex-wrap gap-2 pt-1" id="tag-lesions-list">
                  {parseList('lesoesAtuais').map((lesion, idx) => (
                    <span
                      key={idx}
                      className="bg-[#FF5D22]/10 border border-[#FF5D22]/20 text-[#FF5D22] text-xs font-semibold px-3 py-1 rounded-full flex items-center gap-1.5 animate-fadeIn"
                    >
                      {lesion}
                      <button
                        type="button"
                        onClick={() => handleRemoveItem('lesoesAtuais', idx)}
                        className="hover:text-red-400 transition-colors cursor-pointer"
                      >
                        <Trash2 className="w-3.5 h-3.5 stroke-[2.5]" />
                      </button>
                    </span>
                  ))}
                </div>
              ) : (
                <p className="text-[11px] text-neutral-600 italic">Nenhuma lesão listada. Digite e pressione "+" para adicionar.</p>
              )}
            </div>
          )}
        </div>

        {/* 2. Histórico de Lesões Section */}
        <div className={`bg-neutral-900/60 border ${openSections.historicoLesoes ? 'border-[#FF5D22]/40 bg-neutral-900/80 shadow-[0_4px_20px_-10px_rgba(255,93,34,0.15)]' : 'border-neutral-800'} rounded-2xl overflow-hidden transition-all duration-300`} id="accordion-historico-lesoes">
          <button
            type="button"
            onClick={() => toggleSection('historicoLesoes')}
            className="w-full flex items-center justify-between p-4.5 text-left text-neutral-200 hover:text-white transition-colors cursor-pointer"
          >
            <div className="flex items-center gap-3">
              <div className={`p-2 rounded-xl ${openSections.historicoLesoes ? 'bg-[#FF5D22]/15 text-[#FF5D22]' : 'bg-neutral-950/60 text-neutral-500'}`}>
                <FileText className="w-4.5 h-4.5" />
              </div>
              <div>
                <h3 className="font-bold text-sm md:text-base text-white">Histórico de Lesões</h3>
                <p className="text-[11px] text-neutral-500 mt-0.5">Lesões antigas recuperadas (ex: cirurgias, fraturas).</p>
              </div>
            </div>
            {openSections.historicoLesoes ? <ChevronUp className="w-4 h-4 text-neutral-400" /> : <ChevronDown className="w-4 h-4 text-neutral-400" />}
          </button>
          
          {openSections.historicoLesoes && (
            <div className="p-4.5 pt-0 border-t border-neutral-800/40 space-y-3">
              <div className="flex gap-2 mt-2">
                <input
                  type="text"
                  value={newHistory}
                  onChange={(e) => setNewHistory(e.target.value)}
                  onKeyDown={(e) => { if (e.key === 'Enter') { e.preventDefault(); handleAddItem('historicoLesoes', newHistory, () => setNewHistory('')); } }}
                  placeholder="ex: Entorse de tornozelo em 2024, estiramento"
                  className="flex-1 bg-neutral-950/90 border border-neutral-800 focus:border-[#FF5D22] focus:ring-1 focus:ring-[#FF5D22] rounded-xl p-3 text-white text-xs md:text-sm focus:outline-none transition-all placeholder:text-neutral-700"
                  id="input-new-history"
                />
                <button
                  type="button"
                  onClick={() => handleAddItem('historicoLesoes', newHistory, () => setNewHistory(''))}
                  className="bg-neutral-800 hover:bg-[#FF5D22] hover:text-white text-neutral-300 p-3 rounded-xl flex items-center justify-center transition-all shrink-0 cursor-pointer"
                  id="btn-add-history"
                >
                  <Plus className="w-5 h-5" />
                </button>
              </div>

              {parseList('historicoLesoes').length > 0 ? (
                <div className="flex flex-wrap gap-2 pt-1" id="tag-history-list">
                  {parseList('historicoLesoes').map((history, idx) => (
                    <span
                      key={idx}
                      className="bg-[#FF5D22]/10 border border-[#FF5D22]/20 text-[#FF5D22] text-xs font-semibold px-3 py-1 rounded-full flex items-center gap-1.5 animate-fadeIn"
                    >
                      {history}
                      <button
                        type="button"
                        onClick={() => handleRemoveItem('historicoLesoes', idx)}
                        className="hover:text-red-400 transition-colors cursor-pointer"
                      >
                        <Trash2 className="w-3.5 h-3.5 stroke-[2.5]" />
                      </button>
                    </span>
                  ))}
                </div>
              ) : (
                <p className="text-[11px] text-neutral-600 italic">Nenhum histórico de lesão listado. Adicione acima se possuir.</p>
              )}
            </div>
          )}
        </div>

        {/* 3. Medicamentos Section */}
        <div className={`bg-neutral-900/60 border ${openSections.medicamentos ? 'border-[#FF5D22]/40 bg-neutral-900/80 shadow-[0_4px_20px_-10px_rgba(255,93,34,0.15)]' : 'border-neutral-800'} rounded-2xl overflow-hidden transition-all duration-300`} id="accordion-medicamentos">
          <button
            type="button"
            onClick={() => toggleSection('medicamentos')}
            className="w-full flex items-center justify-between p-4.5 text-left text-neutral-200 hover:text-white transition-colors cursor-pointer"
          >
            <div className="flex items-center gap-3">
              <div className={`p-2 rounded-xl ${openSections.medicamentos ? 'bg-[#FF5D22]/15 text-[#FF5D22]' : 'bg-neutral-950/60 text-neutral-500'}`}>
                <Activity className="w-4.5 h-4.5" />
              </div>
              <div>
                <h3 className="font-bold text-sm md:text-base text-white">Medicamentos</h3>
                <p className="text-[11px] text-neutral-500 mt-0.5">Uso de remédios recorrentes (ex: beta-bloqueadores, bombinha).</p>
              </div>
            </div>
            {openSections.medicamentos ? <ChevronUp className="w-4 h-4 text-neutral-400" /> : <ChevronDown className="w-4 h-4 text-neutral-400" />}
          </button>
          
          {openSections.medicamentos && (
            <div className="p-4.5 pt-0 border-t border-neutral-800/40 space-y-3">
              <div className="flex gap-2 mt-2">
                <input
                  type="text"
                  value={newMedicine}
                  onChange={(e) => setNewMedicine(e.target.value)}
                  onKeyDown={(e) => { if (e.key === 'Enter') { e.preventDefault(); handleAddItem('medicamentos', newMedicine, () => setNewMedicine('')); } }}
                  placeholder="ex: Bombinha para asma, remédio de pressão"
                  className="flex-1 bg-neutral-950/90 border border-neutral-800 focus:border-[#FF5D22] focus:ring-1 focus:ring-[#FF5D22] rounded-xl p-3 text-white text-xs md:text-sm focus:outline-none transition-all placeholder:text-neutral-700"
                  id="input-new-medicine"
                />
                <button
                  type="button"
                  onClick={() => handleAddItem('medicamentos', newMedicine, () => setNewMedicine(''))}
                  className="bg-neutral-800 hover:bg-[#FF5D22] hover:text-white text-neutral-300 p-3 rounded-xl flex items-center justify-center transition-all shrink-0 cursor-pointer"
                  id="btn-add-medicine"
                >
                  <Plus className="w-5 h-5" />
                </button>
              </div>

              {parseList('medicamentos').length > 0 ? (
                <div className="flex flex-wrap gap-2 pt-1" id="tag-medicine-list">
                  {parseList('medicamentos').map((medicine, idx) => (
                    <span
                      key={idx}
                      className="bg-[#FF5D22]/10 border border-[#FF5D22]/20 text-[#FF5D22] text-xs font-semibold px-3 py-1 rounded-full flex items-center gap-1.5 animate-fadeIn"
                    >
                      {medicine}
                      <button
                        type="button"
                        onClick={() => handleRemoveItem('medicamentos', idx)}
                        className="hover:text-red-400 transition-colors cursor-pointer"
                      >
                        <Trash2 className="w-3.5 h-3.5 stroke-[2.5]" />
                      </button>
                    </span>
                  ))}
                </div>
              ) : (
                <p className="text-[11px] text-neutral-600 italic">Nenhum medicamento informado. Deixe em branco se não houver.</p>
              )}
            </div>
          )}
        </div>

        {/* 4. Doenças Crônicas Section */}
        <div className={`bg-neutral-900/60 border ${openSections.doencasCronicas ? 'border-[#FF5D22]/40 bg-neutral-900/80 shadow-[0_4px_20px_-10px_rgba(255,93,34,0.15)]' : 'border-neutral-800'} rounded-2xl overflow-hidden transition-all duration-300`} id="accordion-doencas-cronicas">
          <button
            type="button"
            onClick={() => toggleSection('doencasCronicas')}
            className="w-full flex items-center justify-between p-4.5 text-left text-neutral-200 hover:text-white transition-colors cursor-pointer"
          >
            <div className="flex items-center gap-3">
              <div className={`p-2 rounded-xl ${openSections.doencasCronicas ? 'bg-[#FF5D22]/15 text-[#FF5D22]' : 'bg-neutral-950/60 text-neutral-500'}`}>
                <Award className="w-4.5 h-4.5" />
              </div>
              <div>
                <h3 className="font-bold text-sm md:text-base text-white">Doenças Crônicas</h3>
                <p className="text-[11px] text-neutral-500 mt-0.5">Diagnósticos existentes (ex: asma, diabetes, hipertensão).</p>
              </div>
            </div>
            {openSections.doencasCronicas ? <ChevronUp className="w-4 h-4 text-neutral-400" /> : <ChevronDown className="w-4 h-4 text-neutral-400" />}
          </button>
          
          {openSections.doencasCronicas && (
            <div className="p-4.5 pt-0 border-t border-neutral-800/40 space-y-3">
              <div className="flex gap-2 mt-2">
                <input
                  type="text"
                  value={newChronic}
                  onChange={(e) => setNewChronic(e.target.value)}
                  onKeyDown={(e) => { if (e.key === 'Enter') { e.preventDefault(); handleAddItem('doencasCronicas', newChronic, () => setNewChronic('')); } }}
                  placeholder="ex: Bronquite crônica, diabetes tipo 2"
                  className="flex-1 bg-neutral-950/90 border border-neutral-800 focus:border-[#FF5D22] focus:ring-1 focus:ring-[#FF5D22] rounded-xl p-3 text-white text-xs md:text-sm focus:outline-none transition-all placeholder:text-neutral-700"
                  id="input-new-chronic"
                />
                <button
                  type="button"
                  onClick={() => handleAddItem('doencasCronicas', newChronic, () => setNewChronic(''))}
                  className="bg-neutral-800 hover:bg-[#FF5D22] hover:text-white text-neutral-300 p-3 rounded-xl flex items-center justify-center transition-all shrink-0 cursor-pointer"
                  id="btn-add-chronic"
                >
                  <Plus className="w-5 h-5" />
                </button>
              </div>

              {parseList('doencasCronicas').length > 0 ? (
                <div className="flex flex-wrap gap-2 pt-1" id="tag-chronic-list">
                  {parseList('doencasCronicas').map((chronic, idx) => (
                    <span
                      key={idx}
                      className="bg-[#FF5D22]/10 border border-[#FF5D22]/20 text-[#FF5D22] text-xs font-semibold px-3 py-1 rounded-full flex items-center gap-1.5 animate-fadeIn"
                    >
                      {chronic}
                      <button
                        type="button"
                        onClick={() => handleRemoveItem('doencasCronicas', idx)}
                        className="hover:text-red-400 transition-colors cursor-pointer"
                      >
                        <Trash2 className="w-3.5 h-3.5 stroke-[2.5]" />
                      </button>
                    </span>
                  ))}
                </div>
              ) : (
                <p className="text-[11px] text-neutral-600 italic">Nenhuma condição declarada. Avance em branco para nenhuma.</p>
              )}
            </div>
          )}
        </div>

        {/* 5. Limitações Físicas Section */}
        <div className={`bg-neutral-900/60 border ${openSections.limitacoesFisicas ? 'border-[#FF5D22]/40 bg-neutral-900/80 shadow-[0_4px_20px_-10px_rgba(255,93,34,0.15)]' : 'border-neutral-800'} rounded-2xl overflow-hidden transition-all duration-300`} id="accordion-limitacoes-fisicas">
          <button
            type="button"
            onClick={() => toggleSection('limitacoesFisicas')}
            className="w-full flex items-center justify-between p-4.5 text-left text-neutral-200 hover:text-white transition-colors cursor-pointer"
          >
            <div className="flex items-center gap-3">
              <div className={`p-2 rounded-xl ${openSections.limitacoesFisicas ? 'bg-[#FF5D22]/15 text-[#FF5D22]' : 'bg-neutral-950/60 text-neutral-500'}`}>
                <FileText className="w-4.5 h-4.5" />
              </div>
              <div>
                <h3 className="font-bold text-sm md:text-base text-white">Limitações Físicas</h3>
                <p className="text-[11px] text-neutral-500 mt-0.5">Encurtamentos, problemas posturais ou biomecânicos.</p>
              </div>
            </div>
            {openSections.limitacoesFisicas ? <ChevronUp className="w-4 h-4 text-neutral-400" /> : <ChevronDown className="w-4 h-4 text-neutral-400" />}
          </button>
          
          {openSections.limitacoesFisicas && (
            <div className="p-4.5 pt-0 border-t border-neutral-800/40 space-y-3">
              <div className="flex gap-2 mt-2">
                <input
                  type="text"
                  value={newLimitation}
                  onChange={(e) => setNewLimitation(e.target.value)}
                  onKeyDown={(e) => { if (e.key === 'Enter') { e.preventDefault(); handleAddItem('limitacoesFisicas', newLimitation, () => setNewLimitation('')); } }}
                  placeholder="ex: Escoliose severa, encurtamento na coxa"
                  className="flex-1 bg-neutral-950/90 border border-neutral-800 focus:border-[#FF5D22] focus:ring-1 focus:ring-[#FF5D22] rounded-xl p-3 text-white text-xs md:text-sm focus:outline-none transition-all placeholder:text-neutral-700"
                  id="input-new-limitation"
                />
                <button
                  type="button"
                  onClick={() => handleAddItem('limitacoesFisicas', newLimitation, () => setNewLimitation(''))}
                  className="bg-neutral-800 hover:bg-[#FF5D22] hover:text-white text-neutral-300 p-3 rounded-xl flex items-center justify-center transition-all shrink-0 cursor-pointer"
                  id="btn-add-limitation"
                >
                  <Plus className="w-5 h-5" />
                </button>
              </div>

              {parseList('limitacoesFisicas').length > 0 ? (
                <div className="flex flex-wrap gap-2 pt-1" id="tag-limitation-list">
                  {parseList('limitacoesFisicas').map((limitation, idx) => (
                    <span
                      key={idx}
                      className="bg-[#FF5D22]/10 border border-[#FF5D22]/20 text-[#FF5D22] text-xs font-semibold px-3 py-1 rounded-full flex items-center gap-1.5 animate-fadeIn"
                    >
                      {limitation}
                      <button
                        type="button"
                        onClick={() => handleRemoveItem('limitacoesFisicas', idx)}
                        className="hover:text-red-400 transition-colors cursor-pointer"
                      >
                        <Trash2 className="w-3.5 h-3.5 stroke-[2.5]" />
                      </button>
                    </span>
                  ))}
                </div>
              ) : (
                <p className="text-[11px] text-neutral-600 italic">Nenhuma limitação biomecânica adicionada.</p>
              )}
            </div>
          )}
        </div>

      </div>

      {/* Navigation Controls matching design footer */}
      <div className="flex items-center pt-4" id="saude-footer-navigation">
        <button
          type="button"
          onClick={onNext}
          className="w-full bg-[#FF5D22] hover:bg-[#FF4A09] text-white p-3.5 rounded-xl font-bold text-sm transition-all transform active:scale-98 cursor-pointer text-center shadow-lg shadow-[#FF5D22]/15 flex items-center justify-center gap-1"
          id="btn-saude-next"
        >
          Criar meu Treino
        </button>
      </div>
    </div>
  );
}
