export interface UserAnswers {
  motivation: string; // Como podemos te ajudar?
  experienced: string; // Pratica regularmente?
  targetDistance: string; // Distancia que quer treinar
  canRun3km: string; // Consegue correr 3km direto?
  jogTimeMinutes: number; // Tempo trote sem parar em minutos
  jogTimeFormatted?: string; // Formatted time e.g. "35:00"
  weeklyWorkouts?: string; // e.g. "3 treinos por semana"
  trainingDays: string[]; // Dias da semana
  longRunDay?: string; // Dia preferido para o longão
  startDate: string; // Data para começar
  hasSpecificDate: string; // Quer correr em data específica?
  specificDate?: string; // Data alvo da prova
  currentEstimateDistance: string; // Escolher distância para estimativa
  estimateHours: string;
  estimateMinutes: string;
  estimateSeconds: string;
  dontKnowEstimate?: boolean; // Se o usuário não sabe estimar o ritmo
  firstName: string;
  lastName: string;
  nickname: string;
  phone: string;
  email: string;
  birthDate: string;
  gender: string;
  weight: string;
  height: string;
  lesoesAtuais: string;
  historicoLesoes: string;
  medicamentos: string;
  doencasCronicas: string;
  limitacoesFisicas: string;
  termsAccepted: boolean;
  customDistance?: string;
  customWeeks?: string;
  customPace?: string;
  // New fields for the updated quiz flow
  regularlyActive?: string;
  activitiesPracticed?: string[];
  howTrainsRunning?: string;
  canRun5km?: string;
  sleepQuality?: number;
  hasCompletedHalfMarathon?: string;
  trained3xWeeklyCount?: string;
  freeFromInjuries?: string;
  menstrualCycleLowEnergy?: string;
  menstrualCycleStartDate?: string;
}

export interface CalculatedMetrics {
  level: string;
  estimatedPace: string;
  estimatedVO2: string;
  aerobicZone: string;
  recommendedWeeklyVolume: string;
  trainingFocus: string;
  coachFeedback: string;
}

export function calculateAthleteMetrics(answers: Partial<UserAnswers>): CalculatedMetrics {
  const isRegular = answers.regularlyActive === 'Sim';
  if (answers.dontKnowEstimate) {
    const level = isRegular ? 'Intermediário Consistente' : 'Iniciante';
    const recommendedWeeklyVolume = isRegular ? '25 a 45 km/semana' : '15 a 25 km/semana';
    const aerobicZone = isRegular ? '6:00 - 7:00 min/km' : '6:45 - 7:45 min/km';
    let trainingFocus = 'Ganho de resistência aeróbica de base e testes graduais de pace.';
    if (answers.motivation === 'Emagrecer') {
      trainingFocus += ' Preferência para rodagens contínuas na zona de queima de gordura.';
    } else if (answers.motivation === 'melhorar saude mental' || answers.motivation === 'Melhorar Saúde Mental') {
      trainingFocus += ' Promover bem-estar emocional e corrida meditativa e terapêutica.';
    }
    const coachFeedback = 'Como você indicou não saber seu ritmo atual, as duas primeiras semanas incluirão testes de esforço controlados para definirmos suas zonas com precisão.';
    return {
      level,
      estimatedPace: 'Não Definido (Sob Teste Inicial)',
      estimatedVO2: 'N/A',
      aerobicZone,
      recommendedWeeklyVolume,
      trainingFocus,
      coachFeedback
    };
  }

  // Safe defaults
  const dist = answers.currentEstimateDistance || '5km';
  const hrs = parseInt(answers.estimateHours || '0', 10);
  const mins = parseInt(answers.estimateMinutes || '30', 10);
  const secs = parseInt(answers.estimateSeconds || '0', 10);
  
  const totalMins = (hrs * 60) + mins + (secs / 60) || 30;
  
  // Calculate pace in min/km
  let distanceKm = 5;
  if (dist === '3km') distanceKm = 3;
  else if (dist === '5km') distanceKm = 5;
  else if (dist === '10km') distanceKm = 10;
  else if (dist === '21km') distanceKm = 21.1;
  else if (dist === '42km') distanceKm = 42.2;
  
  const paceSecondsPerKm = (totalMins * 60) / distanceKm;
  const paceMin = Math.floor(paceSecondsPerKm / 60);
  const paceSec = Math.floor(paceSecondsPerKm % 60);
  const paceStr = `${paceMin}:${paceSec < 10 ? '0' + paceSec : paceSec} min/km`;
  
  // Estimate VO2 Max (coarse scale based on Cooper or simple ratio)
  // Standard 5k times to VO2max: 5k in 20min => ~50 VO2, 5k in 30min => ~35 VO2, 5k in 40min => ~25 VO2
  let vo2Estimate = 32;
  if (distanceKm > 0) {
    const vDotFactor = 480 / (totalMins / distanceKm); // scale factor
    vo2Estimate = Math.round(Math.max(15, Math.min(85, vDotFactor)));
  }
  
  // Classify level
  let level = 'Iniciante';
  let recommendedWeeklyVolume = '12 a 18 km/semana';
  let aerobicZone = '6:30 - 7:30 min/km';
  let trainingFocus = 'Construção de base e resistência muscular localizada.';
  let coachFeedback = 'Ótimo início! Vamos construir uma consistência de rodagens suaves antes de buscar velocidade. Evite forçar o ritmo no começo.';

  const avgPaceMin = totalMins / distanceKm;
  
  if (avgPaceMin < 4.5) {
    level = 'Avançado / Performance';
    recommendedWeeklyVolume = '45 a 70 km/semana';
    aerobicZone = `${Math.floor(avgPaceMin + 1)}:00 - ${Math.floor(avgPaceMin + 1.5)}:30 min/km`;
    trainingFocus = 'Desenvolvimento de limiar de lactato, economia de corrida e estímulo de VO2max.';
    coachFeedback = 'Seu condicionamento atual é incrível! Vamos refinar sua cadência e periodizar estímulos de pista estruturados para baixar seu tempo.';
  } else if (avgPaceMin < 6) {
    level = 'Intermediário Consistente';
    recommendedWeeklyVolume = '25 a 45 km/semana';
    aerobicZone = `${Math.floor(avgPaceMin + 1.2)}:00 - ${Math.floor(avgPaceMin + 2)}:00 min/km`;
    trainingFocus = 'Evolução progressiva de volume aeróbico com transições de ritmo (Fartleks).';
    coachFeedback = 'Você já possui uma postura excelente! Nossa meta nesta fase será esticar a resistência muscular e reduzir o desperdício de energia.';
  } else {
    level = 'Iniciante Ativo';
    recommendedWeeklyVolume = '15 a 25 km/semana';
    aerobicZone = `${Math.floor(avgPaceMin + 1.5)}:00 - ${Math.floor(avgPaceMin + 2.5)}:00 min/km`;
    trainingFocus = 'Ganho de endurance cardiopulmonar e redução gradual do tempo de caminhada.';
    coachFeedback = 'Foco total nas articulações e ritmo metabólico Zone 2. Manter as frequências leves semanais blindará você contra lesões.';
  }

  // Adjust for motivation
  if (answers.motivation === 'Emagrecer') {
    trainingFocus += ' Preferência para treinos aeróbicos contínuos maximizadores de oxidação lipídica.';
  } else if (answers.motivation === 'melhorar saude mental' || answers.motivation === 'Melhorar Saúde Mental') {
    trainingFocus += ' Foco no bem-estar psicológico, corrida como terapia e desconexão do estresse.';
  }

  return {
    level,
    estimatedPace: paceStr,
    estimatedVO2: `${vo2Estimate} mL/kg/min`,
    aerobicZone,
    recommendedWeeklyVolume,
    trainingFocus,
    coachFeedback
  };
}
