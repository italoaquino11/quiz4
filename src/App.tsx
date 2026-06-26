import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  Flame,
  Heart,
  Compass,
  Trophy,
  Brain,
  Sparkles,
  TrendingUp,
  Zap,
  Calendar,
  CalendarRange,
  Award,
  ShieldCheck,
  Activity,
  Accessibility,
  Bone,
  Trees,
  Tv,
  Mountain,
  Clock,
  AlertCircle,
  Users,
  ChevronLeft,
  ChevronRight,
  Check,
  Phone,
  Mail,
  ArrowRight,
  Sparkle,
  Lock,
  Info,
  Download,
  Dumbbell,
  RefreshCw,
  Gauge,
  Play,
  HeartPulse,
  User,
  AlertOctagon,
  Scale,
  HelpCircle,
  Crown
} from 'lucide-react';

import { UserAnswers, calculateAthleteMetrics } from './types.ts';
import KorahLogo from './components/KorahLogo.tsx';
import SaudeLimitacoes from './components/SaudeLimitacoes.tsx';
import TermosCondicoes from './components/TermosCondicoes.tsx';
import SuccessDashboard from './components/SuccessDashboard.tsx';
import RulerPicker from './components/RulerPicker.tsx';
import CustomCalendar from './components/CustomCalendar.tsx';

export default function App() {
  // We have 20 distinct visual steps now
  const [currentStep, setCurrentStep] = useState<number>(1);
  
  // Entire user dataset
  const [answers, setAnswers] = useState<UserAnswers>({
    motivation: '',
    experienced: '',
    targetDistance: '5km',
    canRun3km: '',
    jogTimeMinutes: 0,
    jogTimeFormatted: '',
    weeklyWorkouts: '3 treinos por semana',
    trainingDays: [],
    startDate: '',
    hasSpecificDate: '',
    specificDate: '',
    currentEstimateDistance: '5km',
    estimateHours: '0',
    estimateMinutes: '30',
    estimateSeconds: '0',
    dontKnowEstimate: false,
    firstName: '',
    lastName: '',
    nickname: '',
    phone: '',
    email: '',
    birthDate: '1995-01-01',
    gender: 'Homem',
    weight: '75',
    height: '175',
    lesoesAtuais: '',
    historicoLesoes: '',
    medicamentos: '',
    doencasCronicas: '',
    limitacoesFisicas: '',
    termsAccepted: false,
    customDistance: '',
    customWeeks: '',
    customPace: '',
    regularlyActive: '',
    activitiesPracticed: [],
    howTrainsRunning: '',
    canRun5km: '',
    sleepQuality: 7,
    menstrualCycleLowEnergy: '',
    menstrualCycleStartDate: ''
  });

  const [errorMsg, setErrorMsg] = useState('');
  const [isTopaCloseChallenge, setIsTopaCloseChallenge] = useState(false);
  const [isStartDateTopaChallenge, setIsStartDateTopaChallenge] = useState(false);

  // Diagnostic loading stages
  const [analysisStage, setAnalysisStage] = useState(0);
  const loadingMessages = [
    'Sincronizando com a metodologia exclusiva da Korah.ia...',
    'Calculando limiares anaeróbicos e frequência cardíaca Zone 2...',
    'Avaliando distribuição semanal de rodagens e rampa de estresse...',
    'Sua planilha foi programada com sucesso! Consolidando relatório...'
  ];

  // Preload images for lightning-fast loads
  useEffect(() => {
    const imagesToPreload = [
      'https://i.ibb.co/tTsg21hr/Logo-korah.png',
      'https://i.ibb.co/Jw7VpSdJ/korah-logo.png',
      'https://i.ibb.co/VchYbHx5/Whats-App-Image-2026-04-14-at-12-56-28.jpg',
      'https://i.ibb.co/Z1G3nkNC/Chat-GPT-Image-26-de-jun-de-2026-16-48-55.png'
    ];
    imagesToPreload.forEach((src) => {
      const img = new Image();
      img.src = src;
    });
  }, []);

  // Simulating beautiful loading progress (Step 23 is now the calculations loader)
  useEffect(() => {
    if (currentStep === 23) {
      const interval = setInterval(() => {
        setAnalysisStage((prev) => {
          if (prev >= loadingMessages.length - 1) {
            clearInterval(interval);
            setTimeout(() => {
              setCurrentStep(24);
            }, 800);
            return prev;
          }
          return prev + 1;
        });
      }, 1000);
      return () => clearInterval(interval);
    }
  }, [currentStep]);

  // Scroll to top whenever step changes to guarantee user always starts from the top
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [currentStep]);

  // Brazilian Phone Auto Mask (XX) XXXXX-XXXX
  const handlePhoneChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    let value = e.target.value.replace(/\D/g, '');
    if (value.length > 11) value = value.slice(0, 11);
    if (value.length > 6) {
      value = `(${value.slice(0, 2)}) ${value.slice(2, 7)}-${value.slice(7)}`;
    } else if (value.length > 2) {
      value = `(${value.slice(0, 2)}) ${value.slice(2)}`;
    } else if (value.length > 0) {
      value = `(${value}`;
    }
    setAnswers(prev => ({ ...prev, phone: value }));
  };

  const getAthleteCurrentPaceStr = () => {
    const metrics = calculateAthleteMetrics(answers);
    const cleaned = metrics.estimatedPace.replace(' min/km', '');
    const parts = cleaned.split(':');
    if (parts.length === 2) {
      const mins = parseInt(parts[0], 10);
      const secs = parseInt(parts[1], 10);
      const minStr = mins < 10 ? `0${mins}` : `${mins}`;
      const secStr = secs < 10 ? `0${secs}` : `${secs}`;
      return `${minStr}:${secStr}/km`;
    }
    return '06:00/km';
  };

  const getAthleteTargetPaceStr = () => {
    const dist = answers.currentEstimateDistance || '5km';
    const hrs = parseInt(answers.estimateHours || '0', 10);
    const mins = parseInt(answers.estimateMinutes || '30', 10);
    const secs = parseInt(answers.estimateSeconds || '0', 10);
    const totalMins = (hrs * 60) + mins + (secs / 60) || 30;
    
    let distanceKm = 5;
    if (dist === '3km') distanceKm = 3;
    else if (dist === '5km') distanceKm = 5;
    else if (dist === '10km') distanceKm = 10;
    else if (dist === '21km') distanceKm = 21.1;
    else if (dist === '42km') distanceKm = 42.2;
    
    const paceSecondsPerKm = (totalMins * 60) / distanceKm;
    const targetSecondsPerKm = paceSecondsPerKm * 0.87;
    
    const targetMin = Math.floor(targetSecondsPerKm / 60);
    const targetSec = Math.floor(targetSecondsPerKm % 60);
    
    const minStr = targetMin < 10 ? `0${targetMin}` : `${targetMin}`;
    const secStr = targetSec < 10 ? `0${targetSec}` : `${targetSec}`;
    return `${minStr}:${secStr}/km`;
  };

  const calculateAge = (birthDateStr: string) => {
    if (!birthDateStr) return 30;
    const today = new Date('2026-06-15');
    const birthDate = new Date(birthDateStr);
    let age = today.getFullYear() - birthDate.getFullYear();
    const m = today.getMonth() - birthDate.getMonth();
    if (m < 0 || (m === 0 && today.getDate() < birthDate.getDate())) {
      age--;
    }
    return age;
  };

  const formatDateToBr = (dateStr: string) => {
    if (!dateStr) return '15/06/2026';
    const parts = dateStr.split('-');
    if (parts.length === 3) {
      return `${parts[2]}/${parts[1]}/${parts[0]}`;
    }
    return dateStr;
  };

  const formatTrainingSchedule = () => {
    const order = ['DOM', 'SEG', 'TER', 'QUA', 'QUI', 'SEX', 'SAB'];
    const active = order.filter(day => answers.trainingDays.includes(day));
    if (answers.longRunDay && !active.includes(answers.longRunDay)) {
      active.push(answers.longRunDay);
    }
    if (active.length === 0) return 'Dom, Sex, Qua, Seg';
    return active.map(day => {
      if (day === 'SEG') return 'Seg';
      if (day === 'TER') return 'Ter';
      if (day === 'QUA') return 'Qua';
      if (day === 'QUI') return 'Qui';
      if (day === 'SEX') return 'Sex';
      if (day === 'SAB') return 'Sab';
      if (day === 'DOM') return 'Dom';
      return day;
    }).join(', ');
  };

  const getTargetWeeklyCount = () => {
    const w = answers.weeklyWorkouts;
    if (!w) return { count: 0, isExact: false };
    if (w.includes('2')) return { count: 2, isExact: true };
    if (w.includes('3')) return { count: 3, isExact: true };
    if (w.includes('4')) return { count: 4, isExact: true };
    if (w.includes('5')) return { count: 5, isExact: true };
    if (w.includes('6')) return { count: 6, isExact: false }; // 6 ou mais
    return { count: 0, isExact: false };
  };

  // Multiple Choice Setter (e.g. training days selection)
  const handleToggleMultiple = (value: string) => {
    setErrorMsg('');
    const targetInfo = getTargetWeeklyCount();
    
    setAnswers((prev) => {
      const currentList = prev.trainingDays || [];
      const isSelected = currentList.includes(value);
      
      if (!isSelected && targetInfo.count > 0) {
        if (currentList.length >= (targetInfo.count === 6 ? 7 : targetInfo.count)) {
          setErrorMsg(`Você selecionou '${prev.weeklyWorkouts || 'sua quantidade de treinos'}', portanto não pode marcar mais dias de treino.`);
          return prev;
        }
      }
      
      const updatedList = isSelected
        ? currentList.filter(item => item !== value)
        : [...currentList, value];
      return { ...prev, trainingDays: updatedList };
    });
  };

  // Navigating backwards
  const handlePrevStep = () => {
    setErrorMsg('');
    if (currentStep === 2) {
      setCurrentStep(1);
    } else if (currentStep === 3) {
      setCurrentStep(2);
    } else if (currentStep === 4) {
      setCurrentStep(3);
    } else if (currentStep === 5) {
      if (answers.regularlyActive === 'Ainda nao') {
        setCurrentStep(2);
      } else {
        const carriesCorrida = answers.activitiesPracticed?.includes('corrida');
        if (carriesCorrida) {
          setCurrentStep(4);
        } else {
          setCurrentStep(3);
        }
      }
    } else if (currentStep === 17) {
      setCurrentStep(15);
    } else if (currentStep === 16) {
      setCurrentStep(21);
    } else if (currentStep === 20) {
      if (answers.gender === 'Mulher') {
        setCurrentStep(19);
      } else {
        setCurrentStep(18);
      }
    } else if (currentStep === 7) {
      if (answers.canRun5km === 'Ainda nao') {
        setCurrentStep(5);
      } else {
        setCurrentStep(6);
      }
    } else if (currentStep > 5) {
      setCurrentStep((prev) => prev - 1);
    }
  };

  // Custom step forward checks & validators
  const handleNextStep = () => {
    setErrorMsg('');
    
    if (currentStep === 1) {
      if (!answers.motivation) {
        setErrorMsg('Por favor, selecione uma opção para continuar.');
        return;
      }
      setCurrentStep(2);
    }
    else if (currentStep === 2) {
      if (!answers.regularlyActive) {
        setErrorMsg('Por favor, selecione uma opção para continuar.');
        return;
      }
      if (answers.regularlyActive === 'Sim') {
        setCurrentStep(3);
      } else {
        setCurrentStep(5);
      }
    }
    else if (currentStep === 3) {
      if (!answers.activitiesPracticed || answers.activitiesPracticed.length === 0) {
        setErrorMsg('Por favor, selecione pelo menos uma atividade.');
        return;
      }
      if (answers.activitiesPracticed.includes('corrida')) {
        setCurrentStep(4);
      } else {
        setCurrentStep(5);
      }
    }
    else if (currentStep === 4) {
      if (!answers.howTrainsRunning) {
        setErrorMsg('Por favor, selecione como você treina atualmente.');
        return;
      }
      setCurrentStep(5);
    }
    else if (currentStep === 5) {
      if (!answers.canRun5km) {
        setErrorMsg('Por favor, responda se você já consegue correr 5km direto.');
        return;
      }
      if (answers.canRun5km === 'Ainda nao') {
        if (!answers.jogTimeMinutes || answers.jogTimeMinutes <= 0) {
          setErrorMsg('Por favor, indique por quantos minutos você sente que aguentaria trotar hoje.');
          return;
        }
        setCurrentStep(7);
      } else {
        setCurrentStep(6);
      }
    }
    else if (currentStep === 6) {
      // Step 6: Safari estimar ritmos. Ready to proceed.
      setCurrentStep(7);
    }
    else if (currentStep === 7) {
      // Step 7: Qual seu nível na corrida
      if (!answers.experienced) {
        setErrorMsg('Por favor, selecione seu nível na corrida para continuar.');
        return;
      }
      setCurrentStep(8);
    }
    else if (currentStep === 8) {
      // Step 8: Para qual distância você quer treinar
      if (!answers.targetDistance) {
        setErrorMsg('Por favor, selecione para qual distância você quer treinar.');
        return;
      }
      if (answers.targetDistance === '42km') {
        if (!answers.hasCompletedHalfMarathon || !answers.trained3xWeeklyCount || !answers.freeFromInjuries) {
          setErrorMsg('Por favor, responda a todos os pré-requisitos para a maratona.');
          return;
        }
        if (answers.hasCompletedHalfMarathon === 'Não' || answers.trained3xWeeklyCount === 'Não' || answers.freeFromInjuries === 'Não') {
          setErrorMsg('Desculpe, por questões de segurança, para treinar para uma Maratona você precisa cumprir todos os pré-requisitos.');
          return;
        }
      }
      setCurrentStep(9);
    }
    else if (currentStep === 9) {
      // Step 9: Quantos treinos por semana AND Dias da semana (Combined)
      if (!answers.weeklyWorkouts) {
        setErrorMsg('Por favor, indique a quantidade de treinos por semana.');
        return;
      }
      if (answers.trainingDays.length === 0) {
        setErrorMsg('Por favor, selecione pelo menos um dia da semana para os treinos.');
        return;
      }
      const targetInfo = getTargetWeeklyCount();
      if (targetInfo.count > 0) {
        if (targetInfo.isExact && answers.trainingDays.length !== targetInfo.count) {
          setErrorMsg(`Você selecionou '${answers.weeklyWorkouts}', por isso precisa marcar exatamente ${targetInfo.count} dias de treino.`);
          return;
        }
        if (!targetInfo.isExact && answers.trainingDays.length < targetInfo.count) {
          setErrorMsg(`Você selecionou '${answers.weeklyWorkouts}', por isso precisa marcar pelo menos ${targetInfo.count} dias de treino.`);
          return;
        }
      }
      // Set default long run day from selected days if not present or invalid
      const currentLongDay = answers.longRunDay;
      const validDays = answers.trainingDays;
      if (!currentLongDay || !validDays.includes(currentLongDay)) {
        const fallbackDefault = validDays.includes('DOM') ? 'DOM' : validDays[0];
        handleCustomChange('longRunDay', fallbackDefault);
      }
      setCurrentStep(10);
    }
    else if (currentStep === 10) {
      // Step 10: Quando prefere fazer o treino longo
      if (!answers.longRunDay) {
        setErrorMsg('Por favor, indique seu dia de treino preferencial para o longão.');
        return;
      }
      
      // Auto-pre-select first valid training day starting from 2026-06-15
      if (answers.trainingDays && answers.trainingDays.length > 0) {
        const today = new Date('2026-06-15');
        const weekdayShorts = ['DOM', 'SEG', 'TER', 'QUA', 'QUI', 'SEX', 'SAB'];
        
        for (let i = 0; i < 14; i++) {
          const tempDate = new Date(today.getTime() + (i * 24 * 60 * 60 * 1000));
          const dayAbbr = weekdayShorts[tempDate.getDay()];
          if (answers.trainingDays.includes(dayAbbr)) {
            const yyyy = tempDate.getFullYear();
            const mm = String(tempDate.getMonth() + 1).padStart(2, '0');
            const dd = String(tempDate.getDate()).padStart(2, '0');
            
            // update if current is not in trainingDays list
            const currentDayOfWeekAbbr = weekdayShorts[new Date(answers.startDate + 'T12:00:00').getDay()];
            if (!answers.startDate || !answers.trainingDays.includes(currentDayOfWeekAbbr)) {
              handleCustomChange('startDate', `${yyyy}-${mm}-${dd}`);
            }
            break;
          }
        }
      }
      setCurrentStep(11);
    }
    else if (currentStep === 11) {
      // Step 11: Quando começar a treinar
      if (!answers.startDate) {
        setErrorMsg('Por favor, indique quando você pretende começar os treinos.');
        return;
      }
      
      const today = new Date('2026-06-15');
      const startDateObj = new Date(answers.startDate + 'T12:00:00');
      
      if (startDateObj < today) {
        setErrorMsg('Por favor, selecione uma data válida (a partir de hoje).');
        return;
      }
      
      setCurrentStep(12);
    }
    else if (currentStep === 12) {
      // Step 12: Correr seus KM em alguma data específica?
      if (!answers.hasSpecificDate) {
        setErrorMsg('Por favor, selecione "Sim" ou "Não".');
        return;
      }
      if (answers.hasSpecificDate === 'Sim') {
        if (!answers.specificDate) {
          setErrorMsg('Por favor, selecione a data da sua prova alvo no calendário.');
          return;
        }
        
        // Date warnings validation
        if (isCloseDate(answers.specificDate) && !isTopaCloseChallenge) {
          setErrorMsg('Confirme se você topa o desafio da data aproximada para seguir!');
          return;
        }
      }
      setCurrentStep(13);
    }
    else if (currentStep === 13) {
      // Step 13: Video page transition -> go to Sleep Quality
      setCurrentStep(14);
    }
    else if (currentStep === 14) {
      // Step 14: Sleep Quality (Always validates since it has a default 0-10)
      setCurrentStep(15);
    }
    else if (currentStep === 15) {
      // Step 15: Calculando ritmos / Estimar tempo
      if (answers.dontKnowEstimate) {
        setCurrentStep(17);
        return;
      }
      if (!answers.currentEstimateDistance) {
        setErrorMsg('Selecione uma distância de referência atual.');
        return;
      }
      const hrs = parseInt(answers.estimateHours || '0', 10);
      const mins = parseInt(answers.estimateMinutes || '0', 10);
      const secs = parseInt(answers.estimateSeconds || '0', 10);
      
      if (hrs === 0 && mins === 0 && secs === 0) {
        setErrorMsg('Por favor, digite seu tempo estimado atual ou selecione "Não sei minha estimativa de tempo".');
        return;
      }
      setCurrentStep(17); // Proceed to Step 17: Contato
    }
    else if (currentStep === 16) {
      // Step 16: Reduza seu pace! (no input needed)
      setCurrentStep(22); // Goes to Step 22 (Terms & Conditions)
    }
    else if (currentStep === 17) {
      // Step 17: Contact Information
      if (!answers.firstName.trim() || !answers.lastName.trim() || !answers.email.trim()) {
        setErrorMsg('Por favor, preencha os dados obrigatórios.');
        return;
      }
      if (!answers.phone.trim() || answers.phone.replace(/\D/g, '').length < 10) {
        setErrorMsg('Por favor, preencha um celular / WhatsApp válido para contato.');
        return;
      }
      if (!answers.email.includes('@')) {
        setErrorMsg('Por favor, forneça um e-mail de cadastro válido.');
        return;
      }
      setCurrentStep(18); // Step 18: Bodily metrics profile (RulerPicker)
    }
    else if (currentStep === 18) {
      // Step 18: Bodily metrics profile (weight/height)
      if (!answers.birthDate) {
        setErrorMsg('Selecione sua data de nascimento.');
        return;
      }
      if (!answers.weight || parseFloat(answers.weight) <= 0) {
        setErrorMsg('Informe seu peso atual real em kg.');
        return;
      }
      if (!answers.height || parseFloat(answers.height) <= 0) {
        setErrorMsg('Informe sua altura atual real em cm.');
        return;
      }
      if (answers.gender === 'Mulher') {
        setCurrentStep(19); // Menstrual Cycle Step
      } else {
        setCurrentStep(20); // Skip Menstrual, go to SaudeLimitacoes
      }
    }
    else if (currentStep === 19) {
      // Step 19: Menstrual Flow (conditional)
      if (!answers.menstrualCycleLowEnergy) {
        setErrorMsg('Por favor, responda à pergunta para continuar.');
        return;
      }
      if (answers.menstrualCycleLowEnergy === 'Sim' && !answers.menstrualCycleStartDate) {
        setErrorMsg('Por favor, informe a data aproximada do início da sua baixa de energia.');
        return;
      }
      setCurrentStep(20); // Go to SaudeLimitacoes
    }
  };

  // Helper date calculation
  const isCloseDate = (selectedDateStr: string) => {
    if (!selectedDateStr) return false;
    const today = new Date('2026-06-15');
    const target = new Date(selectedDateStr);
    const diffTime = target.getTime() - today.getTime();
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    return diffDays >= 0 && diffDays <= 20; // within 20 days
  };

  // Handles custom value changes from other sub-components
  const handleCustomChange = (field: string, value: any) => {
    setAnswers(prev => ({ ...prev, [field]: value }));
  };

  // Diagnostic reset
  const handleResetQuiz = () => {
    setAnswers({
      motivation: '',
      experienced: '',
      targetDistance: '5km',
      canRun3km: '',
      jogTimeMinutes: 0,
      jogTimeFormatted: '',
      weeklyWorkouts: '3 treinos por semana',
      trainingDays: [],
      longRunDay: '',
      startDate: '2026-06-15',
      hasSpecificDate: '',
      specificDate: '',
      currentEstimateDistance: '5km',
      estimateHours: '0',
      estimateMinutes: '30',
      estimateSeconds: '0',
      dontKnowEstimate: false,
      firstName: '',
      lastName: '',
      nickname: '',
      phone: '',
      email: '',
      birthDate: '1995-01-01',
      gender: 'Homem',
      weight: '75',
      height: '175',
      lesoesAtuais: '',
      historicoLesoes: '',
      medicamentos: '',
      doencasCronicas: '',
      limitacoesFisicas: '',
      termsAccepted: false,
      regularlyActive: '',
      activitiesPracticed: [],
      howTrainsRunning: '',
      canRun5km: '',
      sleepQuality: 7,
      menstrualCycleLowEnergy: '',
      menstrualCycleStartDate: ''
    });
    setCurrentStep(1);
    setAnalysisStage(0);
    setIsTopaCloseChallenge(false);
    setErrorMsg('');
  };

  // Calculate generic numeric percentage representation
  const stepperTotal = answers.gender === 'Mulher' ? 21 : 20;
  const progressPercent = Math.min(100, Math.round(((currentStep - 1) / stepperTotal) * 100));

  return (
    <div 
      className="min-h-screen text-foreground flex flex-col justify-between font-sans transition-colors duration-300 selection:bg-[#FF5D22] selection:text-white relative bg-background"
      id="main-root"
    >
      
      {/* Visual energetic top background backdrop glow */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-5xl h-[380px] pointer-events-none overflow-hidden opacity-[12%]" id="ambient-glow">
        <div className="absolute -top-[120px] left-1/2 -translate-x-1/2 w-[500px] h-[500px] rounded-full bg-[#FF5D22] blur-[120px]"></div>
      </div>

      {/* Global standard Header */}
      <header className="bg-background/40 backdrop-blur-md border-b border-neutral-900 px-4 py-5" id="app-header">
        <div className="max-w-xl md:max-w-3xl mx-auto flex flex-col items-center justify-center">
          
          <KorahLogo />

          {/* Stepper Progress bar */}
          {currentStep >= 1 && currentStep <= 20 && currentStep !== 16 && (
            <div className="w-full flex flex-col space-y-1.5 mt-4" id="step-progress-wrapper">
              <div className="flex items-center justify-between text-[11px] text-neutral-400 font-bold">
                <span>Etapa {currentStep} de {stepperTotal}</span>
                <span>{progressPercent}%</span>
              </div>
              
              {/* Visual indicator slider */}
              <div className="w-full h-1 bg-neutral-900 rounded-full overflow-hidden">
                <motion.div 
                  className="h-full bg-[#FF5D22]"
                  initial={{ width: '0%' }}
                  animate={{ width: `${progressPercent}%` }}
                  transition={{ duration: 0.3, ease: 'easeOut' }}
                />
              </div>
            </div>
          )}
        </div>
      </header>

      {/* Main Container */}
      <main className={`flex-1 w-full mx-auto px-5 py-4 sm:py-6 md:py-10 flex flex-col justify-start sm:justify-center relative z-10 animate-fadeIn transition-all duration-300 ${
        currentStep === 19 || currentStep === 21 || currentStep === 22 || currentStep === 24
          ? 'max-w-[960px]' 
          : 'max-w-[485px]'
      }`} id="quiz-main-container">
        
        {/* Unified Standardized Back Button */}
        {currentStep > 1 && currentStep <= 21 && (
          <div className="w-full flex justify-start mb-4 select-none" id="standardized-back-button-container">
            <button 
              type="button"
              onClick={handlePrevStep} 
              className="inline-flex items-center gap-1.5 text-xs text-neutral-405 hover:text-white transition-all duration-200 cursor-pointer font-bold uppercase tracking-wider bg-neutral-900/60 hover:bg-neutral-900 px-4 py-2 rounded-full border border-neutral-850/60 hover:scale-102 flex shrink-0"
              id="global-standard-back-btn"
            >
              <ChevronLeft className="w-3.5 h-3.5 stroke-[2.5]" /> Voltar
            </button>
          </div>
        )}

        <AnimatePresence mode="wait">
          
          {/* STEP 1: COMO PODEMOS TE AJUDAR */}
          {currentStep === 1 && (
            <motion.div
              key="step-1"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.2 }}
              className="w-full flex flex-col space-y-6"
            >
              <div className="text-center md:text-left">
                {errorMsg && (
                  <div className="mb-4 bg-red-500/10 border border-red-500/20 text-red-400 p-3.5 rounded-lg text-xs md:text-sm flex items-center gap-2 font-mono">
                    <AlertCircle className="w-4 h-4 shrink-0 text-[#FF5D22]" />
                    <span>{errorMsg}</span>
                  </div>
                )}
                <h2 className="font-sans font-black text-xl md:text-2xl text-white tracking-tight leading-tight" id="q1-title">
                  Como podemos te ajudar?
                </h2>
                <p className="text-neutral-400 text-xs md:text-sm mt-2">
                  Selecione o seu principal objetivo na corrida ou atividade física.
                </p>
              </div>

              <div className="flex flex-col space-y-3" id="q1-options">
                {[
                  'Correr provas de 5km a 42 km',
                  'Emagrecer',
                  'Melhorar Saúde Física',
                  'Melhorar Saúde Mental',
                  'Superar desafios',
                  'Outro motivo'
                ].map((opt) => {
                  const isSelected = answers.motivation === opt;
                  return (
                    <button
                      key={opt}
                      onClick={() => {
                        setAnswers(prev => ({ ...prev, motivation: opt }));
                        setErrorMsg('');
                        setTimeout(() => setCurrentStep(2), 250);
                      }}
                      className={`text-left w-full p-4 rounded-xl border transition-all duration-200 cursor-pointer flex items-center gap-3.5 ${
                        isSelected 
                          ? 'border-[#FF5D22] bg-[#FF5D22]/10' 
                          : 'border-neutral-800 bg-neutral-950/40 hover:bg-neutral-900 hover:border-neutral-700'
                      }`}
                    >
                      <div className={`w-5 h-5 rounded-full border flex items-center justify-center ${isSelected ? 'border-[#FF5D22] bg-[#FF5D22]' : 'border-neutral-700 bg-transparent'}`}>
                        {isSelected && <div className="w-2 h-2 rounded-full bg-white" />}
                      </div>
                      <span className="font-bold text-sm text-neutral-200">{opt}</span>
                    </button>
                  );
                })}
              </div>
            </motion.div>
          )}

          {/* STEP 2: Você já pratica atividade física regularmente? */}
          {currentStep === 2 && (
            <motion.div
              key="step-2"
              initial={{ opacity: 0, scale: 0.98 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.98 }}
              transition={{ duration: 0.25 }}
              className="w-full flex flex-col space-y-6"
            >
              <div className="text-center md:text-left">
                {errorMsg && (
                  <div className="mb-4 bg-red-500/10 border border-red-500/20 text-red-400 p-3.5 rounded-lg text-xs md:text-sm flex items-center gap-2 font-mono">
                    <AlertCircle className="w-4 h-4 shrink-0 text-[#FF5D22]" />
                    <span>{errorMsg}</span>
                  </div>
                )}
                
                <h2 className="font-sans font-black text-2xl md:text-3xl text-white tracking-tight leading-tight text-center">
                  Você já pratica atividade física regularmente?
                </h2>
                <p className="text-neutral-400 text-xs md:text-sm mt-3 text-center">
                  Deixe-nos entender seu ritmo atual para calibrar o início da sua planilha de treinos.
                </p>
              </div>

              <div className="flex flex-col space-y-4" id="q2-options">
                {[
                  {
                    key: 'Sim',
                    title: 'Sim',
                    desc: 'Já pratico atividades físicas de forma semanal',
                  },
                  {
                    key: 'Ainda nao',
                    title: 'Ainda não',
                    desc: 'Estou saindo do sedentarismo agora',
                  }
                ].map((item) => {
                  const isSelected = answers.regularlyActive === item.key;
                  return (
                    <button
                      key={item.key}
                      onClick={() => {
                        setAnswers(prev => ({ ...prev, regularlyActive: item.key }));
                        setErrorMsg('');
                        const nextStep = item.key === 'Sim' ? 3 : 5;
                        setTimeout(() => {
                          setCurrentStep(nextStep);
                        }, 250);
                      }}
                      className={`text-left w-full p-5 rounded-2xl border transition-all duration-200 cursor-pointer flex items-center justify-between gap-4 select-none ${
                        isSelected 
                          ? 'border-[#FF5D22] bg-[#FF5D22]/10 shadow-[0_0_15px_rgba(255,93,34,0.1)] ring-1 ring-[#FF5D22]/30 scale-101' 
                          : 'border-neutral-800 bg-neutral-950/40 hover:bg-neutral-900/60 hover:border-neutral-700'
                      }`}
                    >
                      <div className="flex items-center gap-4">
                        <div className={`w-11 h-11 rounded-xl border flex items-center justify-center shrink-0 ${isSelected ? 'text-[#FF5D22] bg-[#FF5D22]/10 border-[#FF5D22]/20' : 'text-neutral-400 border-neutral-800'}`}>
                          <Zap className="w-5.5 h-5.5" />
                        </div>
                        <div>
                          <h4 className="font-sans font-extrabold text-white text-base tracking-tight leading-snug">
                            {item.title}
                          </h4>
                          <p className="text-neutral-400 text-xs mt-0.5 leading-normal font-medium">
                            {item.desc}
                          </p>
                        </div>
                      </div>
                      
                      <div className={`w-5.5 h-5.5 rounded-full border-2 flex items-center justify-center shrink-0 ${
                        isSelected 
                          ? 'border-[#FF5D22] bg-[#FF5D22]' 
                          : 'border-neutral-700 bg-transparent'
                      }`}>
                        {isSelected && <div className="w-2 h-2 rounded-full bg-white" />}
                      </div>
                    </button>
                  );
                })}
              </div>
            </motion.div>
          )}

          {/* STEP 3: Qual atividade voce pratica ? (Multi-Choice Grid) */}
          {currentStep === 3 && (
            <motion.div
              key="step-3"
              initial={{ opacity: 0, scale: 0.98 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.98 }}
              transition={{ duration: 0.25 }}
              className="w-full flex flex-col space-y-6"
            >
              <div className="text-center md:text-left">
                {errorMsg && (
                  <div className="mb-4 bg-red-500/10 border border-red-500/20 text-red-400 p-3.5 rounded-lg text-xs md:text-sm flex items-center gap-2 font-mono">
                    <AlertCircle className="w-4 h-4 shrink-0 text-[#FF5D22]" />
                    <span>{errorMsg}</span>
                  </div>
                )}
                
                <h2 className="font-sans font-black text-2xl md:text-3xl text-white tracking-tight leading-tight text-center">
                  Qual atividade você pratica?
                </h2>
                <p className="text-neutral-400 text-xs md:text-sm mt-3 text-center">
                  Selecione todas as modalidades que fazem parte da sua rotina atual.
                </p>
              </div>

              <div className="grid grid-cols-2 gap-3" id="q3-activities-grid">
                {[
                  { key: 'caminhada', label: 'Caminhada' },
                  { key: 'pilates', label: 'Pilates' },
                  { key: 'yoga', label: 'Yoga' },
                  { key: 'musculacao', label: 'Musculação' },
                  { key: 'crosfit', label: 'CrossFit' },
                  { key: 'corrida', label: 'Corrida' },
                  { key: 'natacao', label: 'Natação' },
                  { key: 'ciclismo', label: 'Ciclismo' },
                  { key: 'esporte coletivo', label: 'Esporte Coletivo' },
                  { key: 'outros', label: 'Outros' }
                ].map((act) => {
                  const isSelected = answers.activitiesPracticed?.includes(act.key);
                  return (
                    <button
                      key={act.key}
                      type="button"
                      onClick={() => {
                        setErrorMsg('');
                        setAnswers(prev => {
                          const list = prev.activitiesPracticed || [];
                          const updated = list.includes(act.key)
                            ? list.filter(item => item !== act.key)
                            : [...list, act.key];
                          return { ...prev, activitiesPracticed: updated };
                        });
                      }}
                      className={`p-4 rounded-xl border text-left transition-all duration-155 cursor-pointer flex items-center justify-between select-none ${
                        isSelected
                          ? 'border-[#FF5D22] bg-[#FF5D22]/10 text-white font-black'
                          : 'border-neutral-850 bg-neutral-950/40 text-neutral-300 hover:bg-neutral-900/60 hover:border-neutral-700'
                      }`}
                    >
                      <span className="text-xs font-bold font-sans">{act.label}</span>
                      <div className={`w-4 h-4 rounded border flex items-center justify-center shrink-0 ${isSelected ? 'border-[#FF5D22] bg-[#FF5D22]' : 'border-neutral-700 bg-transparent'}`}>
                        {isSelected && <span className="text-white text-[10px] font-black leading-none">✓</span>}
                      </div>
                    </button>
                  );
                })}
              </div>

              {/* Navigation controls */}
              <div className="flex items-center pt-4 border-t border-neutral-900/60" id="step-3-controls">
                <button
                  type="button"
                  onClick={handleNextStep}
                  className={`w-full py-4.5 px-6 rounded-full font-sans font-black text-xs tracking-widest uppercase text-center transition-all cursor-pointer flex items-center justify-center gap-1.5 ${
                    answers.activitiesPracticed && answers.activitiesPracticed.length > 0
                      ? 'bg-[#FF5D22] text-white hover:bg-[#FF4A09]'
                      : 'bg-neutral-900 text-neutral-600 border border-neutral-850 cursor-not-allowed'
                  }`}
                  id="btn-next-step-3"
                >
                  PRÓXIMO <ChevronRight className="w-4 h-4 stroke-[3]" />
                </button>
              </div>
            </motion.div>
          )}

          {/* STEP 4: Como voce treina atualmente ? */}
          {currentStep === 4 && (
            <motion.div
              key="step-4"
              initial={{ opacity: 0, scale: 0.98 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.98 }}
              transition={{ duration: 0.25 }}
              className="w-full flex flex-col space-y-6"
            >
              <div className="text-center md:text-left">
                {errorMsg && (
                  <div className="mb-4 bg-red-500/10 border border-red-500/20 text-red-400 p-3.5 rounded-lg text-xs md:text-sm flex items-center gap-2 font-mono">
                    <AlertCircle className="w-4 h-4 shrink-0 text-[#FF5D22]" />
                    <span>{errorMsg}</span>
                  </div>
                )}
                
                <h2 className="font-sans font-black text-2xl md:text-3xl text-white tracking-tight leading-tight text-center">
                  Como você treina corrida atualmente?
                </h2>
                <p className="text-neutral-400 text-xs md:text-sm mt-3 text-center">
                  Entenda o seu método de treino atual para compararmos sua evolução.
                </p>
              </div>

              <div className="flex flex-col space-y-3" id="q4-how-trains-options">
                {[
                  { key: 'ainda nao treino corrida', label: 'Ainda não treino corrida' },
                  { key: 'com planilhas co chatgpt', label: 'Com planilhas do ChatGPT' },
                  { key: 'em uma outra assessoria', label: 'Em uma outra assessoria' },
                  { key: 'planilha pronta que comprei na internet', label: 'Planilha pronta que comprei na internet' },
                  { key: 'runna', label: 'App Runna' },
                  { key: 'outros apps, nike run, aidas, etc,', label: 'Outros apps (Nike Run, Adidas Running, etc)' },
                  { key: 'Nenhuma das opcoes', label: 'Nenhuma das opções anteriores' }
                ].map((item) => {
                  const isSelected = answers.howTrainsRunning === item.key;
                  return (
                    <button
                      key={item.key}
                      onClick={() => {
                        setAnswers(prev => ({ ...prev, howTrainsRunning: item.key }));
                        setErrorMsg('');
                      }}
                      className={`text-left w-full p-4 rounded-xl border transition-all duration-150 cursor-pointer flex items-center justify-between gap-4 select-none ${
                        isSelected 
                          ? 'border-[#FF5D22] bg-[#FF5D22]/10 scale-101 font-black text-white' 
                          : 'border-neutral-800 bg-neutral-950/40 hover:bg-neutral-900/60 hover:border-neutral-700'
                      }`}
                    >
                      <span className="font-bold text-xs md:text-sm tracking-wide">{item.label}</span>
                      <div className={`w-4 h-4 rounded-full border flex items-center justify-center shrink-0 ${isSelected ? 'border-[#FF5D22] bg-[#FF5D22]' : 'border-neutral-700 bg-transparent'}`}>
                        {isSelected && <div className="w-1.5 h-1.5 rounded-full bg-white" />}
                      </div>
                    </button>
                  );
                })}
              </div>

              {/* Navigation */}
              <div className="flex items-center pt-4 border-t border-neutral-900/60" id="step-4-controls">
                <button
                  type="button"
                  onClick={handleNextStep}
                  className={`w-full py-4.5 px-6 rounded-full font-sans font-black text-xs tracking-widest uppercase text-center transition-all cursor-pointer flex items-center justify-center gap-1.5 ${
                    answers.howTrainsRunning
                      ? 'bg-[#FF5D22] text-white hover:bg-[#FF4A09]'
                      : 'bg-neutral-900 text-neutral-600 border border-neutral-850 cursor-not-allowed'
                  }`}
                  id="btn-next-step-4"
                >
                  PRÓXIMO <ChevronRight className="w-4 h-4 stroke-[3]" />
                </button>
              </div>
            </motion.div>
          )}

          {/* STEP 5: Voce ja consegue correr 5km direto sem caminhar ? */}
          {currentStep === 5 && (
            <motion.div
              key="step-5"
              initial={{ opacity: 0, scale: 0.98 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.98 }}
              transition={{ duration: 0.25 }}
              className="w-full flex flex-col space-y-6"
            >
              <div className="text-center md:text-left">
                {errorMsg && (
                  <div className="mb-4 bg-red-500/10 border border-red-500/20 text-red-400 p-3.5 rounded-lg text-xs md:text-sm flex items-center gap-2 font-mono">
                    <AlertCircle className="w-4 h-4 shrink-0 text-[#FF5D22]" />
                    <span>{errorMsg}</span>
                  </div>
                )}
                
                <h2 className="font-sans font-black text-2xl md:text-3xl text-white tracking-tight leading-tight text-center">
                  Você já consegue correr 5km direto sem caminhar?
                </h2>
                <p className="text-neutral-400 text-xs md:text-sm mt-3 text-center">
                  Indique a sua situação atual para calibrarmos os ritmos iniciais de trote e tiro.
                </p>
              </div>

              <div className="flex gap-4" id="run-5km-row">
                {['Sim', 'Ainda nao'].map((opt) => {
                  const isSelected = answers.canRun5km === opt;
                  return (
                    <button
                      key={opt}
                      onClick={() => {
                        setAnswers(prev => ({ ...prev, canRun5km: opt }));
                        setErrorMsg('');
                      }}
                      className={`flex-1 p-4 rounded-xl border text-center font-bold text-sm transition-all duration-150 cursor-pointer ${
                        isSelected 
                          ? 'border-[#FF5D22] bg-[#FF5D22]/10 text-white font-semibold' 
                          : 'border-neutral-800 bg-neutral-950/40 text-neutral-400 hover:border-neutral-700'
                      }`}
                    >
                      {opt === 'Sim' ? 'Sim' : 'Ainda não'}
                    </button>
                  );
                })}
              </div>

              {/* Underneath open on "Ainda nao" */}
              {answers.canRun5km === 'Ainda nao' && (
                <motion.div
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="p-5 bg-neutral-950/50 border border-neutral-900 rounded-2xl space-y-2 flex flex-col"
                  id="trot-minutes-dropdown"
                >
                  <label className="text-neutral-300 font-bold text-xs md:text-sm">
                    Por quantos minutos você sente que aguentaria trotar hoje, sem parar?
                  </label>
                  <div className="flex items-center gap-3">
                    <input
                      type="text"
                      placeholder="Ex: 15"
                      value={answers.jogTimeMinutes || ''}
                      onChange={(e) => {
                        const val = e.target.value.replace(/[^0-9]/g, '');
                        setErrorMsg('');
                        const parsedMins = parseInt(val, 10) || 0;
                        setAnswers(prev => ({
                          ...prev,
                          jogTimeMinutes: parsedMins
                        }));
                      }}
                      className="w-28 bg-neutral-900 border border-neutral-800 text-white rounded-lg p-3 text-center text-sm font-bold focus:outline-none focus:border-[#FF5D22]"
                      id="input-trot-time"
                    />
                    <span className="text-neutral-500 font-bold text-xs tracking-wider uppercase">minutos de trote</span>
                  </div>
                </motion.div>
              )}

              {/* ProgressBar buttons / Navigation */}
              <div className="flex items-center pt-4 border-t border-neutral-900/60" id="step-5-controls">
                <button
                  type="button"
                  onClick={handleNextStep}
                  className={`w-full py-4.5 px-6 rounded-full font-sans font-black text-xs tracking-widest uppercase text-center transition-all cursor-pointer flex items-center justify-center gap-1.5 ${
                    answers.canRun5km
                      ? 'bg-[#FF5D22] text-white hover:bg-[#FF4A09]'
                      : 'bg-neutral-900 text-neutral-600 border border-neutral-850 cursor-not-allowed'
                  }`}
                  id="btn-next-step-5"
                >
                  PRÓXIMO <ChevronRight className="w-4 h-4 stroke-[3]" />
                </button>
              </div>
            </motion.div>
          )}

          {/* STEP 6: BORA ESTIMAR OS SEUS RITMOS DE TREINO (Safari chase scenario) */}
          {currentStep === 6 && (
            <motion.div
              key="step-6"
              initial={{ opacity: 0, scale: 0.98 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.98 }}
              transition={{ duration: 0.25 }}
              className="w-full flex flex-col space-y-6 animate-fadeIn"
            >
              <div className="text-center md:text-left">
                {errorMsg && (
                  <div className="mb-4 bg-red-500/10 border border-red-500/20 text-red-100 p-3.5 rounded-lg text-xs md:text-sm flex items-center gap-2 font-mono">
                    <AlertCircle className="w-4 h-4 shrink-0 text-[#FF5D22]" />
                    <span>{errorMsg}</span>
                  </div>
                )}
                
                <h2 className="font-sans font-black text-2xl md:text-3xl text-white tracking-tight leading-tight">
                  Bora estimar os seus ritmos de treino?
                </h2>
                
                {/* Safari Narrative Box */}
                <div className="mt-4 p-4.5 bg-[#FF5D22]/5 border border-[#FF5D22]/15 rounded-2xl text-left text-xs md:text-sm text-neutral-300 leading-relaxed space-y-3">
                  <p>
                    🐆 <strong className="text-white font-black">Adivinha só o cenário:</strong> Imagine que você está viajando para um safari a passeio, e um leão faminto começou a te perseguir de repente!
                  </p>
                  <p>
                    Para você sobreviver e se salvar, precisará correr <strong className="text-white font-black">5 km</strong> o mais rápido possível até o jipe seguro. Com base no seu condicionamento hoje, em quanto tempo você acha que conseguiria completar essa distância?
                  </p>
                </div>
              </div>

              {/* Reference Distance Item */}
              <div className="p-4 bg-neutral-950/60 border border-neutral-900 rounded-2xl flex items-center justify-between">
                <div className="flex flex-col text-left">
                  <span className="text-[10px] text-neutral-500 uppercase font-bold tracking-wider">Distância de referência</span>
                  <span className="text-white font-black text-base flex items-center gap-1.5">5 km</span>
                </div>
                <div className="w-8 h-8 rounded-full bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center text-emerald-400">
                  <Check className="w-4.5 h-4.5 stroke-[3]" />
                </div>
              </div>

              {/* Best Time Selector (Minutes and Seconds) */}
              <div className="p-5 bg-neutral-950/60 border border-neutral-900 rounded-2xl flex flex-col space-y-4">
                <span className="text-neutral-300 font-extrabold text-xs block text-center uppercase tracking-wider font-mono">Seu melhor tempo estimado atualmente</span>
                
                <div className="flex justify-center items-center gap-8 py-2">
                  {/* Minutes control */}
                  <div className="flex flex-col items-center space-y-1">
                    <span className="text-[10px] font-mono font-bold text-neutral-500 uppercase tracking-widest">Minutos</span>
                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        onClick={() => {
                          setErrorMsg('');
                          const val = Math.max(10, (parseInt(answers.estimateMinutes || '35', 10) - 1));
                          setAnswers(prev => ({ ...prev, estimateMinutes: val.toString() }));
                        }}
                        className="w-10 h-10 rounded-xl bg-neutral-900 border border-neutral-800 text-neutral-300 hover:bg-neutral-800 hover:text-white flex items-center justify-center font-bold text-lg cursor-pointer"
                      >
                        -
                      </button>
                      <span className="text-3xl font-black text-[#FF5D22] w-14 text-center">
                        {parseInt(answers.estimateMinutes || '35', 10).toString().padStart(2, '0')}
                      </span>
                      <button
                        type="button"
                        onClick={() => {
                          setErrorMsg('');
                          const val = Math.min(90, (parseInt(answers.estimateMinutes || '35', 10) + 1));
                          setAnswers(prev => ({ ...prev, estimateMinutes: val.toString() }));
                        }}
                        className="w-10 h-10 rounded-xl bg-neutral-900 border border-neutral-800 text-neutral-300 hover:bg-neutral-800 hover:text-white flex items-center justify-center font-bold text-lg cursor-pointer"
                      >
                        +
                      </button>
                    </div>
                  </div>

                  <span className="text-neutral-700 font-black text-3xl mt-4">:</span>

                  {/* Seconds control */}
                  <div className="flex flex-col items-center space-y-1">
                    <span className="text-[10px] font-mono font-bold text-neutral-500 uppercase tracking-widest">Segundos</span>
                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        onClick={() => {
                          setErrorMsg('');
                          let curr = parseInt(answers.estimateSeconds || '0', 10) - 5;
                          if (curr < 0) curr = 55;
                          setAnswers(prev => ({ ...prev, estimateSeconds: curr.toString() }));
                        }}
                        className="w-10 h-10 rounded-xl bg-neutral-900 border border-neutral-800 text-neutral-300 hover:bg-neutral-800 hover:text-white flex items-center justify-center font-bold text-lg cursor-pointer"
                      >
                        -
                      </button>
                      <span className="text-3xl font-black text-neutral-300 w-14 text-center">
                        {parseInt(answers.estimateSeconds || '0', 10).toString().padStart(2, '0')}
                      </span>
                      <button
                        type="button"
                        onClick={() => {
                          setErrorMsg('');
                          let curr = parseInt(answers.estimateSeconds || '0', 10) + 5;
                          if (curr >= 60) curr = 0;
                          setAnswers(prev => ({ ...prev, estimateSeconds: curr.toString() }));
                        }}
                        className="w-10 h-10 rounded-xl bg-neutral-900 border border-neutral-800 text-neutral-300 hover:bg-neutral-800 hover:text-white flex items-center justify-center font-bold text-lg cursor-pointer"
                      >
                        +
                      </button>
                    </div>
                  </div>
                </div>
              </div>

              {/* Navigation button */}
              <div className="pt-4 border-t border-neutral-900/60 flex items-center justify-center w-full">
                <button
                  type="button"
                  onClick={handleNextStep}
                  className="w-full max-w-[280px] bg-[#FF5D22] hover:bg-[#FF4A09] text-white py-4 rounded-xl font-bold text-sm tracking-widest uppercase transition-all shadow-md flex items-center justify-center gap-1.5 cursor-pointer"
                  id="btn-next-step-6"
                >
                  Continuar <ChevronRight className="w-4 h-4 stroke-[3]" />
                </button>
              </div>
            </motion.div>
          )}

          {/* STEP 7: QUAL É O SEU NÍVEL NA CORRIDA */}
          {currentStep === 7 && (
            <motion.div
              key="step-7"
              initial={{ opacity: 0, scale: 0.98 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.98 }}
              transition={{ duration: 0.25 }}
              className="w-full flex flex-col space-y-6"
            >
              <div className="text-center md:text-left">
                {errorMsg && (
                  <div className="mb-4 bg-red-400/10 border border-red-500/20 text-red-450 p-3.5 rounded-lg text-xs md:text-sm flex items-center gap-2 font-mono">
                    <AlertCircle className="w-4 h-4 shrink-0 text-[#FF5D22]" />
                    <span>{errorMsg}</span>
                  </div>
                )}
                
                <h2 className="font-sans font-black text-2xl md:text-3xl text-white tracking-tight leading-tight">
                  Qual é o seu nível na corrida?
                </h2>
                <p className="text-neutral-400 text-xs md:text-sm mt-2">
                  Nos ajude a entender sua experiência para personalizar seu treino.
                </p>
              </div>

              {/* Levels Selection List */}
              <div className="flex flex-col space-y-3" id="q7-levels-wrapper">
                {[
                  { key: 'Iniciante', label: 'Iniciante', desc: 'Menos de 6 meses' },
                  { key: 'Intermediario', label: 'Intermediário', desc: '6 a 12 meses' },
                  { key: 'Avancado', label: 'Avançado', desc: '1 a 3 anos' },
                  { key: 'Elite', label: 'Elite', desc: 'Mais de 3 anos' }
                ].map((item) => {
                  const isSelected = answers.experienced === item.key;
                  return (
                    <button
                      key={item.key}
                      onClick={() => {
                        setAnswers(prev => ({ ...prev, experienced: item.key }));
                        setErrorMsg('');
                        setTimeout(() => setCurrentStep(8), 250);
                      }}
                      className={`text-left w-full p-4.5 rounded-xl border transition-all duration-200 cursor-pointer flex items-center justify-between gap-4 select-none ${
                        isSelected 
                          ? 'border-[#FF5D22] bg-[#FF5D22]/10 shadow-[0_0_15px_rgba(255,93,34,0.1)]' 
                          : 'border-neutral-800 bg-neutral-950/40 hover:bg-neutral-900/60 hover:border-neutral-700'
                      }`}
                    >
                      <div className="flex items-center gap-3.5">
                        <div className={`w-10 h-10 rounded-lg border flex items-center justify-center shrink-0 ${isSelected ? 'text-[#FF5D22] bg-[#FF5D22]/10 border-[#FF5D22]/20' : 'text-neutral-500 border-neutral-800'}`}>
                          <Award className="w-5 h-5" />
                        </div>
                        <div>
                          <h4 className="font-sans font-extrabold text-white text-sm tracking-tight">
                            {item.label}
                          </h4>
                          <p className="text-neutral-450 text-[11px] font-semibold mt-0.5">
                            {item.desc}
                          </p>
                        </div>
                      </div>
                      
                      <div className={`w-4.5 h-4.5 rounded-full border flex items-center justify-center shrink-0 ${
                        isSelected ? 'border-[#FF5D22] bg-[#FF5D22]' : 'border-neutral-700 bg-transparent'
                      }`}>
                        {isSelected && <Check className="w-3 h-3 stroke-[3] text-white" />}
                      </div>
                    </button>
                  );
                })}
              </div>
            </motion.div>
          )}

          {/* STEP 8: PARA QUAL DISTÂNCIA VOCÊ QUER TREINAR */}
          {currentStep === 8 && (
            <motion.div
              key="step-8"
              initial={{ opacity: 0, scale: 0.98 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.98 }}
              transition={{ duration: 0.25 }}
              className="w-full flex flex-col space-y-6"
            >
              <div className="text-center md:text-left">
                {errorMsg && (
                  <div className="mb-4 bg-red-400/10 border border-red-500/20 text-red-300 p-3.5 rounded-lg text-xs md:text-sm flex items-center gap-2 font-mono">
                    <AlertCircle className="w-4 h-4 shrink-0 text-[#FF5D22]" />
                    <span>{errorMsg}</span>
                  </div>
                )}
                
                <h2 className="font-sans font-black text-2xl md:text-3xl text-white tracking-tight leading-tight">
                  Para qual distância você quer treinar?
                </h2>
                <p className="text-neutral-400 text-xs md:text-sm mt-2">
                  Escolha os quilômetros que deseja percorrer de acordo com o seu objetivo atual.
                </p>
              </div>

              {/* Slider Ruler representation in KM */}
              <div className="p-5 bg-neutral-950/60 border border-neutral-900 rounded-3xl space-y-5 flex flex-col items-center">
                <span className="text-[10px] uppercase font-black text-neutral-500 tracking-wider">Toque para selecionar a distância alvo</span>
                
                <div className="flex flex-wrap justify-center gap-2 max-w-sm" id="dist-selection-box">
                  {[
                    '5km', '6km', '7km', '8km', '9km', '10km', '11km', '12km', '13km', '14km', '15km', '16km', '17km', '18km', '19km', '20km', '21.1km', '42km'
                  ].map((dStr) => {
                    const isSelected = answers.targetDistance === dStr;
                    return (
                      <button
                        key={dStr}
                        type="button"
                        onClick={() => {
                          setAnswers(prev => ({ 
                            ...prev, 
                            targetDistance: dStr,
                            hasCompletedHalfMarathon: dStr === '42km' ? prev.hasCompletedHalfMarathon || '' : '',
                            trained3xWeeklyCount: dStr === '42km' ? prev.trained3xWeeklyCount || '' : '',
                            freeFromInjuries: dStr === '42km' ? prev.freeFromInjuries || '' : ''
                          }));
                          setErrorMsg('');
                        }}
                        className={`px-3.5 py-2.5 rounded-xl text-xs font-black transition-all cursor-pointer select-none leading-none ${
                          isSelected 
                            ? 'bg-[#FF5D22] text-white font-extrabold shadow-[0_0_12px_rgba(255,93,34,0.3)]' 
                            : 'bg-neutral-900 text-neutral-400 border border-neutral-850 hover:bg-neutral-800'
                        }`}
                      >
                        {dStr === '21.1km' ? '21.1 Meia maratona' : dStr === '42km' ? '42km Maratona' : dStr}
                      </button>
                    );
                  })}
                </div>

                <div className="w-full bg-[#FF5D22]/5 border border-[#FF5D22]/15 py-4 rounded-xl flex flex-col items-center justify-center">
                  <span className="text-[10px] text-[#FF5D22] uppercase tracking-widest font-black leading-none font-mono">DISTÂNCIA ESCOLHIDA</span>
                  <span className="text-white font-black text-2xl mt-1.5" id="active-distance-val">
                    {answers.targetDistance === '21.1km' ? '21.1 km (Meia Maratona)' : answers.targetDistance === '42km' ? '42 km (Maratona)' : answers.targetDistance}
                  </span>
                </div>
              </div>

              {/* Marathon 42.2 Prerequisites check */}
              {answers.targetDistance === '42km' && (
                <motion.div
                  initial={{ opacity: 0, y: -8 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="p-5 bg-neutral-950 border border-[#FF5D22]/20 rounded-2.5xl flex flex-col space-y-4 text-left"
                  id="marathon-pre-reqs"
                >
                  <div className="flex items-center gap-2 text-[#FF5D22] border-b border-neutral-900 pb-2.5">
                    <AlertOctagon className="w-5 h-5 shrink-0" />
                    <span className="text-xs font-mono font-black tracking-wider uppercase">Pré-requisitos Obrigatórios (Maratona)</span>
                  </div>

                  <div className="space-y-3.5">
                    {/* Q1 */}
                    <div className="flex flex-col space-y-1.5">
                      <p className="text-neutral-300 text-xs font-bold leading-normal">
                        1- Você completou uma meia maratona nos últimos 6 meses?
                      </p>
                      <div className="flex gap-2">
                        {['Sim', 'Não'].map((opt) => (
                          <button
                            key={opt}
                            type="button"
                            onClick={() => {
                              setErrorMsg('');
                              setAnswers(prev => ({ ...prev, hasCompletedHalfMarathon: opt }));
                            }}
                            className={`flex-1 py-2 rounded-lg border text-xs font-bold transition-all cursor-pointer ${
                              answers.hasCompletedHalfMarathon === opt 
                                ? 'border-[#FF5D22] bg-[#FF5D22]/10 text-white font-black' 
                                : 'border-neutral-800 bg-neutral-900 text-neutral-450 hover:bg-neutral-850'
                            }`}
                          >
                            {opt}
                          </button>
                        ))}
                      </div>
                    </div>

                    {/* Q2 */}
                    <div className="flex flex-col space-y-1.5">
                      <p className="text-neutral-300 text-xs font-bold leading-normal">
                        2- Você treinou com constância mínima de 3x na semana nos últimos 3 meses?
                      </p>
                      <div className="flex gap-2">
                        {['Sim', 'Não'].map((opt) => (
                          <button
                            key={opt}
                            type="button"
                            onClick={() => {
                              setErrorMsg('');
                              setAnswers(prev => ({ ...prev, trained3xWeeklyCount: opt }));
                            }}
                            className={`flex-1 py-2 rounded-lg border text-xs font-bold transition-all cursor-pointer ${
                              answers.trained3xWeeklyCount === opt 
                                ? 'border-[#FF5D22] bg-[#FF5D22]/10 text-white font-black' 
                                : 'border-neutral-800 bg-neutral-900 text-neutral-450 hover:bg-neutral-850'
                            }`}
                          >
                            {opt}
                          </button>
                        ))}
                      </div>
                    </div>

                    {/* Q3 */}
                    <div className="flex flex-col space-y-1.5">
                      <p className="text-neutral-300 text-xs font-bold leading-normal">
                        3- Você está livre de lesões agudas ou crônicas nos últimos 3 meses e saudável agora?
                      </p>
                      <div className="flex gap-2">
                        {['Sim', 'Não'].map((opt) => (
                          <button
                            key={opt}
                            type="button"
                            onClick={() => {
                              setErrorMsg('');
                              setAnswers(prev => ({ ...prev, freeFromInjuries: opt }));
                            }}
                            className={`flex-1 py-2 rounded-lg border text-xs font-bold transition-all cursor-pointer ${
                              answers.freeFromInjuries === opt 
                                ? 'border-[#FF5D22] bg-[#FF5D22]/10 text-white font-black' 
                                : 'border-neutral-800 bg-neutral-900 text-neutral-450 hover:bg-neutral-850'
                            }`}
                          >
                            {opt}
                          </button>
                        ))}
                      </div>
                    </div>
                  </div>

                  {/* Red disclaimer if any answer is "Não" */}
                  {(answers.hasCompletedHalfMarathon === 'Não' || answers.trained3xWeeklyCount === 'Não' || answers.freeFromInjuries === 'Não') && (
                    <motion.div
                      initial={{ scale: 0.98, opacity: 0 }}
                      animate={{ scale: 1, opacity: 1 }}
                      className="p-3 bg-red-950/20 border border-red-500/25 rounded-xl text-red-400 font-bold text-[11px] leading-relaxed text-center"
                      id="marathon-restrictions-warning"
                    >
                      Para correr 42km com segurança e saúde, você precisa de uma base maior de experiência. Toque no campo acima e escolha uma distância menor ou igual a meia maratona 21.1km.
                    </motion.div>
                  )}
                </motion.div>
              )}

              {/* Next Step Controls */}
              <div className="pt-4 border-t border-neutral-900/60 flex items-center justify-center w-full">
                <button
                  type="button"
                  onClick={handleNextStep}
                  className={`w-full max-w-[280px] py-4 rounded-xl font-bold text-sm tracking-widest uppercase transition-all shadow-md flex items-center justify-center gap-1.5 cursor-pointer ${
                    (answers.targetDistance === '42km' && (answers.hasCompletedHalfMarathon === 'Não' || answers.trained3xWeeklyCount === 'Não' || answers.freeFromInjuries === 'Não'))
                      ? 'bg-neutral-900 text-neutral-600 border border-neutral-850 cursor-not-allowed'
                      : 'bg-[#FF5D22] text-white hover:bg-[#FF4A09]'
                  }`}
                  disabled={answers.targetDistance === '42km' && (answers.hasCompletedHalfMarathon === 'Não' || answers.trained3xWeeklyCount === 'Não' || answers.freeFromInjuries === 'Não')}
                  id="btn-next-step-8"
                >
                  Continuar <ChevronRight className="w-4 h-4 stroke-[3]" />
                </button>
              </div>
            </motion.div>
          )}

          {/* STEP 9: COMBINED WORKOUT FREQUENCY & TRAINING DAYS */}
          {currentStep === 9 && (
            <motion.div
              key="step-9"
              initial={{ opacity: 0, scale: 0.98 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.98 }}
              transition={{ duration: 0.25 }}
              className="w-full flex flex-col space-y-6"
            >
              <div className="text-center md:text-left">
                {errorMsg && (
                  <div className="mb-4 bg-red-400/10 border border-red-500/20 text-red-300 p-3.5 rounded-lg text-xs md:text-sm flex items-center gap-2 font-mono">
                    <AlertCircle className="w-4 h-4 shrink-0 text-[#FF5D22]" />
                    <span>{errorMsg}</span>
                  </div>
                )}
                
                <h2 className="font-sans font-black text-2xl md:text-3xl text-white tracking-tight leading-tight">
                  Sua rotina de treinos semanal
                </h2>
                <p className="text-neutral-400 text-xs md:text-sm mt-2">
                  Escolha a frequência e os dias da semana para correr.
                </p>
              </div>

              {/* Slider for workouts per week */}
              <div className="p-5 bg-neutral-950/60 border border-neutral-900 rounded-2xl flex flex-col space-y-4">
                <div className="flex justify-between items-center">
                  <span className="text-xs font-bold text-neutral-400 uppercase tracking-widest font-mono">Frequência Semanal</span>
                  <span className="text-[#FF5D22] font-black text-sm">{answers.weeklyWorkouts}</span>
                </div>
                
                {/* Horizontal custom selection or styled segmented buttons */}
                <div className="grid grid-cols-5 gap-1.5" id="workouts-freq-row">
                  {['2 treinos', '3 treinos', '4 treinos', '5 treinos', '6 treinos'].map((opt) => {
                    const labelStr = `${opt} por semana`;
                    const isSelected = answers.weeklyWorkouts === labelStr;
                    return (
                      <button
                        key={opt}
                        type="button"
                        onClick={() => {
                          setErrorMsg('');
                          setAnswers(prev => ({ 
                            ...prev, 
                            weeklyWorkouts: labelStr,
                            // Clear training days to require selection that matches
                            trainingDays: []
                          }));
                        }}
                        className={`py-2 px-1 rounded-xl text-[10px] font-black tracking-tight leading-tight text-center transition-all cursor-pointer ${
                          isSelected 
                            ? 'bg-[#FF5D22] text-white font-extrabold shadow-md' 
                            : 'bg-neutral-900 text-neutral-400 border border-neutral-850 hover:bg-neutral-800'
                        }`}
                      >
                        {opt.replace(' treinos', '')}x
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Weekly Days selection Grid */}
              <div className="p-5 bg-neutral-950/60 border border-neutral-900 rounded-2xl flex flex-col space-y-4">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold text-neutral-400 uppercase tracking-widest font-mono">Dias para Treinar</span>
                  <span className="text-neutral-500 font-mono text-[10px]">
                    Selecionados: {answers.trainingDays.length}
                  </span>
                </div>
                
                <div className="grid grid-cols-7 gap-1.5" id="weekly-days-grid">
                  {[
                    { key: 'SEG', label: 'Seg' },
                    { key: 'TER', label: 'Ter' },
                    { key: 'QUA', label: 'Qua' },
                    { key: 'QUI', label: 'Qui' },
                    { key: 'SEX', label: 'Sex' },
                    { key: 'SAB', label: 'Sab' },
                    { key: 'DOM', label: 'Dom' }
                  ].map((day) => {
                    const isSelected = answers.trainingDays.includes(day.key);
                    return (
                      <button
                        key={day.key}
                        type="button"
                        onClick={() => handleToggleMultiple(day.key)}
                        className={`py-3.5 rounded-xl text-center text-xs font-black transition-all cursor-pointer select-none ${
                          isSelected 
                            ? 'bg-[#FF5D22] text-white border border-[#FF5D22]' 
                            : 'bg-neutral-900 text-neutral-400 border border-neutral-850 hover:border-neutral-700'
                        }`}
                      >
                        <span className="block leading-none">{day.key}</span>
                        <span className="text-[7px] text-neutral-500 mt-1 block leading-none">{day.label}</span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Navigation progresses */}
              <div className="pt-4 border-t border-neutral-900/60 flex items-center justify-center w-full">
                <button
                  type="button"
                  onClick={handleNextStep}
                  className="w-full max-w-[280px] bg-[#FF5D22] hover:bg-[#FF4A09] text-white py-4 rounded-xl font-bold text-sm tracking-widest transition-all uppercase flex items-center justify-center gap-1.5 cursor-pointer shadow-md"
                  id="btn-next-step-9"
                >
                  Confirmar Rotina
                  <ChevronRight className="w-4 h-4 stroke-[3]" />
                </button>
              </div>
            </motion.div>
          )}

          {/* STEP 10: QUANDO PREFERE FAZER O TREINO LONGO */}
          {currentStep === 10 && (
            <motion.div
              key="step-10"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.2 }}
              className="w-full flex flex-col space-y-6"
            >
              <div className="text-center">
                {/* Active progress bars exactly as Image */}
                <div className="flex justify-center gap-1.5 mb-6">
                  <span className="w-8 h-1 bg-[#FF5D22] rounded-full"></span>
                  <span className="w-8 h-1 bg-[#FF5D22] rounded-full"></span>
                  <span className="w-8 h-1 bg-neutral-800 rounded-full"></span>
                </div>

                <h2 className="font-sans font-black text-xl md:text-2xl text-white tracking-tight leading-tight">
                  Quando prefere fazer o treino longo?
                </h2>
                <p className="text-neutral-400 text-xs md:text-sm mt-1.5">
                  O treino longo é o mais importante da semana
                </p>
              </div>

              {errorMsg && (
                <div className="bg-red-500/10 border border-red-500/20 text-red-500 p-3.5 rounded-xl text-xs md:text-sm flex items-center gap-2 font-mono">
                  <AlertCircle className="w-4 h-4 shrink-0 text-[#FF5D22]" />
                  <span>{errorMsg}</span>
                </div>
              )}

              {/* Dynamic day badges horizontal selector with central animation container */}
              <div className="bg-neutral-950/40 border border-neutral-900 rounded-3xl p-6.5 flex flex-col items-center space-y-6" id="longrun-selector-card">
                
                {/* Horizontal row of day options */}
                <div className="flex flex-wrap items-center justify-center gap-4.5 w-full">
                  {(() => {
                    const weekdayOrder = ['DOM', 'SEG', 'TER', 'QUA', 'QUI', 'SEX', 'SAB'];
                    const baseDays = answers.trainingDays.length > 0 ? answers.trainingDays : ['SEG', 'QUA', 'SEX', 'DOM'];
                    return [...baseDays].sort((a, b) => weekdayOrder.indexOf(a) - weekdayOrder.indexOf(b));
                  })().map((dayId) => {
                    const isSelected = answers.longRunDay === dayId;
                    return (
                      <button
                        key={dayId}
                        type="button"
                        onClick={() => {
                          setErrorMsg('');
                          handleCustomChange('longRunDay', dayId);
                        }}
                        className="group cursor-pointer flex flex-col items-center space-y-2"
                      >
                        <span className={`text-[11px] font-extrabold font-mono tracking-wider transition-colors ${isSelected ? 'text-[#FF5D22]' : 'text-neutral-400'}`}>
                          {dayId}
                        </span>
                        
                        {/* Interactive Circle representing the radio button in image 2 */}
                        <div className={`w-12 h-12 rounded-full border-2 flex items-center justify-center transition-all duration-200 ${
                          isSelected 
                            ? 'border-[#FF5D22] bg-[#FF5D22]/10 scale-105 shadow-[0_0_15px_rgba(255,93,34,0.25)]' 
                            : 'border-neutral-700 bg-transparent hover:border-neutral-500'
                        }`}>
                          {isSelected ? (
                            <div className="w-8 h-8 rounded-full bg-[#FF5D22] flex items-center justify-center animate-pulse shadow-[0_4px_12px_rgba(255,93,34,0.5)]" id={`running-athlete-dot-${dayId}`}>
                              <svg className="w-5 h-5 text-white animate-bounce" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                                <circle cx="18" cy="4" r="1" />
                                <path d="M14 7h-1.5L9 10.5 6 13" />
                                <path d="M9.5 9l-1 5-3.5 2.5" />
                                <path d="M12 11.5l2 3h3" />
                                <path d="M13 16l1.5 4H17" />
                              </svg>
                            </div>
                          ) : (
                            <div className="w-5.5 h-5.5 rounded-full bg-transparent group-hover:bg-neutral-800 transition-all duration-200" />
                          )}
                        </div>
                      </button>
                    );
                  })}
                </div>

                {/* Highly styled visual running athlete icon brand container */}
                <div className="w-full bg-[#FF5D22]/5 border border-[#FF5D22]/10 py-10 rounded-2xl flex items-center justify-center relative overflow-hidden" id="athlete-illustrator">
                  <div className="absolute inset-0 bg-radial-at-c from-[#FF5D22]/5 to-transparent pointer-events-none" />
                  
                  {/* Hexagonal/Circular Orange Badge with Running Runner Icon */}
                  <div className="w-20 h-20 rounded-full bg-[#FF5D22] flex items-center justify-center shadow-[0_8px_24px_rgba(255,93,34,0.3)] animate-pulse" id="runner-badge">
                    <svg className="w-10 h-10 text-white fill-current" viewBox="0 0 24 24">
                      <path d="M13.49 5.24c.7 0 1.25-.56 1.25-1.25s-.56-1.25-1.25-1.25-1.25.56-1.25 1.25.55 1.25 1.25 1.25zM20.3 7.97l-3.23-1.63c-.4-.2-.84-.23-1.25-.13l-1.92.51 1.05 1.45c.18.25.46.43.78.51l2.57.65c.61.16 1.24-.2 1.4-1.81.08-.28-.02-.57-.2-.79c-.18-.21-.44-.31-.7-.31zm-6.16.89l-1.57-2.18c-.37-.5-1-.77-1.61-.69l-3.32.48c-.62.09-1.05.65-.96 1.27s.65 1.05 1.27.96l2.13-.31-.76 2.21-1.92-.51c-.61-.17-1.24.2-1.4.81s.2 1.24.81 1.4l2.58.69c.5.13.98-.1 1.25-.5l1.69-2.5 1.44 1.99c.14.19.19.43.14.66l-.7 3.32c-.13.61.27 1.2.88 1.33s1.2-.27 1.33-.88l.88-4.14c.12-.55-.1-1.11-.53-1.46zm-2.11 5.92l-1.66-1.44-.92 2.68c-.2.59.12 1.24.71 1.44s1.24-.12 1.44-.71l.43-1.97z"/>
                    </svg>
                  </div>
                </div>

              </div>

              {/* Action row standard navigators */}
              <div className="pt-4 flex items-center justify-center w-full">
                <button
                  type="button"
                  onClick={handleNextStep}
                  className="w-full bg-[#FF5D22] hover:bg-[#FF4A09] text-white py-4 rounded-xl font-bold text-sm tracking-widest transition-all shadow-md uppercase flex items-center justify-center gap-1 cursor-pointer"
                  id="btn-next-step-10"
                >
                  PRÓXIMO <ChevronRight className="w-4 h-4 stroke-[3]" />
                </button>
              </div>
            </motion.div>
          )}

          {/* STEP 11: QUANDO COMEÇAR A TREINAR */}
          {currentStep === 11 && (
            <motion.div
              key="step-11"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.2 }}
              className="w-full flex flex-col space-y-6"
            >
              <div className="text-center md:text-left">
                {errorMsg && (
                  <div className="mb-4 bg-red-500/10 border border-red-500/20 text-red-500 p-3.5 rounded-lg text-xs md:text-sm flex items-center gap-2 font-mono">
                    <AlertCircle className="w-4 h-4 shrink-0 text-[#FF5D22]" />
                    <span>{errorMsg}</span>
                  </div>
                )}
                <h2 className="font-sans font-black text-xl md:text-2xl text-white tracking-tight leading-tight">
                  Quando você pode começar a treinar?
                </h2>
                <p className="text-neutral-400 text-xs md:text-sm mt-2">
                  Selecione sua data preferencial para estarmos ativando sua planilha.
                </p>
              </div>

              <div className="w-full max-w-md mx-auto">
                <CustomCalendar
                  selectedDate={answers.startDate}
                  onDateSelect={(dateStr) => {
                    setErrorMsg('');
                    setAnswers(prev => ({ ...prev, startDate: dateStr }));
                    setIsStartDateTopaChallenge(false);
                  }}
                  isTopaChallenge={isStartDateTopaChallenge}
                  setIsTopaChallenge={setIsStartDateTopaChallenge}
                  todayDateStr="2026-06-15"
                  showCloseWarning={false}
                />
              </div>

              <div className="pt-4 border-t border-neutral-900/60 flex items-center justify-center w-full">
                <button
                  type="button"
                  onClick={handleNextStep}
                  className="w-full max-w-[280px] bg-[#FF5D22] hover:bg-[#FF4A09] text-white py-4 rounded-xl font-bold text-sm tracking-widest transition-all shadow-md uppercase flex items-center justify-center gap-1 cursor-pointer"
                  id="btn-next-step-11"
                >
                  PRÓXIMO <ChevronRight className="w-4 h-4 stroke-[3]" />
                </button>
              </div>
            </motion.div>
          )}

          {/* STEP 12: CORRER SEUS [KM] EM ALGUMA DATA ESPECIFICA? */}
          {currentStep === 12 && (
            <motion.div
              key="step-12"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.2 }}
              className="w-full flex flex-col space-y-6"
            >
              <div className="text-center md:text-left">
                {errorMsg && (
                  <div className="mb-4 bg-red-500/10 border border-red-500/20 text-red-500 p-3.5 rounded-lg text-xs md:text-sm flex items-center gap-2 font-mono">
                    <AlertCircle className="w-4 h-4 shrink-0 text-[#FF5D22]" />
                    <span>{errorMsg}</span>
                  </div>
                )}
                <h2 className="font-sans font-black text-xl md:text-2xl text-white tracking-tight leading-tight">
                  Você quer correr seus <span className="text-[#FF5D22] underline decoration-wavy underline-offset-4">{answers.targetDistance}</span> em alguma data específica?
                </h2>
              </div>

              {/* Yes, No Picker Buttons */}
              <div className="grid grid-cols-2 gap-4" id="target-spec-row">
                {['Sim', 'Não'].map((opt) => {
                  const isSelected = answers.hasSpecificDate === opt;
                  return (
                    <button
                      key={opt}
                      onClick={() => {
                        setAnswers(prev => ({ 
                          ...prev, 
                          hasSpecificDate: opt,
                          specificDate: ''
                        }));
                        setErrorMsg('');
                        setIsTopaCloseChallenge(false);
                      }}
                      className={`p-4 rounded-xl border text-center font-bold text-base transition-all duration-150 cursor-pointer ${
                        isSelected 
                          ? 'border-[#FF5D22] bg-[#FF5D22]/10 text-white font-semibold' 
                          : 'border-neutral-800 bg-neutral-950/40 text-neutral-400 hover:border-neutral-700'
                      }`}
                    >
                      {opt}
                    </button>
                  );
                })}
              </div>

              {/* Conditional Calendar Opens inside "Sim" */}
              {answers.hasSpecificDate === 'Sim' && (
                <div className="space-y-4" id="specific-date-subform">
                  <CustomCalendar
                    selectedDate={answers.specificDate}
                    onDateSelect={(dateStr) => {
                      setErrorMsg('');
                      setAnswers(prev => ({ ...prev, specificDate: dateStr }));
                      setIsTopaCloseChallenge(false);
                    }}
                    isTopaChallenge={isTopaCloseChallenge}
                    setIsTopaChallenge={setIsTopaCloseChallenge}
                    todayDateStr="2026-06-15"
                  />

                  {/* New Disclaimer right after the calendar in smaller letters */}
                  <p className="text-neutral-500 text-[10px] sm:text-[11px] leading-relaxed mt-1 text-left italic px-1 select-none">
                    *6 meses (24 semanas) é a duração máxima de um ciclo de treinamento de corrida. Se o seu objetivo estiver mais distante, comece com uma meta intermediária e, quando faltar 6 meses para o alvo principal, inicie o ciclo específico para ele direto no app da Korah.
                  </p>

                  {/* Far Date Disclaimer rendering only if selected date is set and is NOT close */}
                  {answers.specificDate && !isCloseDate(answers.specificDate) && (
                    <div className="bg-neutral-950 p-4 rounded-xl border border-neutral-900 select-none" id="far-disclaimer">
                      <p className="text-neutral-400 text-[11px] leading-relaxed">
                        <strong className="text-neutral-300">(*) Observação importante: </strong>
                         6 meses (24 semanas) é a duração máxima de um ciclo de treinamento de corrida. Se o seu objetivo estiver mais distante, comece com uma meta intermediária e, quando faltar 6 meses para o alvo principal, inicie o ciclo específico para ele direto pelo app.
                      </p>
                    </div>
                  )}
                </div>
              )}

              {/* Navigation progresses */}
              <div className="pt-4 border-t border-neutral-900/60 flex items-center justify-center w-full">
                <button
                  type="button"
                  onClick={handleNextStep}
                  className="w-full max-w-[280px] bg-[#FF5D22] hover:bg-[#FF4A09] text-white py-4 rounded-xl font-bold text-sm transition-all flex items-center justify-center gap-1.5 cursor-pointer shadow-md uppercase"
                  id="btn-next-step-12"
                >
                  PRÓXIMO
                  <ChevronRight className="w-4 h-4 stroke-[3]" />
                </button>
              </div>
            </motion.div>
          )}

          {/* STEP 13: NEW VIDEO HIGHLIGHT */}
          {currentStep === 13 && (
            <motion.div
              key="step-13"
              initial={{ opacity: 0, scale: 0.98 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 1.02 }}
              transition={{ duration: 0.25 }}
              className="w-full flex flex-col space-y-6"
            >
              <div className="text-center md:text-left space-y-3">
                {errorMsg && (
                  <div className="mb-4 bg-red-500/10 border border-red-500/20 text-red-500 p-3.5 rounded-lg text-xs md:text-sm flex items-center gap-2 font-mono">
                    <AlertCircle className="w-4 h-4 shrink-0 text-[#FF5D22]" />
                    <span>{errorMsg}</span>
                  </div>
                )}

                {/* Main Black & Orange Styled Title Layout (Exactly matching photo example) */}
                <div className="bg-black/80 border border-neutral-900 px-6 py-8 rounded-2xl text-center space-y-3 shadow-2xl">
                  <h2 className="font-sans font-black text-xl md:text-2.5xl tracking-tight leading-tight">
                    <span className="text-white block font-semibold">Quem evolui na corrida não treina mais.</span>
                    <span className="text-[#FF5D22] block font-extrabold mt-1.5">Treina com estratégia.</span>
                  </h2>
                  <p className="text-neutral-405 text-xs md:text-sm font-medium">
                    Veja quem já está evoluindo com a Korah.
                  </p>
                </div>
              </div>

              {/* Tynk Video Wrapper (Elegant 9:16 portrait mockup style container) */}
              <div className="relative w-full aspect-[9/16] max-w-xs md:max-w-[340px] mx-auto rounded-3xl overflow-hidden border-2 border-neutral-800 bg-black shadow-2xl flex items-center justify-center">
                <iframe 
                  src="https://play.tynk.ai/p/c4c89e04-6a6a-4d1d-a414-c88214fe2f4d" 
                  className="absolute inset-0 w-full h-full"
                  allow="autoplay; fullscreen; picture-in-picture" 
                  allowFullScreen
                  title="Depoimento Korah"
                />
              </div>

              {/* Navigation progresses */}
              <div className="pt-4 border-t border-neutral-900/60 flex items-center justify-center w-full">
                <button
                  type="button"
                  onClick={handleNextStep}
                  className="w-full max-w-[280px] bg-[#FF5D22] hover:bg-[#FF4A09] text-white py-4 rounded-xl font-bold text-sm tracking-widest transition-all shadow-md uppercase flex items-center justify-center gap-1 cursor-pointer"
                  id="btn-next-step-13-video"
                >
                  PRÓXIMO <ChevronRight className="w-4 h-4 stroke-[3]" />
                </button>
              </div>
            </motion.div>
          )}

          {/* STEP 14: CLASSIFIQUE A QUALIDADE DO SEU SONO */}
          {currentStep === 14 && (
            <motion.div
              key="step-14"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.2 }}
              className="w-full flex flex-col space-y-6 animate-fadeIn"
            >
              <div className="text-center md:text-left space-y-1">
                <h2 className="font-sans font-black text-xl md:text-2xl text-white tracking-tight leading-tight">
                  Classifique a qualidade do seu sono
                </h2>
                <p className="text-neutral-400 text-xs md:text-sm">
                  O sono é fundamental para a recuperação muscular e evolução na corrida.
                </p>
              </div>

              {/* Display Error Message if any */}
              {errorMsg && (
                <div className="bg-red-500/10 border border-red-500/20 text-red-500 p-3.5 rounded-lg text-xs md:text-sm flex items-center gap-2 font-mono">
                  <AlertCircle className="w-4 h-4 shrink-0 text-[#FF5D22]" />
                  <span>{errorMsg}</span>
                </div>
              )}

              {/* Modern Ruler Slider Container */}
              <div className="bg-neutral-950 border border-neutral-900 rounded-2xl p-6 shadow-xl space-y-4">
                <RulerPicker
                  label="Qualidade do Sono"
                  value={answers.sleepQuality ?? 7}
                  min={0}
                  max={10}
                  onChange={(val) => handleCustomChange('sleepQuality', val)}
                  unit="/10"
                  type="sleep"
                />

                {/* Subtext description depending on rating */}
                <div className="bg-neutral-900/40 border border-neutral-850 p-4 rounded-xl text-center">
                  <span className="text-xs font-mono font-bold text-[#FF5D22] uppercase tracking-wider block mb-1">
                    {answers.sleepQuality !== undefined && answers.sleepQuality >= 8 
                      ? 'Excelente' 
                      : answers.sleepQuality !== undefined && answers.sleepQuality >= 5 
                        ? 'Moderado' 
                        : 'Precisa de Atenção'}
                  </span>
                  <p className="text-neutral-400 text-[11px] leading-relaxed">
                    {answers.sleepQuality !== undefined && answers.sleepQuality >= 8 
                      ? 'Sua recuperação muscular está excelente! Isso ajudará na evolução de volume e paces.' 
                      : answers.sleepQuality !== undefined && answers.sleepQuality >= 5 
                        ? 'Seu sono está na média. Pequenos ajustes na rotina noturna podem potencializar seus treinos.' 
                        : 'Qualidade de sono baixa detectada. Nossa IA e treinadores vão dosar o estresse semanal para evitar lesões.'}
                  </p>
                </div>
              </div>

              {/* Progress standard navigator */}
              <div className="pt-4 border-t border-neutral-900/60 flex items-center justify-center w-full">
                <button
                  type="button"
                  onClick={handleNextStep}
                  className="w-full max-w-[280px] bg-[#FF5D22] hover:bg-[#FF4A09] text-white py-4 rounded-xl font-bold text-sm transition-all flex items-center justify-center gap-1.5 cursor-pointer shadow-md uppercase"
                  id="btn-next-step-14"
                >
                  Prosseguir Cadastro
                  <ChevronRight className="w-4 h-4 stroke-[3]" />
                </button>
              </div>
            </motion.div>
          )}

          {/* STEP 15: CALCULANDO RITMOS - ESTIMATE DISTANCE & TIME FIELD */}
          {currentStep === 15 && (
            <motion.div
              key="step-15"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.2 }}
              className="w-full flex flex-col space-y-6"
            >
              <div className="text-center md:text-left">
                {errorMsg && (
                  <div className="mb-4 bg-red-500/10 border border-red-500/20 text-red-500 p-3.5 rounded-lg text-xs md:text-sm flex items-center gap-2 font-mono">
                    <AlertCircle className="w-4 h-4 shrink-0 text-[#FF5D22]" />
                    <span>{errorMsg}</span>
                  </div>
                )}
                <h2 className="font-sans font-black text-xl md:text-2xl text-white tracking-tight leading-tight">
                  Calculando Ritmos
                </h2>
                <p className="text-neutral-400 text-xs md:text-sm mt-3 leading-relaxed">
                  Escolha uma das distâncias abaixo e estime o melhor (menor) tempo que você conseguiria correr ela hoje, com o seu condicionamento físico atual. Usaremos essa resposta para calcular seu nível de ritmo e periodização.
                </p>
              </div>

              {/* 1. Distance select buttons inside calculations */}
              <div className="grid grid-cols-5 gap-2" id="calc-dist-row">
                {['3km', '5km', '10km', '21km', '42km'].map((opt) => {
                  const isSelected = answers.currentEstimateDistance === opt;
                  return (
                    <button
                      key={opt}
                      type="button"
                      onClick={() => {
                        setErrorMsg('');
                        setAnswers(prev => ({
                          ...prev,
                          currentEstimateDistance: opt,
                          dontKnowEstimate: false
                        }));
                      }}
                      className={`py-3.5 rounded-xl border text-center transition-all cursor-pointer font-bold text-xs ${
                        isSelected 
                          ? 'border-[#FF5D22] bg-[#FF5D22]/10 text-white' 
                          : 'border-neutral-800 bg-neutral-950/40 text-neutral-400 hover:border-neutral-700'
                      }`}
                    >
                      {opt}
                    </button>
                  );
                })}
              </div>

              {/* Option to bypass estimate if they don't know */}
              <button
                type="button"
                onClick={() => {
                  setErrorMsg('');
                  setAnswers(prev => {
                    const nextVal = !prev.dontKnowEstimate;
                    return {
                      ...prev,
                      dontKnowEstimate: nextVal,
                      currentEstimateDistance: nextVal ? '' : prev.currentEstimateDistance
                    };
                  });
                }}
                className={`p-4 rounded-xl border text-left transition-all duration-200 cursor-pointer flex items-center justify-between group ${
                  answers.dontKnowEstimate 
                    ? 'border-[#FF5D22] bg-[#FF5D22]/10 text-white' 
                    : 'border-neutral-850 bg-neutral-950/40 text-neutral-400 hover:border-neutral-800'
                }`}
                id="dont-know-estimate-btn"
              >
                <div className="flex items-center gap-3">
                  <HelpCircle className={`w-5 h-5 shrink-0 transition-colors ${answers.dontKnowEstimate ? 'text-[#FF5D22]' : 'text-neutral-500 group-hover:text-neutral-400'}`} />
                  <div className="flex flex-col">
                    <span className={`text-sm font-extrabold ${answers.dontKnowEstimate ? 'text-[#FF5D22]' : 'text-white'}`}>Não sei minha estimativa de tempo</span>
                    <span className="text-[11px] text-neutral-450">Fazer rodagens de teste para calibrar no início</span>
                  </div>
                </div>
                
                {/* Checkbox circle indicator */}
                <div className={`w-4.5 h-4.5 rounded-full border flex items-center justify-center transition-all ${
                  answers.dontKnowEstimate ? 'border-[#FF5D22] bg-[#FF5D22]' : 'border-neutral-700 bg-transparent group-hover:border-[#FF5D22]/50'
                }`}>
                  {answers.dontKnowEstimate && <Check className="w-3 h-3 stroke-[3] text-white" />}
                </div>
              </button>

              {/* 2. Numeric inputs side-by-side for Hours (Hr), Minutes (Min), Seconds (Seg) */}
              {!answers.dontKnowEstimate && (
                <div className="p-5 bg-neutral-950/60 border border-neutral-900 rounded-2xl space-y-3" id="calc-times-form">
                  <span className="text-neutral-300 font-bold text-xs md:text-sm block">Seu melhor tempo estimado hoje em (Hr:min:Seg):</span>
                  
                  <div className="grid grid-cols-3 gap-3">
                    <div className="space-y-1">
                      <span className="text-[10px] font-mono font-bold text-neutral-500 uppercase tracking-widest text-center block">Horas</span>
                      <input
                        type="number"
                        placeholder="00"
                        min="0"
                        max="23"
                        value={answers.estimateHours}
                        onChange={(e) => {
                          setErrorMsg('');
                          setAnswers(prev => ({ ...prev, estimateHours: e.target.value }));
                        }}
                        className="w-full bg-neutral-900 border border-neutral-800 focus:border-[#FF5D22] text-white rounded-lg p-3 text-center text-sm font-bold focus:outline-none"
                        id="input-estimate-hours"
                      />
                    </div>

                    <div className="space-y-1">
                      <span className="text-[10px] font-mono font-bold text-neutral-500 uppercase tracking-widest text-center block">Minutos</span>
                      <input
                        type="number"
                        placeholder="30"
                        min="0"
                        max="59"
                        value={answers.estimateMinutes}
                        onChange={(e) => {
                          setErrorMsg('');
                          setAnswers(prev => ({ ...prev, estimateMinutes: e.target.value }));
                        }}
                        className="w-full bg-neutral-900 border border-neutral-800 focus:border-[#FF5D22] text-white rounded-lg p-3 text-center text-sm font-bold focus:outline-none"
                        id="input-estimate-minutes"
                      />
                    </div>

                    <div className="space-y-1">
                      <span className="text-[10px] font-mono font-bold text-neutral-500 uppercase tracking-widest text-center block">Segundos</span>
                      <input
                        type="number"
                        placeholder="00"
                        min="0"
                        max="59"
                        value={answers.estimateSeconds}
                        onChange={(e) => {
                          setErrorMsg('');
                          setAnswers(prev => ({ ...prev, estimateSeconds: e.target.value }));
                        }}
                        className="w-full bg-neutral-900 border border-neutral-800 focus:border-[#FF5D22] text-white rounded-lg p-3 text-center text-sm font-bold focus:outline-none"
                        id="input-estimate-seconds"
                      />
                    </div>
                  </div>
                </div>
              )}

              {/* Progress standard navigator */}
              <div className="pt-4 border-t border-neutral-900/60 flex items-center justify-center w-full">
                <button
                  type="button"
                  onClick={handleNextStep}
                  className="w-full max-w-[280px] bg-[#FF5D22] hover:bg-[#FF4A09] text-white py-4 rounded-xl font-bold text-sm transition-all flex items-center justify-center gap-1.5 cursor-pointer shadow-md"
                  id="btn-next-step-14"
                >
                  Prosseguir Cadastro
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            </motion.div>
          )}

          {/* STEP 16: REDUZA SEU PACE (NEW INTERACTIVE PROGRESSIVE CURVE GRAPHIC) */}
          {currentStep === 16 && (
            <motion.div
              key="step-16"
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 1.04 }}
              transition={{ duration: 0.25 }}
              className="w-full animate-fadeIn"
            >
              <div className="bg-neutral-950 border border-[#FF5D22]/25 rounded-3xl p-6.5 text-center shadow-[0_12px_40px_-10px_rgba(255,93,34,0.15)] text-white w-full space-y-6" id="pace-reduction-card">
                
                <div className="space-y-1">
                  <div className="flex justify-center mb-1 text-[11px] font-extrabold text-[#FF5D22] tracking-widest uppercase font-mono">
                    Sua Evolução na corrida
                  </div>
                  <h2 className="font-sans font-black text-xl md:text-2xl text-white tracking-tight leading-tight">
                    Reduza seu pace
                  </h2>
                  <p className="text-neutral-300 text-xs md:text-sm px-2 text-center leading-relaxed">
                    Milhares de corredores já transformaram rotinas parecidas com a sua em histórias de sucesso. Você está no caminho certo. Com a <span className="text-[#FF5D22] font-extrabold">Korah</span> você vai evoluir!
                  </p>
                </div>

                {/* Highly aligned custom SVG smooth Bezier Area Chart with dynamic values and glowing tooltips */}
                <div className="relative w-full h-[230px] bg-neutral-900/40 border border-[#FF5D22]/15 rounded-2xl overflow-hidden" id="pace-area-graph">
                  {/* Subtle Y Axis Grid lines */}
                  <div className="absolute inset-0 flex flex-col justify-between py-10 px-4 opacity-15 pointer-events-none">
                    <div className="border-t border-neutral-800 w-full"></div>
                    <div className="border-t border-neutral-800 w-full"></div>
                    <div className="border-t border-neutral-800 w-full"></div>
                  </div>

                  <div className="relative w-full h-full p-4">
                    {(() => {
                      const currentCleaned = getAthleteCurrentPaceStr().replace('/km', ''); 
                      const targetCleaned = getAthleteTargetPaceStr().replace('/km', ''); 
                      
                      const [currMin, currSec] = currentCleaned.split(':').map(Number);
                      const [targMin, targSec] = targetCleaned.split(':').map(Number);
                      
                      const currTotalSec = (currMin * 60) + (currSec || 0);
                      const targTotalSec = (targMin * 60) + (targSec || 0);
                      
                      const formatSecsToPace = (totalSecs: number) => {
                        const min = Math.floor(totalSecs / 60);
                        const sec = Math.round(totalSecs % 60);
                        return `${min}:${sec < 10 ? '0' + sec : sec}/km`;
                      };
                      
                      const m1 = getAthleteCurrentPaceStr();
                      const m2 = formatSecsToPace(currTotalSec - ((currTotalSec - targTotalSec) * 0.33));
                      const m3 = formatSecsToPace(currTotalSec - ((currTotalSec - targTotalSec) * 0.66));
                      const m4 = getAthleteTargetPaceStr();

                      return (
                        <>
                          <svg className="w-full h-full" viewBox="0 0 380 160" preserveAspectRatio="none">
                            <defs>
                              <linearGradient id="chartGrad" x1="0" y1="0" x2="0" y2="1">
                                <stop offset="0%" stopColor="#FF5D22" stopOpacity={0.4} />
                                <stop offset="100%" stopColor="#FF5D22" stopOpacity="0.0" />
                              </linearGradient>
                              <clipPath id="chartClip">
                                <motion.rect
                                  x="0"
                                  y="0"
                                  height="160"
                                  initial={{ width: 0 }}
                                  animate={{ width: 380 }}
                                  transition={{ duration: 2.5, ease: "easeOut" }}
                                />
                              </clipPath>
                            </defs>

                            {/* Gradient Area Path flowing downwards (Y coord increases as pace goes down) - clipped */}
                            <path
                              d="M 30 35 C 130 50, 160 80, 205 95 C 250 95, 290 115, 350 130 L 350 155 L 30 155 Z"
                              fill="url(#chartGrad)"
                              stroke="none"
                              clipPath="url(#chartClip)"
                            />

                            {/* Glowing Stroke Curve Line - clipped */}
                            <path
                              d="M 30 35 C 130 50, 160 80, 205 95 C 250 95, 290 115, 350 130"
                              fill="none"
                              stroke="#FF5D22"
                              strokeWidth="5"
                              strokeLinecap="round"
                              clipPath="url(#chartClip)"
                            />
                          </svg>

                          {/* Perfect, crisp, non-deformed HTML dots with beautiful glows with clip-path-like reveal delays */}
                          <div className="absolute inset-x-4 inset-y-4 pointer-events-none">
                            {/* Dot 1 */}
                            <motion.div 
                              initial={{ scale: 0, opacity: 0 }}
                              animate={{ scale: 1, opacity: 1 }}
                              transition={{ delay: 0.2, type: 'spring', stiffness: 200 }}
                              className="absolute w-3.5 h-3.5 bg-white border-[3px] border-[#FF5D22] rounded-full shadow-[0_0_10px_rgba(255,93,34,0.9)] -translate-x-1/2 -translate-y-1/2 flex items-center justify-center"
                              style={{ left: '7.89%', top: '21.88%' }}
                            >
                              <span className="absolute -inset-1.5 rounded-full bg-[#FF5D22]/30 animate-ping" />
                            </motion.div>

                            {/* Dot 2 */}
                            <motion.div 
                              initial={{ scale: 0, opacity: 0 }}
                              animate={{ scale: 1, opacity: 1 }}
                              transition={{ delay: 1.0, type: 'spring', stiffness: 200 }}
                              className="absolute w-3 h-3 bg-white border-[2.5px] border-[#FF5D22] rounded-full shadow-[0_0_6px_rgba(255,93,34,0.4)] -translate-x-1/2 -translate-y-1/2"
                              style={{ left: '36.84%', top: '43.75%' }}
                            />

                            {/* Dot 3 */}
                            <motion.div 
                              initial={{ scale: 0, opacity: 0 }}
                              animate={{ scale: 1, opacity: 1 }}
                              transition={{ delay: 1.8, type: 'spring', stiffness: 200 }}
                              className="absolute w-3 h-3 bg-white border-[2.5px] border-[#FF5D22] rounded-full shadow-[0_0_6px_rgba(255,93,34,0.4)] -translate-x-1/2 -translate-y-1/2"
                              style={{ left: '65.79%', top: '62.5%' }}
                            />

                            {/* Dot 4 */}
                            <motion.div 
                              initial={{ scale: 0, opacity: 0 }}
                              animate={{ scale: 1, opacity: 1 }}
                              transition={{ delay: 2.4, type: 'spring', stiffness: 200 }}
                              className="absolute w-4 h-4 bg-white border-[3.5px] border-[#FF2E00] rounded-full shadow-[0_0_14px_rgba(255,46,0,1)] -translate-x-1/2 -translate-y-1/2 flex items-center justify-center"
                              style={{ left: '92.11%', top: '81.25%', transformOrigin: 'center' }}
                            >
                              <span className="absolute -inset-2 rounded-full bg-[#FF2E00]/40 animate-ping" />
                            </motion.div>
                          </div>

                          {/* Text Indicators above dots showing month pace numbers with delayed fades */}
                          <div className="absolute inset-x-4 inset-y-4 pointer-events-none">
                            <motion.div 
                              initial={{ opacity: 0, scale: 0.9, y: 5 }}
                              animate={{ opacity: 1, scale: 1, y: 0 }}
                              transition={{ delay: 0.2, duration: 0.4 }}
                              className="absolute text-white bg-[#FF5D22] text-[10px] font-mono font-bold px-2 py-0.5 rounded shadow-lg -translate-x-1/2 -translate-y-full mt-[-10px] whitespace-nowrap z-10"
                              style={{ left: '7.89%', top: '21.88%' }}
                            >
                              {m1}
                              <div className="absolute left-1/2 bottom-0 w-1.5 h-1.5 bg-[#FF5D22] transform -translate-x-1/2 translate-y-1/2 rotate-45" />
                            </motion.div>
                            
                            <motion.div 
                              initial={{ opacity: 0, scale: 0.9, y: 5 }}
                              animate={{ opacity: 1, scale: 1, y: 0 }}
                              transition={{ delay: 1.0, duration: 0.4 }}
                              className="absolute text-[#FF5D22] bg-neutral-950/95 border border-[#FF5D22]/30 text-[9.5px] font-mono font-bold px-2 py-0.5 rounded shadow-lg -translate-x-1/2 -translate-y-full mt-[-8px] whitespace-nowrap z-10"
                              style={{ left: '36.84%', top: '43.75%' }}
                            >
                              {m2}
                              <div className="absolute left-1/2 bottom-0 w-1.5 h-1.5 bg-neutral-950/95 border-r border-b border-[#FF5D22]/30 transform -translate-x-1/2 translate-y-1/2 rotate-45" />
                            </motion.div>
                            
                            <motion.div 
                              initial={{ opacity: 0, scale: 0.9, y: 5 }}
                              animate={{ opacity: 1, scale: 1, y: 0 }}
                              transition={{ delay: 1.8, duration: 0.4 }}
                              className="absolute text-[#FF5D22] bg-neutral-950/95 border border-[#FF5D22]/30 text-[9.5px] font-mono font-bold px-2 py-0.5 rounded shadow-lg -translate-x-1/2 -translate-y-full mt-[-8px] whitespace-nowrap z-10"
                              style={{ left: '65.79%', top: '62.5%' }}
                            >
                              {m3}
                              <div className="absolute left-1/2 bottom-0 w-1.5 h-1.5 bg-neutral-950/95 border-r border-b border-[#FF5D22]/30 transform -translate-x-1/2 translate-y-1/2 rotate-45" />
                            </motion.div>
                            
                            <motion.div 
                              initial={{ opacity: 0, scale: 0.9, y: 5 }}
                              animate={{ opacity: 1, scale: 1, y: 0 }}
                              transition={{ delay: 2.4, duration: 0.4 }}
                              className="absolute text-white bg-[#FF2E00] text-[10.5px] font-mono font-bold px-2 py-0.5 rounded shadow-lg -translate-x-1/2 -translate-y-full mt-[-10px] whitespace-nowrap z-10 animate-pulse"
                              style={{ left: '92.11%', top: '81.25%' }}
                            >
                              {m4}
                              <div className="absolute left-1/2 bottom-0 w-1.5 h-1.5 bg-[#FF2E00] transform -translate-x-1/2 translate-y-1/2 rotate-45" />
                            </motion.div>
                          </div>
                        </>
                      );
                    })()}

                    {/* Month Text Indicators below */}
                    <div className="absolute bottom-2 left-0 right-0 h-4 flex pointer-events-none px-4">
                      <span className="absolute text-[9px] font-mono font-black text-neutral-400/80 -translate-x-1/2" style={{ left: '7.89%' }}>MÊS 1</span>
                      <span className="absolute text-[9px] font-mono font-black text-neutral-400/80 -translate-x-1/2" style={{ left: '36.84%' }}>MÊS 2</span>
                      <span className="absolute text-[9px] font-mono font-black text-neutral-400/80 -translate-x-1/2" style={{ left: '65.79%' }}>MÊS 3</span>
                      <span className="absolute text-[9px] font-mono font-black text-neutral-400/80 -translate-x-1/2" style={{ left: '92.11%' }}>MÊS 4</span>
                    </div>
                  </div>
                </div>

                <p className="text-[11px] text-[#FF5D22] font-mono tracking-widest uppercase font-bold">
                  (🚀 Redução projetada de 13% no ritmo médio)
                </p>

                {/* Navigation progression button */}
                <div className="pt-2 flex items-center justify-center w-full">
                  <button
                    type="button"
                    onClick={handleNextStep}
                    className="w-full bg-[#FF5D22] hover:bg-[#FF4A09] text-white py-4 rounded-xl font-bold text-sm tracking-widest transition-all shadow-md uppercase flex items-center justify-center gap-1.5 cursor-pointer"
                    id="btn-next-step-16"
                  >
                    QUERO EVOLUIR 🚀
                  </button>
                </div>

              </div>
            </motion.div>
          )}

          {/* STEP 17: REGISTRATION INFO BIOGRAPHY (firstName, lastName, nickname, phone, email) */}
          {currentStep === 17 && (
            <motion.div
              key="step-17"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.2 }}
              className="w-full flex flex-col space-y-6"
            >
              <div className="text-center md:text-left">
                {errorMsg && (
                  <div className="mb-4 bg-red-500/10 border border-red-500/20 text-red-100 p-3.5 rounded-lg text-xs md:text-sm flex items-center gap-2 font-mono">
                    <AlertCircle className="w-4 h-4 shrink-0 text-[#FF5D22]" />
                    <span>{errorMsg}</span>
                  </div>
                )}
            <h2 className="font-sans font-black text-xl md:text-2xl text-white tracking-tight leading-tight">
                  Bem rápido sobre você
                </h2>
                <p className="text-neutral-400 text-xs md:text-sm mt-2">
                  Preencha seus contatos fundamentais para identificação esportiva.
                </p>
              </div>

              <div className="p-5 bg-neutral-950/60 border border-neutral-900 rounded-2xl space-y-4" id="bio-form-container">
                
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <label className="text-[11px] font-mono text-neutral-500 font-bold uppercase tracking-wider">Primeiro nome</label>
                    <input
                      type="text"
                      required
                      placeholder="Ex: Mateus"
                      value={answers.firstName}
                      onChange={(e) => { setErrorMsg(''); handleCustomChange('firstName', e.target.value); }}
                      className="w-full bg-neutral-900 border border-neutral-800 text-white rounded-xl p-3 text-sm focus:outline-none focus:border-[#FF5D22]"
                      id="input-firstName"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-[11px] font-mono text-neutral-500 font-bold uppercase tracking-wider">Sobrenome</label>
                    <input
                      type="text"
                      required
                      placeholder="Ex: Silva"
                      value={answers.lastName}
                      onChange={(e) => { setErrorMsg(''); handleCustomChange('lastName', e.target.value); }}
                      className="w-full bg-neutral-900 border border-neutral-800 text-white rounded-xl p-3 text-sm focus:outline-none focus:border-[#FF5D22]"
                      id="input-lastName"
                    />
                  </div>
                </div>

                <div className="space-y-1.5">
                  <label className="text-[11px] font-mono text-neutral-500 font-bold uppercase tracking-wider">Como quer ser chamado (Apelido)</label>
                  <input
                    type="text"
                    placeholder="Ex: Teo"
                    value={answers.nickname}
                    onChange={(e) => { setErrorMsg(''); handleCustomChange('nickname', e.target.value); }}
                    className="w-full bg-neutral-900 border border-neutral-800 text-white rounded-xl p-3 text-sm focus:outline-none focus:border-[#FF5D22]"
                    id="input-nickname"
                  />
                </div>

                <div className="space-y-1.5">
                  <label className="text-[11px] font-mono text-neutral-500 font-bold uppercase tracking-wider">Número do WhatsApp (Celular)</label>
                  <input
                    type="tel"
                    required
                    placeholder="Ex: (11) 99999-9999"
                    value={answers.phone}
                    onChange={handlePhoneChange}
                    className="w-full bg-neutral-900 border border-neutral-800 text-white rounded-xl p-3 text-sm focus:outline-none focus:border-[#FF5D22]"
                    id="input-phone-register"
                  />
                </div>

                <div className="space-y-1.5">
                  <label className="text-[11px] font-mono text-neutral-500 font-bold uppercase tracking-wider">E-mail de cadastro</label>
                  <input
                    type="email"
                    required
                    placeholder="Ex: mateus@exemplo.com"
                    value={answers.email}
                    onChange={(e) => { setErrorMsg(''); handleCustomChange('email', e.target.value); }}
                    className="w-full bg-neutral-900 border border-neutral-800 text-white rounded-xl p-3 text-sm focus:outline-none focus:border-[#FF5D22]"
                    id="input-email-register"
                  />
                </div>

              </div>

              {/* Standard progression line navigator */}
              <div className="pt-4 border-t border-neutral-900/60 flex items-center justify-center w-full">
                <button
                  type="button"
                  onClick={handleNextStep}
                  className="w-full max-w-[280px] bg-[#FF5D22] hover:bg-[#FF4A09] text-white py-4 rounded-xl font-bold text-sm transition-all flex items-center justify-center gap-1.5 cursor-pointer shadow-md"
                  id="btn-next-step-16"
                >
                  Avançar para Corpo
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>

            </motion.div>
          )}

          {/* STEP 18: DADOS CORPORAIS (birthDate, gender, weight, height) */}
          {currentStep === 18 && (
            <motion.div
              key="step-18"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.2 }}
              className="w-full flex flex-col space-y-6"
            >
              <div className="text-center md:text-left">
                {errorMsg && (
                  <div className="mb-4 bg-red-500/10 border border-red-500/20 text-red-400 p-3.5 rounded-lg text-xs md:text-sm flex items-center gap-2 font-mono">
                    <AlertCircle className="w-4 h-4 shrink-0 text-[#FF5D22]" />
                    <span>{errorMsg}</span>
                  </div>
                )}
                <h2 className="font-sans font-black text-xl md:text-2xl text-white tracking-tight leading-tight">
                  Fale mais um pouco de você
                </h2>
                <p className="text-neutral-400 text-xs md:text-sm mt-2">
                  Seus dados corporais influenciam na carga estressora das planilhas cardiopulmonares.
                </p>
              </div>

              <div className="p-5 bg-neutral-950/50 border border-neutral-900 rounded-2xl space-y-5 animate-fadeIn" id="bodily-form-container">
                
                <div className="space-y-1.5">
                  <label className="text-[11px] font-mono text-neutral-400 font-bold uppercase tracking-wider">Data de nascimento</label>
                  <input
                    type="date"
                    max="2026-06-15"
                    value={answers.birthDate}
                    onChange={(e) => { setErrorMsg(''); handleCustomChange('birthDate', e.target.value); }}
                    className="w-full bg-neutral-900 border border-neutral-800 text-white rounded-xl p-3 text-sm focus:outline-none focus:border-[#FF5D22] cursor-pointer"
                    id="input-birthDate"
                  />
                </div>

                <div className="space-y-1.5">
                  <label className="text-[11px] font-mono text-neutral-400 font-bold uppercase tracking-wider">Gênero Esportivo</label>
                  <div className="flex gap-4">
                    {['Homem', 'Mulher'].map((gen) => {
                      const isSelected = answers.gender === gen;
                      return (
                        <button
                          key={gen}
                          type="button"
                          onClick={() => handleCustomChange('gender', gen)}
                          className={`flex-1 p-3.5 rounded-lg border text-center font-bold text-xs transition-all cursor-pointer ${
                            isSelected 
                              ? 'border-[#FF5D22] bg-[#FF5D22]/15 text-white font-extrabold shadow-[0_0_15px_rgba(255,93,34,0.15)]' 
                              : 'border-neutral-800 bg-neutral-900/40 text-neutral-400 hover:border-neutral-700'
                          }`}
                        >
                          {gen}
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Visual Premium Ruler Selectors matching attached designs - Expanded width on smaller viewports */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-3">
                  <RulerPicker
                    label="Qual o seu peso atual?"
                    value={parseInt(answers.weight, 10) || 70}
                    min={40}
                    max={160}
                    onChange={(val) => { setErrorMsg(''); handleCustomChange('weight', val.toString()); }}
                    unit="KG"
                    type="weight"
                  />

                  <RulerPicker
                    label="E qual é a sua altura?"
                    value={parseInt(answers.height, 10) || 170}
                    min={120}
                    max={220}
                    onChange={(val) => { setErrorMsg(''); handleCustomChange('height', val.toString()); }}
                    unit="CM"
                    type="height"
                  />
                </div>

              </div>

              {/* Progress arrow navigator */}
              <div className="pt-4 border-t border-neutral-900/60 flex items-center justify-center w-full">
                <button
                  type="button"
                  onClick={handleNextStep}
                  className="w-full max-w-[280px] bg-[#FF5D22] hover:bg-[#FF4A09] text-white py-4 rounded-xl font-bold text-sm transition-all flex items-center justify-center gap-1.5 cursor-pointer shadow-md"
                  id="btn-next-step-17"
                >
                  Seguir Para Saúde
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>

            </motion.div>
          )}

          {/* STEP 19: CONDITIONAL FLOW - SOBRE FRAQUEZA MENSTRUAL */}
          {currentStep === 19 && (
            <motion.div
              key="step-19"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.2 }}
              className="w-full flex flex-col space-y-6 animate-fadeIn"
            >
              <div className="text-center md:text-left space-y-1">
                <h2 className="font-sans font-black text-xl md:text-2xl text-white tracking-tight leading-tight">
                  Sobre fraqueza menstrual
                </h2>
                <p className="text-neutral-400 text-xs md:text-sm">
                  Entender sua oscilação hormonal nos permite dosar o volume e intensidade das planilhas de forma segura.
                </p>
              </div>

              {/* Display Error Message if any */}
              {errorMsg && (
                <div className="bg-red-500/10 border border-red-500/20 text-red-500 p-3.5 rounded-lg text-xs md:text-sm flex items-center gap-2 font-mono">
                  <AlertCircle className="w-4 h-4 shrink-0 text-[#FF5D22]" />
                  <span>{errorMsg}</span>
                </div>
              )}

              <div className="p-6 bg-neutral-950/60 border border-neutral-900 rounded-2xl space-y-6">
                {/* Question 1 */}
                <div className="space-y-3">
                  <label className="text-sm font-bold text-neutral-200 block">
                    Durante o período de menstruação você nota que sua força, condicionamento e resistência ficam mais baixas? *
                  </label>
                  
                  <div className="grid grid-cols-2 gap-3">
                    {['Sim', 'Não'].map((opt) => {
                      const isSelected = answers.menstrualCycleLowEnergy === opt;
                      return (
                        <button
                          key={opt}
                          type="button"
                          onClick={() => {
                            setErrorMsg('');
                            handleCustomChange('menstrualCycleLowEnergy', opt);
                            if (opt === 'Não') {
                              handleCustomChange('menstrualCycleStartDate', '');
                            }
                          }}
                          className={`py-4 rounded-xl border text-center font-bold text-sm transition-all duration-200 cursor-pointer ${
                            isSelected 
                              ? 'border-[#FF5D22] bg-[#FF5D22]/10 text-white shadow-[0_4px_20px_rgba(255,93,34,0.15)]' 
                              : 'border-neutral-800 bg-neutral-900/40 text-neutral-400 hover:border-neutral-700 hover:text-white'
                          }`}
                        >
                          {opt}
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Conditional Question 2 if "Sim" is selected */}
                <AnimatePresence>
                  {answers.menstrualCycleLowEnergy === 'Sim' && (
                    <motion.div
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: 'auto' }}
                      exit={{ opacity: 0, height: 0 }}
                      className="space-y-3 pt-2 border-t border-neutral-900 overflow-hidden"
                    >
                      <label className="text-sm font-bold text-[#FF5D22] block leading-relaxed">
                        Qual data aproximadamente do início da sua baixa de energia? Considere o seu último ciclo para fins de exemplos *
                      </label>
                      
                      <div className="relative">
                        <input
                          type="date"
                          value={answers.menstrualCycleStartDate || ''}
                          onChange={(e) => {
                            setErrorMsg('');
                            handleCustomChange('menstrualCycleStartDate', e.target.value);
                          }}
                          className="w-full bg-neutral-900 border border-neutral-800 focus:border-[#FF5D22] text-white rounded-xl p-4 text-sm font-semibold focus:outline-none transition-all [color-scheme:dark]"
                        />
                      </div>
                      <span className="text-[11px] text-neutral-500 block leading-relaxed">
                        Usamos essa data para calcular e prever em sua planilha as semanas regenerativas automáticas de treino.
                      </span>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              {/* Navigation progresses */}
              <div className="pt-4 border-t border-neutral-900/60 flex items-center justify-center w-full">
                <button
                  type="button"
                  onClick={handleNextStep}
                  className="w-full max-w-[280px] bg-[#FF5D22] hover:bg-[#FF4A09] text-white py-4 rounded-xl font-bold text-sm transition-all flex items-center justify-center gap-1.5 cursor-pointer shadow-md uppercase"
                >
                  Avançar para Saúde
                  <ChevronRight className="w-4 h-4 stroke-[3]" />
                </button>
              </div>
            </motion.div>
          )}

          {/* STEP 20: SAÚDE E LIMITAÇÕES PAGE (KORAH BRAND STYLE - COLLAPSIBLE STACK) */}
          {currentStep === 20 && (
            <motion.div
              key="step-20"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.22 }}
              className="w-full"
            >
              <SaudeLimitacoes
                answers={answers}
                onChange={handleCustomChange}
                onBack={handlePrevStep}
                onNext={() => {
                  setErrorMsg('');
                  setCurrentStep(21); // Next step is the brand-new Summary Overview card!
                }}
              />
            </motion.div>
          )}

          {/* STEP 21: BRAND-NEW COMPREHENSIVE RECAP SUMMARY PAGE */}
          {currentStep === 21 && (
            <motion.div
              key="step-21"
              initial={{ opacity: 0, scale: 0.98 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 1.02 }}
              transition={{ duration: 0.25 }}
              className="w-full bg-black rounded-[32px] p-6 md:p-10 text-white border border-neutral-900 shadow-2xl animate-fadeIn font-sans"
              id="recap-dark-container"
            >
              {/* Header section with orange capsule loaders */}
              <div className="flex flex-col items-center mb-8" id="summary-header">
                <span className="text-[#FF5D22] font-black text-xs tracking-widest uppercase mb-2 block font-mono">
                  Sprint final
                </span>
                <div className="flex items-center gap-1.5 w-32 mb-6" id="capsules-progress">
                  <div className="h-1 bg-[#FF5D22] flex-1 rounded-full" />
                  <div className="h-1 bg-[#FF5D22] flex-1 rounded-full" />
                  <div className="h-1 bg-[#FF5D22] flex-1 rounded-full" />
                </div>

                <h2 className="font-sans font-black text-3xl md:text-4xl text-white tracking-tight leading-tight text-center">
                  Confirme suas informações
                </h2>
                <p className="text-neutral-400 text-xs md:text-sm mt-2 text-center">
                  Revise seus dados antes de prosseguir
                </p>
              </div>

              {/* Grid of 3 spacious rounded dark cards (Rich Custom Info Layout - NO Identificação & Contato) - Vertical Stack for pristine mobile & desktop layout */}
              <div className="flex flex-col gap-6 mb-8 max-w-xl mx-auto w-full" id="summary-cards-grid">
                
                {/* CARD 1: FOCO & HISTÓRICO */}
                <div className="bg-neutral-950 rounded-2xl p-6 border border-neutral-900 flex flex-col justify-between text-left shadow-lg hover:border-[#FF5D22]/30 transition-all duration-200">
                  <div className="flex items-center justify-between border-b border-neutral-900 pb-3 mb-4">
                    <div className="flex items-center gap-2">
                      <Award className="w-5 h-5 text-[#FF5D22] shrink-0" />
                      <span className="text-xs font-black tracking-widest text-[#FF5D22] uppercase">Foco & Nível</span>
                    </div>
                    <span className="bg-[#FF5D22]/10 text-[#FF5D22] text-[10px] font-mono font-black border border-[#FF5D22]/20 px-2.5 py-0.5 rounded-full uppercase">
                      {answers.experienced || 'Iniciante'}
                    </span>
                  </div>

                  <div className="space-y-4">
                    <div>
                      <span className="text-neutral-500 block font-mono font-bold text-[9px] tracking-widest uppercase">Meta de Distância</span>
                      <span className="text-2.5xl font-black text-white leading-none pt-0.5">{answers.targetDistance || '5km'}</span>
                    </div>
                    
                    <div className="bg-neutral-900 p-3.5 rounded-xl border border-neutral-850">
                      <span className="text-neutral-400 block font-mono font-bold text-[9px] tracking-widest uppercase mb-1.5">Pace de Sprint Estimado</span>
                      <div className="flex items-center justify-between">
                        <span className="text-white font-extrabold text-xs">
                          Pace: {getAthleteCurrentPaceStr()}
                        </span>
                        <span className="text-[#FF5D22] text-[10px] font-mono font-bold">
                          Dist: {answers.currentEstimateDistance || '5km'}
                        </span>
                      </div>
                    </div>
                  </div>
                </div>

                {/* CARD 2: ROTINA & GRADE SEMANAL */}
                <div className="bg-neutral-950 rounded-2xl p-6 border border-neutral-900 flex flex-col justify-between text-left shadow-lg hover:border-[#FF5D22]/30 transition-all duration-200">
                  <div className="flex items-center gap-2 border-b border-neutral-900 pb-3 mb-4">
                    <Calendar className="w-5 h-5 text-[#FF5D22] shrink-0" />
                    <span className="text-xs font-black tracking-widest text-[#FF5D22] uppercase">Rotina & Planejamento</span>
                  </div>

                  <div className="space-y-3.5">
                    <div className="grid grid-cols-2 gap-2 text-xs">
                      <div>
                        <span className="text-neutral-500 block font-mono font-bold text-[9px] tracking-widest uppercase leading-none">Início Assessoria</span>
                        <span className="text-white font-black block mt-1.5">{formatDateToBr(answers.startDate)}</span>
                      </div>
                      <div>
                        <span className="text-neutral-500 block font-mono font-bold text-[9px] tracking-widest uppercase leading-none">Dia do Longão</span>
                        <span className="text-[#FF5D22] font-black block mt-1.5">{answers.longRunDay || 'Sábado'}</span>
                      </div>
                    </div>

                    {/* Week day bullets grid */}
                    <div className="flex justify-between gap-1 pt-2" id="recap-days-selector-bullets">
                      {[
                        { key: 'SEG', label: 'S' },
                        { key: 'TER', label: 'T' },
                        { key: 'QUA', label: 'Q' },
                        { key: 'QUI', label: 'Q' },
                        { key: 'SEX', label: 'S' },
                        { key: 'SAB', label: 'S' },
                        { key: 'DOM', label: 'D' }
                      ].map((dayObj) => {
                        const isTrained = answers.trainingDays?.includes(dayObj.key);
                        const isLongRun = answers.longRunDay === dayObj.key;
                        return (
                          <div
                            key={dayObj.key}
                            className={`flex-1 flex flex-col items-center py-1.5 px-0.5 rounded-lg border transition-all text-center select-none ${
                              isLongRun 
                                ? 'bg-[#FF5D22] border-[#FF5D22] text-white font-black' 
                                : isTrained 
                                  ? 'bg-[#FF5D22]/15 border-[#FF5D22]/30 text-[#FF5D22] font-bold' 
                                  : 'bg-neutral-900 border-neutral-850 text-neutral-600'
                            }`}
                          >
                            <span className="text-[10px] font-bold block leading-none">{dayObj.label}</span>
                            <span className="text-[6px] font-mono mt-0.5 leading-none font-black scale-90">
                              {isLongRun ? 'LGP' : isTrained ? 'TRE' : 'OFF'}
                            </span>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                </div>

                {/* CARD 3: DADOS CORPORAIS & RESTRICÕES */}
                <div className="bg-neutral-950 rounded-2xl p-6 border border-neutral-900 flex flex-col justify-between text-left shadow-lg hover:border-[#FF5D22]/30 transition-all duration-200">
                  <div className="flex items-center gap-2 border-b border-neutral-900 pb-3 mb-4">
                    <Scale className="w-5 h-5 text-[#FF5D22] shrink-0" />
                    <span className="text-xs font-black tracking-widest text-[#FF5D22] uppercase">Corporal & Restrições</span>
                  </div>

                  <div className="grid grid-cols-4 gap-1.5 text-center mb-3">
                    <div className="bg-neutral-900 p-2 border border-neutral-850 rounded-xl">
                      <span className="text-[8px] font-mono text-neutral-500 uppercase block">Idade</span>
                      <span className="text-white font-black text-xs block mt-0.5">{calculateAge(answers.birthDate)} <span className="text-[8px] font-medium text-neutral-400">a</span></span>
                    </div>
                    <div className="bg-neutral-900 p-2 border border-neutral-850 rounded-xl">
                      <span className="text-[8px] font-mono text-neutral-500 uppercase block">Gênero</span>
                      <span className="text-white font-black text-[9px] block mt-0.5 truncate">{answers.gender || 'Masc'}</span>
                    </div>
                    <div className="bg-neutral-900 p-2 border border-neutral-850 rounded-xl">
                      <span className="text-[8px] font-mono text-neutral-500 uppercase block">Peso</span>
                      <span className="text-white font-black text-xs block mt-0.5">{answers.weight} <span className="text-[8px] font-medium text-neutral-400">kg</span></span>
                    </div>
                    <div className="bg-neutral-900 p-2 border border-neutral-850 rounded-xl">
                      <span className="text-[8px] font-mono text-neutral-500 uppercase block">Altura</span>
                      <span className="text-white font-black text-xs block mt-0.5">{answers.height} <span className="text-[8px] font-medium text-neutral-400">cm</span></span>
                    </div>
                  </div>

                  {/* Restrições clinically active check */}
                  <div>
                    {(!answers.lesoesAtuais && !answers.historicoLesoes && !answers.medicamentos && !answers.doencasCronicas && !answers.limitacoesFisicas) ? (
                      <div className="flex items-center gap-1.5 bg-[#FF5D22]/5 border border-[#FF5D22]/15 text-[#FF5D22] py-2 px-3 rounded-xl text-[10px] leading-tight select-none">
                        <span className="text-xs font-black shrink-0">✓</span>
                        <span className="truncate text-neutral-350">Apto para treinos intensos sem restrições.</span>
                      </div>
                    ) : (
                      <div className="space-y-1 text-[9px] font-bold text-neutral-400 leading-normal max-h-[42px] overflow-y-auto pr-1">
                        {answers.lesoesAtuais && <p className="truncate"><span className="text-[#FF5D22] font-black uppercase font-mono">Lesão:</span> {answers.lesoesAtuais}</p>}
                        {answers.historicoLesoes && <p className="truncate"><span className="text-neutral-300 uppercase font-mono">Histórico:</span> {answers.historicoLesoes}</p>}
                        {answers.medicamentos && <p className="truncate"><span className="text-neutral-300 uppercase font-mono">Remédio:</span> {answers.medicamentos}</p>}
                      </div>
                    )}
                  </div>
                </div>

              </div>

              {/* Botões de Navegação Rodapé */}
              <div className="flex items-center gap-4 pt-5 border-t border-neutral-900" id="summary-controls border-neutral-900">
                {/* Back rounded button */}
                <button
                  type="button"
                  onClick={() => setCurrentStep(20)}
                  className="w-12 h-12 rounded-2xl bg-neutral-900 hover:bg-neutral-850 hover:text-white border border-neutral-850 text-neutral-400 flex items-center justify-center transition-colors shrink-0 cursor-pointer"
                  id="btn-back-step-21"
                >
                  <ChevronLeft className="w-5 h-5 stroke-[2.5]" />
                </button>

                {/* PRÓXIMO Orange Button */}
                <button
                  type="button"
                  onClick={() => {
                    setErrorMsg('');
                    setCurrentStep(16); // Proceed to Step 16 Graph
                  }}
                  className="flex-1 bg-[#FF5D22] hover:bg-[#FF4A09] text-white py-4.5 rounded-full font-sans font-black text-xs tracking-widest uppercase transition-all shadow-md active:scale-98 cursor-pointer flex items-center justify-center gap-1.5"
                  id="btn-next-step-21"
                >
                  PRÓXIMO <ChevronRight className="w-4 h-4 stroke-[3]" />
                </button>
              </div>

            </motion.div>
          )}

          {/* STEP 22: TERMOS E CONDIÇÕES / CIÊNCIA PAGE WITH EXCLUSIVE PURPLE BACKDROP THEME */}
          {currentStep === 22 && (
            <motion.div
              key="step-22"
              initial={{ opacity: 0, scale: 0.98 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 1.02 }}
              transition={{ duration: 0.25 }}
              className="w-full"
            >
              <TermosCondicoes
                accepted={answers.termsAccepted}
                onToggleAccept={() => {
                  setErrorMsg('');
                  handleCustomChange('termsAccepted', !answers.termsAccepted);
                }}
                errorMsg={errorMsg}
                onBack={() => {
                  setErrorMsg('');
                  setCurrentStep(16); // Goes back to Step 16 Graph
                }}
                onNext={() => {
                  if (!answers.termsAccepted) {
                    setErrorMsg('É obrigatório aceitar os termos de compromisso para prosseguir finalização.');
                    return;
                  }
                  setErrorMsg('');
                  setCurrentStep(23); // Proceed to loading staging calculations
                }}
              />
            </motion.div>
          )}

          {/* STEP 23: INTERMEDIATE CALCULATION PROCESSING SYSTEM */}
          {currentStep === 23 && (
            <motion.div
              key="step-23"
              initial={{ opacity: 0, scale: 0.98 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 1.02 }}
              className="text-center py-12 max-w-sm mx-auto flex flex-col items-center justify-center min-h-[340px]"
              id="analysis-staging"
            >
              <div className="relative w-16 h-16 mb-6 flex items-center justify-center">
                <motion.div 
                  className="absolute w-16 h-16 rounded-full border-4 border-neutral-900 border-t-[#FF5D22]"
                  animate={{ rotate: 360 }}
                  transition={{ repeat: Infinity, duration: 1, ease: 'linear' }}
                />
                <Dumbbell className="w-7 h-7 text-[#FF5D22] animate-pulse" />
              </div>

              <h2 className="font-sans font-black text-xl md:text-2xl text-white mb-2">
                Processando Seu Perfil...
              </h2>
              <p className="text-neutral-405 text-xs md:text-sm max-w-sm mb-6">
                Estamos desenhando sua planilha de estresse adaptativo e periodização de corrida.
              </p>

              {/* Interactive dynamic processing display log */}
              <div className="w-full bg-neutral-900/60 border border-neutral-800 rounded-xl p-4.5 font-mono text-[11px] text-left min-h-[90px]" id="stage-log-card">
                <div className="flex items-center gap-2 mb-2">
                  <span className="w-2 h-2 rounded-full bg-[#FF5D22] inline-block animate-pulse"></span>
                  <span className="text-[#FF5D22] font-bold tracking-widest uppercase">KORAH_METRICS_CALC</span>
                </div>
                <div className="text-neutral-300 leading-normal transition-opacity duration-300">
                  {loadingMessages[analysisStage]}
                </div>
              </div>
            </motion.div>
          )}

          {/* STEP 24: STRIPED CHIC COMPREHENSIVE FITNESS METRICS DASHBOARD & WHATSAPP LEADER */}
          {currentStep === 24 && (
            <motion.div
              key="step-24"
              initial={{ opacity: 0, scale: 0.98 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.3 }}
              className="w-full"
            >
              <SuccessDashboard
                answers={answers}
                onReset={handleResetQuiz}
              />
            </motion.div>
          )}

        </AnimatePresence>
 
      </main>

      {/* Styled minimalistic dark brand footer line */}
      <footer className="border-t border-neutral-900 bg-background/30 px-4 py-4 font-mono text-[9px] text-neutral-500 select-none" id="app-footer">
        <div className="max-w-xl md:max-w-3xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-3 text-center sm:text-left">
          <span>Korah Assessoria de Corrida // Desenvolvido com Alta Tecnologia</span>
          <span>© 2026 Korah.ia</span>
        </div>
      </footer>
    </div>
  );
}
