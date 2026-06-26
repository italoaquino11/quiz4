import React, { useState, useEffect } from 'react';
import { UserAnswers, calculateAthleteMetrics } from '../types.ts';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Calendar, 
  TrendingUp, 
  Heart, 
  Activity, 
  Dumbbell, 
  ArrowRight,
  ShieldCheck,
  Award,
  RefreshCw,
  Lock,
  MessageSquare,
  Users,
  Compass,
  Smile,
  ChevronDown,
  ChevronUp,
  MapPin,
  Clock,
  ChevronRight,
  Phone,
  Mail,
  User,
  Scale,
  Play,
  RotateCcw
} from 'lucide-react';
import KorahLogo from './KorahLogo.tsx';

interface SuccessDashboardProps {
  answers: UserAnswers;
  onReset: () => void;
}

// Helper to determine the calculated training days and their actual calendar dates based on answers.startDate
function getTrainingDaysWithDates(startDateStr: string, trainingDays: string[]) {
  const weekdayMapping: { [key: string]: number } = {
    'DOM': 0, 'SEG': 1, 'TER': 2, 'QUA': 3, 'QUI': 4, 'SEX': 5, 'SAB': 6
  };
  const weekdayNames: { [key: string]: string } = {
    'DOM': 'Domingo', 'SEG': 'Segunda', 'TER': 'Terça', 'QUA': 'Quarta', 'QUI': 'Quinta', 'SEX': 'Sexta', 'SAB': 'Sábado'
  };
  
  const baseDays = trainingDays && trainingDays.length > 0 ? trainingDays : ['TER', 'QUI', 'SAB'];
  
  // Parse or default to current local date
  let baseDate = new Date();
  if (startDateStr) {
    baseDate = new Date(startDateStr + 'T12:00:00');
  }
  
  const results = [];
  
  // Check the next 10 days to match training day instances chronologically
  for (let i = 0; i < 7; i++) {
    const currentDate = new Date(baseDate.getTime());
    currentDate.setDate(baseDate.getDate() + i);
    const dayOfWeekIndex = currentDate.getDay(); // 0-6
    
    const matchedKey = Object.keys(weekdayMapping).find(key => weekdayMapping[key] === dayOfWeekIndex);
    if (matchedKey && baseDays.includes(matchedKey)) {
      results.push({
        key: matchedKey,
        name: weekdayNames[matchedKey],
        date: currentDate,
        formattedDate: currentDate.toLocaleDateString('pt-BR', { day: '2-digit', month: '2-digit' }),
        dayNum: currentDate.getDate().toString().padStart(2, '0'),
        weekdayAbbr: matchedKey
      });
    }
  }
  
  // Sort chronologically just in case
  return results.sort((a, b) => a.date.getTime() - b.date.getTime());
}

export default function SuccessDashboard({ answers, onReset }: SuccessDashboardProps) {
  const metrics = calculateAthleteMetrics(answers);
  
  // Navigation states: 'treino' (first screen), 'planos' (second screen)
  const [currentView, setCurrentView] = useState<'treino' | 'planos'>('treino');
  const [selectedPlan, setSelectedPlan] = useState<'mensal' | 'semestral' | 'anual'>('semestral');
  const [activeTestimonial, setActiveTestimonial] = useState(0);
  const [showCheckoutSuccess, setShowCheckoutSuccess] = useState(false);
  const [expandedWorkouts, setExpandedWorkouts] = useState<{ [key: number]: boolean }>({ 0: true });

  // Auto-rotating testimonials slider every 4.5 seconds as requested by the user
  useEffect(() => {
    const timer = setInterval(() => {
      setActiveTestimonial(prev => (prev + 1) % 3); // We have 3 testimonials
    }, 4500);
    return () => clearInterval(timer);
  }, []);

  // Scroll to top on view change
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [currentView]);

  const trainingDaysList = answers.trainingDays && answers.trainingDays.length > 0 ? answers.trainingDays : ['TER', 'QUI', 'SAB'];
  const calculatedWorkouts = getTrainingDaysWithDates(answers.startDate || '2026-06-15', trainingDaysList);
  
  // Get start date day and formatted date string
  const startDayResults = getTrainingDaysWithDates(answers.startDate || '2026-06-15', trainingDaysList);
  const firstTrainingDayName = startDayResults.length > 0 ? startDayResults[0].name : 'Segunda-feira';
  const firstTrainingDayDate = startDayResults.length > 0 ? startDayResults[0].formattedDate : '15/06';

  // Dynamic workout distances scaled based on target distance input
  const targetDistUpper = (answers.targetDistance || '').toUpperCase();
  let baseDist = 5;
  if (targetDistUpper.includes('3K')) baseDist = 3;
  else if (targetDistUpper.includes('5K')) baseDist = 5;
  else if (targetDistUpper.includes('10K')) baseDist = 10;
  else if (targetDistUpper.includes('21K')) baseDist = 21;
  else if (targetDistUpper.includes('42K')) baseDist = 42;

  // Generate dynamic, realistic workouts for each selected training day
  const generateWorkoutSequence = (workouts: typeof calculatedWorkouts) => {
    return workouts.map((workout, index) => {
      const isLast = index === workouts.length - 1;
      
      if (isLast) {
        // Long run workout matching image 2 (Terça de Longão Lento/Domingo de Longão)
        const distVal = (baseDist * 1.25).toFixed(1).replace('.0', '');
        return {
          title: `${workout.name} de Longão Lento`,
          typeBadge: 'Longo Lento',
          typeIcon: '↗',
          distance: `${distVal}k`,
          calories: `${Math.round(250 + baseDist * 35)} kcal`,
          description: 'O treino mais longo da semana para expandir sua resistência aeróbica e capilarização muscular.',
          footerPace: metrics.estimatedPace || '06:15/km',
          footerFocus: 'Base Aeróbica',
          steps: [
            { label: 'Aquecimento Progressivo', duration: '10 min @ 08:00 min/km', dotColor: 'bg-yellow-400' },
            { label: 'Rodagem de Resistência', duration: `35 min @ ${metrics.estimatedPace || '06:15 min/km'}`, dotColor: 'bg-orange-500' },
            { label: 'Recuperação Ativa', duration: '5 min @ 09:00 min/km', dotColor: 'bg-blue-500' }
          ]
        };
      }
      
      if (index === 0) {
        // Technical run matching image 1 (Quarta Técnica)
        const distVal = (baseDist * 0.6).toFixed(1).replace('.0', '');
        return {
          title: `${workout.name} Técnica`,
          typeBadge: 'Educativos',
          typeIcon: '▷',
          distance: `${distVal}k`,
          calories: `${Math.round(200 + baseDist * 20)} kcal`,
          description: 'Sessão focada em técnica de corrida, eficiência biomecânica e fortalecimento básico.',
          footerPace: metrics.aerobicZone || '07:00/km',
          footerFocus: 'Complementar',
          steps: [
            { label: 'Trote Educativo', duration: '10 min @ 07:00 min/km', dotColor: 'bg-yellow-400' },
            { label: 'Técnica e Core', duration: '20 min @ N/A min/km', dotColor: 'bg-orange-500' },
            { label: 'Descompressão', duration: '5 min @ 09:00 min/km', dotColor: 'bg-blue-500' }
          ]
        };
      }

      // Middle workouts match image 2 format (Segunda de Ativação)
      const distVal = (baseDist * 0.9).toFixed(1).replace('.0', '');
      return {
        title: `${workout.name} de Ativação`,
        typeBadge: 'Walk Run',
        typeIcon: '▷',
        distance: `${distVal}k`,
        calories: `${Math.round(220 + baseDist * 25)} kcal`,
        description: 'Treino de adaptação com alternância de ritmos para construir resistência sem sobrecarga de estresse.',
        footerPace: metrics.aerobicZone || '06:30/km',
        footerFocus: 'Base Aeróbica',
        steps: [
          { label: 'Aquecimento Dinâmico', duration: '10 min @ 08:30 min/km', dotColor: 'bg-yellow-400' },
          { label: 'Intervalos de Adaptação (Walk-Run)', duration: `24 min @ ${metrics.aerobicZone || '06:30 min/km'}`, dotColor: 'bg-orange-500' },
          { label: 'Volta à Calma', duration: '6 min @ 09:00 min/km', dotColor: 'bg-blue-500' }
        ]
      };
    });
  };

  const workoutsList = generateWorkoutSequence(calculatedWorkouts);

  const testimonials = [
    {
      name: 'Duda',
      text: '“Excelente plataforma para melhorar nossos treinos e rendimento. Essencial para evolução e para evitar lesão é ter algo personalizado. E o melhor é valor.”',
      stars: 5,
      avatar: 'https://i.ibb.co/VchYbHx5/Whats-App-Image-2026-04-14-at-12-56-28.jpg'
    },
    {
      name: 'Lucas Ferreira',
      text: '“Gostei demais do feedback de planilhas. Consegui completar meus primeiros 10km na assessoria sem sentir cansaço excessivo, os ritmos de Zona 2 me salvaram!”',
      stars: 5,
      avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?q=80&w=150&auto=format&fit=crop'
    },
    {
      name: 'Juliana P.',
      text: '“A assessoria Korah é sensacional. O suporte no WhatsApp responde na hora e o cálculo de ritmos de pace é muito assertivo. Vale cada centavo investido.”',
      stars: 5,
      avatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?q=80&w=150&auto=format&fit=crop'
    }
  ];

  const handleToggleWorkout = (idx: number) => {
    setExpandedWorkouts(prev => ({
      ...prev,
      [idx]: !prev[idx]
    }));
  };

  const handleCheckoutSubmit = () => {
    setShowCheckoutSuccess(true);
  };

  return (
    <div className="w-full max-w-xl md:max-w-3xl mx-auto flex flex-col space-y-8 text-white pb-20 px-4 md:px-0 select-none" id="success-dashboard-layout">
      
      <AnimatePresence mode="wait">

        {/* ==================== VIEW 1: SEU 1º TREINO ESTÁ PRONTO! ==================== */}
        {currentView === 'treino' && (
          <motion.div
            key="view-treino-preview"
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -15 }}
            transition={{ duration: 0.25 }}
            className="w-full flex flex-col space-y-6"
            id="view-treino-content"
          >
            {/* Golden Star Trophy Vector */}
            <div className="flex flex-col items-center justify-center pt-2 relative" id="trophy-section">
              <div className="relative w-40 h-40 bg-neutral-900/10 rounded-full flex items-center justify-center">
                <svg className="w-28 h-28 drop-shadow-[0_8px_20px_rgba(249,158,41,0.25)]" viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
                  {/* Stand of the Trophy */}
                  <rect x="36" y="74" width="28" height="6" rx="3" fill="#6A6C75"/>
                  <path d="M42 74V66H58V74H42Z" fill="#F99E29" stroke="#E28B14" strokeWidth="2.5"/>
                  <path d="M28 66H72V58H28V66Z" fill="#F99E29" stroke="#E28B14" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"/>
                  {/* Base pillars */}
                  <path d="M46 58V42H54V58H46Z" fill="#FFAE3C" stroke="#F99E29" strokeWidth="2"/>
                  {/* Trophy cup body */}
                  <path d="M22 20V38C22 50 31 58 43 58H57C69 58 78 50 78 38V20H22Z" fill="#FFC059" stroke="#F99E29" strokeWidth="3" strokeLinejoin="round"/>
                  {/* Trophy beautiful rounded side ears */}
                  <path d="M22 26H14C11 26 10 30 10 32C10 40 18 41 22 41M78 26H86C89 26 90 30 90 32C90 40 82 41 78 41" stroke="#F99E29" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round"/>
                  {/* Golden bright highlights */}
                  <path d="M30 24H70V29H30V24Z" fill="#FFE2B3" opacity="0.3"/>
                  {/* Big white star icon matching Korah trophy */}
                  <polygon points="50,28 53,35 60,35 55,39 57,46 50,42 43,46 45,39 40,35 47,35" fill="#FFFFFF" className="filter drop-shadow-[0_1px_3px_rgba(0,0,0,0.15)]"/>
                </svg>
              </div>
            </div>

            {/* Header titles */}
            <div className="text-center space-y-1.5" id="plano-gerado-titles">
              <h2 className="font-sans font-black text-2xl md:text-3.5xl text-white tracking-tight leading-tight uppercase">
                Plano Gerado com Sucesso!
              </h2>
            </div>

            {/* Customized review text card */}
            <div 
              className="w-full bg-neutral-900/60 border border-neutral-800 rounded-[28px] p-6 text-center max-w-2xl mx-auto"
              id="success-info-card"
            >
              <p className="text-neutral-300 text-xs md:text-sm leading-relaxed font-semibold">
                {answers.firstName || 'Atleta'}, seu plano para os <span className="text-white font-black">{answers.targetDistance || '5km'}</span> está pronto e começamos nesta <span className="text-[#FF5D22] font-black">{firstTrainingDayName} ({firstTrainingDayDate})</span>! Teremos treinos adaptados de caminhada e corrida para sua evolução, com o longão marcado para toda <span className="text-white font-black">{answers.longRunDay || 'Terça'}-feira</span>. Vamos focar na sua transição para a corrida contínua e conquistar essa meta juntos!
              </p>
            </div>

            {/* Orange Button: Ver planos */}
            <div className="w-full flex justify-center py-2" id="ver-planos-btn-row">
              <button
                type="button"
                onClick={() => {
                  setCurrentView('planos');
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
                className="bg-[#FF2E00] hover:bg-[#FF4A09] text-white py-3.5 px-12 rounded-xl font-bold text-sm tracking-wider uppercase transition-all shadow-lg shadow-[#FF5D22]/15 active:scale-98 cursor-pointer"
                id="btn-goto-plans"
              >
                Ver planos
              </button>
            </div>

            {/* PREVIEW DO TREINO SEGMENT (MATCHED TO SITE BRANDING) */}
            <div className="w-full space-y-5 pt-8" id="preview-treino-wrapper">
              
              <h3 className="font-sans font-black text-lg md:text-xl text-white text-left tracking-tight border-b border-neutral-850 pb-2">
                Preview do treino
              </h3>

              {/* Semana 0 summary details */}
              <div className="w-full bg-[#1C1816] border border-neutral-850 rounded-2xl p-4 flex items-center gap-4 text-left" id="semana-summary-card">
                <div className="w-11 h-11 rounded-xl bg-[#FF4A09]/10 border border-[#FF4A09]/15 flex items-center justify-center text-[#FF4A09] shrink-0">
                  <Calendar className="w-5.2 h-5.2 stroke-[2.2]" />
                </div>
                <div className="flex-1">
                  <h4 className="font-black text-white text-sm md:text-base leading-tight">Semana 1</h4>
                  <p className="text-neutral-400 font-medium text-xs md:text-sm mt-0.5">{workoutsList.length} treinos planejados</p>
                </div>
              </div>

              {/* Foco da Semana details box */}
              <div className="w-full bg-[#18181A] border border-neutral-850 rounded-2xl p-4 flex items-start gap-3.5 text-left" id="foco-semana-card">
                <div className="w-9 h-9 rounded-xl bg-orange-600/10 flex items-center justify-center text-[#FF5D22] shrink-0 mt-0.5">
                  <Activity className="w-4.5 h-4.5 stroke-[2.5]" />
                </div>
                <div>
                  <h5 className="font-extrabold text-[#FFA27D] uppercase tracking-widest text-[10px] font-mono leading-none mb-1">Foco da Semana</h5>
                  <p className="text-white text-xs md:text-sm font-bold">
                    Adaptação e Transição para Corrida Contínua (Foco {answers.targetDistance || '5km'})
                  </p>
                </div>
              </div>

              {/* LIST OF PERSONALIZED WORKOUT CARDS MATCHING SÃO INDIVIDUAL */}
              <div className="space-y-4" id="preview-workouts-list">
                {workoutsList.map((workout, idx) => {
                  const dayObj = calculatedWorkouts[idx] || { dayNum: '01', weekdayAbbr: 'SAB' };
                  const isExpanded = !!expandedWorkouts[idx];
                  
                  return (
                    <div 
                      key={idx}
                      className="w-full bg-[#131215] border border-neutral-850 rounded-[28px] overflow-hidden flex flex-col md:flex-row transition-all hover:border-neutral-700 shadow-md"
                    >
                      {/* Left Sidebar Day column */}
                      <div className="w-full md:w-20 md:border-r border-neutral-850 flex md:flex-col justify-between md:justify-center items-center p-4 md:py-6 md:px-2 bg-neutral-900/40 shrink-0">
                        <div className="flex items-center md:flex-col gap-2 md:gap-0.5">
                          <span className="text-2xl md:text-3.5xl font-black font-sans text-white tracking-tighter leading-none">
                            {dayObj.dayNum}
                          </span>
                          <span className="text-[11px] md:text-xs font-mono font-black tracking-widest text-neutral-400 uppercase">
                            {dayObj.weekdayAbbr}
                          </span>
                        </div>
                        <span className="text-[10px] md:text-[11px] font-mono font-bold text-neutral-500 bg-neutral-950 px-2.5 py-1 rounded-full md:mt-4 md:px-1.5 md:py-0.5">
                          NÍVEL {idx+1}
                        </span>
                      </div>

                      {/* Right content details column */}
                      <div className="flex-1 p-5 text-left space-y-4">
                        <div className="flex items-start justify-between gap-4">
                          <div className="space-y-1.5">
                            <h4 className="font-sans font-black text-slate-100 text-base md:text-lg leading-snug">
                              {workout.title}
                            </h4>
                            {/* Badges line */}
                            <div className="flex items-center gap-2.5 flex-wrap">
                              <span className="bg-[#FF2E00]/10 text-[#FF2E00] border border-[#FF2E00]/25 text-[10px] font-black px-2.5 py-0.5 rounded-full uppercase tracking-wider">
                                {workout.distance}
                              </span>
                              <span className="text-neutral-400 font-bold text-[11px] flex items-center gap-1">
                                <span>🔥</span> {workout.calories}
                              </span>
                            </div>
                          </div>
                          
                          {/* Top right tagline */}
                          <span className="text-neutral-300 font-bold text-xs flex items-center gap-1.5 shrink-0 bg-neutral-800/50 px-3 py-1.5 rounded-xl border border-neutral-800">
                            <span>{workout.typeIcon}</span> {workout.typeBadge}
                          </span>
                        </div>

                        {/* Description */}
                        <p className="text-neutral-400 text-xs md:text-sm leading-relaxed font-semibold">
                          {workout.description}
                        </p>

                        {/* Estrutura do Treino Accordion Box */}
                        <div className="mt-4 pt-1">
                          <button
                            type="button"
                            onClick={() => handleToggleWorkout(idx)}
                            className="w-full bg-[#18181B] hover:bg-[#202024] p-3.5 rounded-xl border border-neutral-850 flex items-center justify-between text-[#FF5D22] font-mono text-[11px] font-black tracking-widest uppercase transition-colors cursor-pointer"
                          >
                            <span className="flex items-center gap-2">
                              <span>⚙️</span> ESTRUTURA DO TREINO
                            </span>
                            {isExpanded ? <ChevronUp className="w-4 h-4 stroke-[3.5]" /> : <ChevronDown className="w-4 h-4 stroke-[3.5]" />}
                          </button>

                          <AnimatePresence>
                            {isExpanded && (
                              <motion.div
                                initial={{ opacity: 0, height: 0 }}
                                animate={{ opacity: 1, height: 'auto' }}
                                exit={{ opacity: 0, height: 0 }}
                                className="overflow-hidden bg-[#18181C]/40 border-x border-b border-neutral-850 px-4 py-3 rounded-b-xl space-y-2.5 text-left font-sans text-xs"
                              >
                                {workout.steps.map((step, stIdx) => (
                                  <div key={stIdx} className="flex justify-between items-center py-2 border-b border-neutral-900 last:border-0 text-slate-200">
                                    <span className="font-semibold flex items-center gap-2">
                                      <span className={`w-2.5 h-2.5 rounded-full ${step.dotColor}`} />
                                      {step.label}
                                    </span>
                                    <span className="font-mono text-neutral-400 font-bold">{step.duration}</span>
                                  </div>
                                ))}
                              </motion.div>
                            )}
                          </AnimatePresence>
                        </div>

                        {/* Footer details row */}
                        <div className="flex items-center justify-between pt-2.5 border-t border-neutral-900/60 text-xs">
                          <span className="text-[#00D47C] font-black tracking-tight flex items-center gap-1.5">
                            <Clock className="w-3.5 h-3.5" />
                            {workout.footerPace}
                          </span>
                          <span className="text-neutral-500 font-bold flex items-center gap-1">
                            <span>ℹ️</span> {workout.footerFocus}
                          </span>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>

              {/* Botão Teste 14 dias grátis matching styling request */}
              <div className="pt-8 text-center flex flex-col items-center space-y-4" id="free-trial-glow-wrapper">
                <button
                  type="button"
                  onClick={() => {
                    setCurrentView('planos');
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                  }}
                  className="w-full bg-[#FF2E00] hover:bg-[#FF4A09] text-white py-4.5 px-8 rounded-full font-black text-sm tracking-widest uppercase transition-all shadow-lg shadow-[#FF5D22]/20 cursor-pointer hover:scale-[1.01] active:scale-98 relative overflow-hidden group"
                  id="btn-trial-14-days"
                >
                  <span className="absolute inset-0 w-full h-full bg-gradient-to-r from-white/0 via-white/10 to-white/0 transform translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-1000 ease-out" />
                  Teste 14 dias grátis
                </button>
                <p className="text-neutral-400 font-bold text-[11px] font-mono tracking-wider uppercase flex items-center gap-1">
                  <span>★</span> EXPERIMENTE SEM COMPROMISSO. COMPRA SEGURA KORAH.IA
                </p>
              </div>

            </div>

          </motion.div>
        )}


        {/* ==================== VIEW 2: ACCESSE SEUS PLANOS COMPLETOS ==================== */}
        {currentView === 'planos' && (
          <motion.div
            key="view-planos"
            initial={{ opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 1.02 }}
            transition={{ duration: 0.25 }}
            className="w-full flex flex-col space-y-8"
            id="view-planos-selection-content"
          >
            {/* Back button link on top */}
            <div className="flex justify-start">
              <button
                type="button"
                onClick={() => {
                  setCurrentView('treino');
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
                className="text-neutral-400 hover:text-white font-mono text-xs font-black uppercase tracking-wider flex items-center gap-1.5 cursor-pointer"
              >
                ← Voltar ao preview do treino
              </button>
            </div>

            {/* Top delicate responsive image below the Korah logo / back button */}
            <div className="w-full flex justify-center py-1" id="plans-top-image-container">
              <img 
                src="https://i.ibb.co/Z1G3nkNC/Chat-GPT-Image-26-de-jun-de-2026-16-48-55.png" 
                alt="Treino Personalizado" 
                className="w-full max-w-[280px] sm:max-w-[340px] md:max-w-[400px] h-auto object-contain rounded-2xl border border-neutral-800/40 shadow-xl"
                referrerPolicy="no-referrer"
                loading="eager"
                fetchPriority="high"
              />
            </div>

            {/* Main title */}
            <div className="text-center space-y-3" id="plans-view-header">
              <h2 className="font-sans font-black text-3.5xl md:text-4xl text-white tracking-tight leading-snug uppercase">
                Acesse seu treino personalizado <span className="text-[#FF5D22]">grátis por 14 dias</span>
              </h2>
            </div>

            {/* Checkmark benefits row (5 list items styled vertically) with pristine layout */}
            <div className="w-full max-w-2xl mx-auto bg-neutral-950 rounded-3xl p-6 md:p-8 border border-neutral-900 space-y-4" id="plans-checkmark-benefits">
              <div className="flex items-center gap-4.5 text-left">
                <div className="w-6 h-6 rounded-full bg-[#FF5D22]/10 border border-[#FF5D22]/20 flex items-center justify-center shrink-0 text-[#FF5D22]">
                  <span className="text-xs font-black">✓</span>
                </div>
                <span className="text-[13px] md:text-[14px] font-extrabold text-neutral-200">Na Korah, usamos IA e ciência para criar cronograma de treino individualizado que se adapta ao seu nível, rotina e evolução.</span>
              </div>
              <div className="flex items-center gap-4.5 text-left">
                <div className="w-6 h-6 rounded-full bg-[#FF5D22]/10 border border-[#FF5D22]/20 flex items-center justify-center shrink-0 text-[#FF5D22]">
                  <span className="text-xs font-black">✓</span>
                </div>
                <span className="text-[13px] md:text-[14px] font-extrabold text-neutral-200">Alcance seus objetivos na corrida: do emagrecimento ao seu melhor tempo, evoluindo a cada treino.</span>
              </div>
              <div className="flex items-center gap-4.5 text-left">
                <div className="w-6 h-6 rounded-full bg-[#FF5D22]/10 border border-[#FF5D22]/20 flex items-center justify-center shrink-0 text-[#FF5D22]">
                  <span className="text-xs font-black">✓</span>
                </div>
                <span className="text-[13px] md:text-[14px] font-extrabold text-neutral-200">Suporte humanizado + IA no WhatsApp de plantão para dúvidas e paces</span>
              </div>
              <div className="flex items-center gap-4.5 text-left">
                <div className="w-6 h-6 rounded-full bg-[#FF5D22]/10 border border-[#FF5D22]/20 flex items-center justify-center shrink-0 text-[#FF5D22]">
                  <span className="text-xs font-black">✓</span>
                </div>
                <span className="text-[13px] md:text-[14px] font-extrabold text-neutral-200">Feedback de treinos e adaptações de volume automáticas a cada feedback</span>
              </div>
              <div className="flex items-center gap-4.5 text-left">
                <div className="w-6 h-6 rounded-full bg-[#FF5D22]/10 border border-[#FF5D22]/20 flex items-center justify-center shrink-0 text-[#FF5D22]">
                  <span className="text-xs font-black">✓</span>
                </div>
                <span className="text-[13px] md:text-[14px] font-extrabold text-neutral-200">Cancelamento descomplicado a qualquer momento, sem taxas ocultas</span>
              </div>
            </div>

            {/* Core Vertical Stack of Radio-Button Plan Cards matching screenshot */}
            <div className="flex flex-col gap-4.5 pt-4" id="plans-selection-grid">
              
              {/* PLAN 1: MENSAL */}
              <button
                type="button"
                onClick={() => setSelectedPlan('mensal')}
                className={`w-full text-left rounded-[24px] p-5 border transition-all duration-300 flex items-center justify-between cursor-pointer focus:outline-none relative ${
                  selectedPlan === 'mensal'
                    ? 'bg-[#FF5D22]/5 border-[#FF5D22] border-2 shadow-[0_4px_25px_rgba(255,93,34,0.12)]'
                    : 'bg-neutral-900/40 border-neutral-850 hover:border-neutral-800'
                }`}
                id="plan-mensal-card"
              >
                <div className="flex items-center gap-4">
                  {/* Custom Radio Button Circle */}
                  <div className="shrink-0">
                    {selectedPlan === 'mensal' ? (
                      <span className="w-5.5 h-5.5 rounded-full bg-[#FF5D22] flex items-center justify-center text-white">
                        <span className="w-2.5 h-2.5 rounded-full bg-white" />
                      </span>
                    ) : (
                      <span className="w-5.5 h-5.5 rounded-full border-2 border-neutral-700 block" />
                    )}
                  </div>
                  
                  <div className="space-y-0.5">
                    <h3 className="font-sans font-black text-base md:text-lg uppercase tracking-wider text-white leading-none">
                      MENSAL
                    </h3>
                  </div>
                </div>

                <div className="text-right">
                  <div className="text-base md:text-lg font-black font-sans text-white">
                    R$ 39,90<span className="text-xs font-mono text-neutral-400 font-bold">/mês</span>
                  </div>
                </div>
              </button>

              {/* PLAN 2: SEMESTRAL */}
              <button
                type="button"
                onClick={() => setSelectedPlan('semestral')}
                className={`w-full text-left rounded-[24px] overflow-hidden border transition-all duration-300 flex flex-col cursor-pointer focus:outline-none relative ${
                  selectedPlan === 'semestral'
                    ? 'bg-[#FF5D22]/5 border-[#FF5D22] border-2 shadow-[0_4px_25px_rgba(255,93,34,0.18)]'
                    : 'bg-neutral-900/40 border-neutral-850 hover:border-neutral-800'
                }`}
                id="plan-semestral-card"
              >
                {/* Banner Header on Top */}
                <div className={`w-full py-2 px-5 text-center font-sans font-black text-[10px] md:text-xs tracking-widest uppercase flex items-center justify-center gap-1.5 transition-colors duration-300 ${
                  selectedPlan === 'semestral'
                    ? 'bg-[#FF5D22] text-white'
                    : 'bg-neutral-800 text-neutral-400'
                }`}>
                  <span>RECOMENDADO: SALVE 43%</span>
                </div>

                {/* Card Body */}
                <div className="p-5 flex items-center justify-between w-full">
                  <div className="flex items-center gap-4">
                    {/* Custom Radio Button Circle */}
                    <div className="shrink-0">
                      {selectedPlan === 'semestral' ? (
                        <span className="w-5.5 h-5.5 rounded-full bg-[#FF5D22] flex items-center justify-center text-white">
                          <span className="w-2.5 h-2.5 rounded-full bg-white" />
                        </span>
                      ) : (
                        <span className="w-5.5 h-5.5 rounded-full border-2 border-neutral-700 block" />
                      )}
                    </div>

                    <div className="space-y-1">
                      <h3 className="font-sans font-black text-base md:text-lg uppercase tracking-wider text-white leading-none">
                        SEMESTRAL
                      </h3>
                      <p className="text-xs font-semibold text-neutral-400 leading-none">
                        6 meses • R$ 139,90
                      </p>
                    </div>
                  </div>

                  <div className="text-right">
                    <div className="text-[10px] font-mono text-neutral-500 line-through leading-none mb-0.5">
                      R$ 39,90/mês
                    </div>
                    <div className={`text-base md:text-xl font-black font-sans leading-none ${selectedPlan === 'semestral' ? 'text-[#FF5D22]' : 'text-white'}`}>
                      R$ 23,32<span className="text-xs font-mono text-neutral-400 font-bold">/mês</span>
                    </div>
                  </div>
                </div>
              </button>

              {/* PLAN 3: ANUAL */}
              <button
                type="button"
                onClick={() => setSelectedPlan('anual')}
                className={`w-full text-left rounded-[24px] overflow-hidden border transition-all duration-300 flex flex-col cursor-pointer focus:outline-none relative ${
                  selectedPlan === 'anual'
                    ? 'bg-[#FF5D22]/5 border-[#FF5D22] border-2 shadow-[0_4px_25px_rgba(255,93,34,0.12)]'
                    : 'bg-neutral-900/40 border-neutral-850 hover:border-neutral-800'
                }`}
                id="plan-anual-card"
              >
                {/* Banner Header on Top */}
                <div className={`w-full py-2 px-5 text-center font-sans font-black text-[10px] md:text-xs tracking-widest uppercase flex items-center justify-center gap-1.5 transition-colors duration-300 ${
                  selectedPlan === 'anual'
                    ? 'bg-[#FF5D22] text-white'
                    : 'bg-neutral-800 text-neutral-400'
                }`}>
                  <span>MELHOR VALOR: SALVE 50%</span>
                </div>

                {/* Card Body */}
                <div className="p-5 flex items-center justify-between w-full">
                  <div className="flex items-center gap-4">
                    {/* Custom Radio Button Circle */}
                    <div className="shrink-0">
                      {selectedPlan === 'anual' ? (
                        <span className="w-5.5 h-5.5 rounded-full bg-[#FF5D22] flex items-center justify-center text-white">
                          <span className="w-2.5 h-2.5 rounded-full bg-white" />
                        </span>
                      ) : (
                        <span className="w-5.5 h-5.5 rounded-full border-2 border-neutral-700 block" />
                      )}
                    </div>

                    <div className="space-y-1">
                      <h3 className="font-sans font-black text-base md:text-lg uppercase tracking-wider text-white leading-none">
                        ANUAL
                      </h3>
                      <p className="text-xs font-semibold text-neutral-400 leading-none">
                        12 meses • R$ 229,90
                      </p>
                    </div>
                  </div>

                  <div className="text-right">
                    <div className="text-[10px] font-mono text-neutral-500 line-through leading-none mb-0.5">
                      R$ 39,90/mês
                    </div>
                    <div className={`text-base md:text-xl font-black font-sans leading-none ${selectedPlan === 'anual' ? 'text-[#FF5D22]' : 'text-white'}`}>
                      R$ 19,16<span className="text-xs font-mono text-neutral-400 font-bold">/mês</span>
                    </div>
                  </div>
                </div>
              </button>

            </div>

            {/* CONTINUE CTA button centered */}
            <div className="pt-6 text-center" id="billing-action-wrapper">
              <button
                type="button"
                onClick={handleCheckoutSubmit}
                className="w-full bg-[#FF5D22] hover:bg-[#FF4A09] text-white py-4.5 px-12 rounded-full font-sans font-black text-xs tracking-widest uppercase transition-all shadow-xl shadow-[#FF5D22]/15 active:scale-98 cursor-pointer flex items-center justify-center gap-2 hover:scale-[1.01]"
                id="btn-confirm-checkout"
              >
                Testar Grátis por 14 Dias <ChevronRight className="w-4.5 h-4.5 stroke-[3.5]" />
              </button>
            </div>

            {/* Guaranteed Purchase block (Compra garantida) */}
            <div className="pt-6 border-t border-neutral-900 space-y-4" id="guaranteed-purchase-box">
              <div className="text-center">
                <h3 className="text-xs font-black text-white uppercase tracking-widest font-mono flex items-center justify-center gap-1.5">
                  🛡️ Transação Garantida e 100% Criptografada
                </h3>
              </div>
              
              <div className="grid grid-cols-2 md:grid-cols-3 gap-4 text-left max-w-2xl mx-auto text-xs" id="guarantee-points-grid">
                <div className="p-3 bg-neutral-900/40 rounded-xl flex items-center gap-2.5">
                  <span className="text-[#FF5D22]">✓</span>
                  <div>
                    <p className="font-extrabold text-white leading-tight">Sem fidelidade</p>
                    <p className="text-[10px] text-neutral-400">Cancele quando quiser</p>
                  </div>
                </div>
                <div className="p-3 bg-neutral-900/40 rounded-xl flex items-center gap-2.5">
                  <span className="text-[#FF5D22]">✓</span>
                  <div>
                    <p className="font-extrabold text-white leading-tight">Suporte 24h</p>
                    <p className="text-[10px] text-neutral-400">Técnicos de plantão</p>
                  </div>
                </div>
                <div className="p-3 bg-neutral-900/40 rounded-xl flex items-center gap-2.5 flex-1 col-span-2 md:col-span-1">
                  <span className="text-[#00D47C]">✓</span>
                  <div>
                    <p className="font-extrabold text-[#00D47C] leading-tight">Garantia total</p>
                    <p className="text-[10px] text-neutral-400">14 dias de teste grátis</p>
                  </div>
                </div>
              </div>
            </div>

            {/* WHAT OUR ATHLETES SAY (O QUE NOSSOS CORREDORES DIZEM) TESTIMONIALS SLIDER SECTION */}
            <div className="w-full bg-[#131215] border border-neutral-850 rounded-[32px] p-6 text-center space-y-6 mt-6" id="athletes-testimonials-slider">
              
              <h3 className="font-sans font-black text-[15px] uppercase tracking-widest text-[#FFA27D] font-mono leading-none">
                O que nossos corredores dizem
              </h3>

              <div className="min-h-[140px] flex flex-col items-center justify-center max-w-lg mx-auto space-y-4" id="active-testimonial-card">
                {/* Render Selected Testimonial */}
                <div className="relative">
                  <img
                    src={testimonials[activeTestimonial].avatar}
                    alt={testimonials[activeTestimonial].name}
                    className="w-20 h-20 rounded-full object-cover border-4 border-[#FF5D22] mx-auto filter brightness-95"
                    referrerPolicy="no-referrer"
                  />
                </div>

                {/* Rating stars rendering */}
                <div className="flex items-center justify-center gap-0.5">
                  {Array.from({ length: testimonials[activeTestimonial].stars }).map((_, i) => (
                    <span key={i} className="text-amber-400 font-sans text-lg">★</span>
                  ))}
                </div>

                <p className="font-serif italic text-neutral-200 text-sm md:text-base leading-relaxed px-4">
                  {testimonials[activeTestimonial].text}
                </p>

                <h4 className="font-mono text-xs font-black text-[#FF5D22] uppercase tracking-wider">
                  {testimonials[activeTestimonial].name}
                </h4>
              </div>

              {/* Slider Dots */}
              <div className="flex items-center justify-center gap-2 pt-2">
                {testimonials.map((_, i) => (
                  <button
                    key={i}
                    onClick={() => setActiveTestimonial(i)}
                    className={`h-2 rounded-full transition-all cursor-pointer ${
                      activeTestimonial === i ? 'w-6 bg-[#FF5D22]' : 'w-2 bg-neutral-800 hover:bg-neutral-600'
                    }`}
                  />
                ))}
              </div>

            </div>

          </motion.div>
        )}

      </AnimatePresence>

      {/* RESTART SIMULATION FOOTER TRIGGER */}
      <div className="pt-8 border-t border-neutral-900/60 flex flex-col items-center space-y-2">
        <button
          onClick={onReset}
          className="text-neutral-600 hover:text-neutral-400 font-mono text-[10px] md:text-xs font-bold uppercase tracking-widest cursor-pointer flex items-center gap-1"
          id="btn-restart-simulation"
        >
          <RotateCcw className="w-3.5 h-3.5" />
          Refazer diagnóstico de corrida
        </button>
      </div>

      {/* ==================== SIMULATED CHECKOUT MODAL ==================== */}
      <AnimatePresence>
        {showCheckoutSuccess && (
          <div className="fixed inset-0 bg-black/80 backdrop-blur-md flex items-center justify-center p-4 z-50 select-none animate-fadeIn" id="checkout-modal">
            <motion.div 
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              className="bg-neutral-950 border border-neutral-850 rounded-3xl p-6 md:p-8 max-w-md w-full text-center space-y-6 shadow-2xl"
              id="checkout-success-body"
            >
              <div className="w-16 h-16 bg-[#00D47C]/10 border border-[#00D47C]/25 text-[#00D47C] rounded-full flex items-center justify-center mx-auto mb-2">
                <span className="font-sans text-3xl font-black">✓</span>
              </div>

              <div className="space-y-2">
                <h3 className="font-sans font-black text-xl md:text-2xl text-slate-100 uppercase tracking-tight leading-tight">
                  Parabéns pela decisão!
                </h3>
                <p className="text-neutral-300 text-xs md:text-sm leading-relaxed font-semibold">
                  Seu teste grátis de <span className="text-amber-400 font-bold">14 dias</span> no plano <span className="text-white font-extrabold uppercase">{selectedPlan}</span> foi iniciado com sucesso! 
                </p>
              </div>

              {/* Box of summary checkout info */}
              <div className="bg-neutral-900/70 rounded-2xl p-4 border border-neutral-850 space-y-2 text-left text-xs">
                <div className="flex justify-between border-b border-neutral-800 pb-2">
                  <span className="text-neutral-400 font-semibold">Atleta:</span>
                  <span className="text-white font-extrabold">{answers.firstName || 'Korah Atleta'} {answers.lastName}</span>
                </div>
                <div className="flex justify-between border-b border-neutral-800 pb-2">
                  <span className="text-neutral-400 font-semibold">WhatsApp:</span>
                  <span className="text-[#FF5D22] font-black">{answers.phone || '(11) 99999-9999'}</span>
                </div>
                <div className="flex justify-between border-b border-neutral-800 pb-2">
                  <span className="text-neutral-400 font-semibold">E-mail:</span>
                  <span className="text-white font-bold">{answers.email || 'atleta@korah.ia'}</span>
                </div>
                <div className="flex justify-between text-[#00D47C] font-black uppercase font-mono tracking-wide pt-1">
                  <span>Plano selecionado:</span>
                  <span>{selectedPlan}</span>
                </div>
              </div>

              <p className="text-xs text-neutral-400 leading-normal font-semibold">
                Nossos treinadores técnicos já estão processando suas respostas e vão liberar sua periodização no WhatsApp dentro das próximas horas. Bons treinos!
              </p>

              <div className="flex flex-col gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => {
                    setShowCheckoutSuccess(false);
                    setCurrentView('treino');
                  }}
                  className="w-full bg-[#FF2E00] hover:bg-[#FF4A09] text-white py-3.5 rounded-xl font-bold text-sm uppercase transition-all tracking-wider shadow-md shadow-[#FF5D22]/15 cursor-pointer"
                  id="checkout-close-btn"
                >
                  Entendi, ver meu preview
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

    </div>
  );
}
