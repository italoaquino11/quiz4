import React, { useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';

interface CustomCalendarProps {
  selectedDate: string; // YYYY-MM-DD
  onDateSelect: (dateStr: string) => void;
  isTopaChallenge: boolean;
  setIsTopaChallenge: (val: boolean) => void;
  todayDateStr?: string; // e.g. "2026-06-15"
  showCloseWarning?: boolean;
}

export default function CustomCalendar({
  selectedDate,
  onDateSelect,
  isTopaChallenge,
  setIsTopaChallenge,
  todayDateStr = '2026-06-15',
  showCloseWarning = true
}: CustomCalendarProps) {
  // Parse today
  const todayParts = todayDateStr.split('-');
  const todayYear = parseInt(todayParts[0], 10);
  const todayMonth = parseInt(todayParts[1], 10) - 1; // 0-indexed
  const todayDay = parseInt(todayParts[2], 10);

  // Parse current selected date or default to today's month/year
  let initialMonth = todayMonth;
  let initialYear = todayYear;
  if (selectedDate) {
    const selParts = selectedDate.split('-');
    if (selParts.length === 3) {
      initialYear = parseInt(selParts[0], 10);
      initialMonth = parseInt(selParts[1], 10) - 1;
    }
  }
  
  const [currentMonth, setCurrentMonth] = useState<number>(initialMonth); // 0-indexed
  const [currentYear, setCurrentYear] = useState<number>(initialYear);

  const monthNames = [
    'janeiro', 'fevereiro', 'março', 'abril', 'maio', 'junho',
    'julho', 'agosto', 'setembro', 'outubro', 'novembro', 'dezembro'
  ];

  const weekdayHeader = ['dom', 'seg', 'ter', 'qua', 'qui', 'sex', 'sab'];

  // Total days of current month
  const daysInMonth = new Date(currentYear, currentMonth + 1, 0).getDate();
  // First day weekday of current month (0 = Sunday)
  const firstDayIndex = new Date(currentYear, currentMonth, 1).getDay();

  // Days of previous month to fill the first row
  const prevMonthIndex = currentMonth === 0 ? 11 : currentMonth - 1;
  const prevYearNum = currentMonth === 0 ? currentYear - 1 : currentYear;
  const daysInPrevMonth = new Date(prevYearNum, prevMonthIndex + 1, 0).getDate();

  const handlePrevMonth = () => {
    if (currentMonth === 0) {
      setCurrentMonth(11);
      setCurrentYear(prev => prev - 1);
    } else {
      setCurrentMonth(prev => prev - 1);
    }
  };

  const handleNextMonth = () => {
    if (currentMonth === 11) {
      setCurrentMonth(0);
      setCurrentYear(prev => prev + 1);
    } else {
      setCurrentMonth(prev => prev + 1);
    }
  };

  // Generate calendar grid
  const cells: { dateStr: string; dayNum: number; isCurrentMonth: boolean; isDisabled: boolean }[] = [];

  // Previous month filling days
  for (let i = firstDayIndex - 1; i >= 0; i--) {
    const dNum = daysInPrevMonth - i;
    const mStr = String(prevMonthIndex + 1).padStart(2, '0');
    const yStr = String(prevYearNum);
    const dStr = String(dNum).padStart(2, '0');
    const fullDateStr = `${yStr}-${mStr}-${dStr}`;

    cells.push({
      dateStr: fullDateStr,
      dayNum: dNum,
      isCurrentMonth: false,
      isDisabled: fullDateStr < todayDateStr
    });
  }

  // Current month days
  for (let d = 1; d <= daysInMonth; d++) {
    const mStr = String(currentMonth + 1).padStart(2, '0');
    const yStr = String(currentYear);
    const dStr = String(d).padStart(2, '0');
    const fullDateStr = `${yStr}-${mStr}-${dStr}`;

    cells.push({
      dateStr: fullDateStr,
      dayNum: d,
      isCurrentMonth: true,
      isDisabled: fullDateStr < todayDateStr
    });
  }

  // Next month filling days
  const remainingCells = 42 - cells.length;
  const nextMonthIndex = currentMonth === 11 ? 0 : currentMonth + 1;
  const nextYearNum = currentMonth === 11 ? currentYear + 1 : currentYear;
  for (let d = 1; d <= remainingCells; d++) {
    const mStr = String(nextMonthIndex + 1).padStart(2, '0');
    const yStr = String(nextYearNum);
    const dStr = String(d).padStart(2, '0');
    const fullDateStr = `${yStr}-${mStr}-${dStr}`;

    cells.push({
      dateStr: fullDateStr,
      dayNum: d,
      isCurrentMonth: false,
      isDisabled: fullDateStr < todayDateStr
    });
  }

  const formatDisplayDateBR = (dateString: string) => {
    if (!dateString) return '';
    try {
      const parts = dateString.split('-');
      if (parts.length === 3) {
        const dObj = new Date(parseInt(parts[0], 10), parseInt(parts[1], 10) - 1, parseInt(parts[2], 10));
        const day = dObj.getDate();
        const month = monthNames[dObj.getMonth()];
        const year = dObj.getFullYear();
        return `${day} de ${month} de ${year}`;
      }
    } catch (e) {
      return dateString;
    }
    return dateString;
  };

  const isCloseDate20Days = (dateString: string) => {
    if (!dateString) return false;
    try {
      const currentObj = new Date(todayYear, todayMonth, todayDay);
      const parts = dateString.split('-');
      const targetObj = new Date(parseInt(parts[0], 10), parseInt(parts[1], 10) - 1, parseInt(parts[2], 10));
      const diffTime = targetObj.getTime() - currentObj.getTime();
      const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
      return diffDays >= 0 && diffDays <= 20;
    } catch (e) {
      return false;
    }
  };

  const selectedIsClose = showCloseWarning && selectedDate ? isCloseDate20Days(selectedDate) : false;

  return (
    <div className="w-full flex flex-col space-y-4" id="custom-calendar-component">
      {/* Calendar card exactly like the screenshot layout */}
      <div className="bg-white border border-gray-150 rounded-[32px] p-6 shadow-xl flex flex-col items-center">
        
        {/* Month Selector Header */}
        <div className="w-full flex items-center justify-between px-3 pb-5 border-b border-gray-100 mb-5">
          <button
            type="button"
            onClick={handlePrevMonth}
            className="w-10 h-10 rounded-full flex items-center justify-center hover:bg-gray-100 text-neutral-500 hover:text-neutral-800 transition-colors cursor-pointer"
          >
            <ChevronLeft className="w-5 h-5 stroke-[2.5]" />
          </button>
          
          <span className="font-sans font-extrabold text-base text-neutral-700 lowercase tracking-wide">
            {monthNames[currentMonth]} {currentYear}
          </span>

          <button
            type="button"
            onClick={handleNextMonth}
            className="w-10 h-10 rounded-full flex items-center justify-center hover:bg-gray-100 text-neutral-500 hover:text-neutral-800 transition-colors cursor-pointer"
          >
            <ChevronRight className="w-5 h-5 stroke-[2.5]" />
          </button>
        </div>

        {/* Days of week lowercase */}
        <div className="grid grid-cols-7 gap-y-2 w-full text-center mb-4">
          {weekdayHeader.map((d) => (
            <span key={d} className="text-neutral-500 font-sans text-[13px] font-semibold">
              {d}
            </span>
          ))}
        </div>

        {/* Days grid matching screenshot */}
        <div className="grid grid-cols-7 gap-x-1 gap-y-4 w-full text-center text-[15px] font-bold">
          {cells.map((cell, idx) => {
            const isSelected = selectedDate === cell.dateStr;
            
            let textClass = 'text-neutral-800 hover:text-[#FF5D22]';
            if (!cell.isCurrentMonth) {
              textClass = 'text-neutral-300';
            }
            if (cell.isDisabled) {
              textClass = 'text-neutral-200 line-through cursor-not-allowed';
            }

            return (
              <button
                key={`${cell.dateStr}-${idx}`}
                type="button"
                disabled={cell.isDisabled}
                onClick={() => {
                  onDateSelect(cell.dateStr);
                }}
                className={`w-11 h-11 mx-auto rounded-2xl flex items-center justify-center transition-all ${
                  isSelected
                    ? 'bg-[#FF5D22] text-white font-black shadow-[0_5px_15px_rgba(255,93,34,0.3)] scale-105'
                    : cell.isDisabled
                    ? ''
                    : 'hover:bg-neutral-100 cursor-pointer'
                } ${textClass}`}
              >
                {cell.dayNum}
              </button>
            );
          })}
        </div>

        {/* Display selected date capsule just below days grid inside the calendar card */}
        {selectedDate && (
          <div className="mt-6 flex justify-center w-full" id="selected-date-capsule">
            <div className="border border-[#FF5D22]/30 bg-[#FFF7ED] text-[#FF5D22] font-sans font-bold text-xs px-5 py-2 rounded-full text-center">
              {formatDisplayDateBR(selectedDate)}
            </div>
          </div>
        )}

        {/* Warning card inside the white calendar popover card */}
        {selectedDate && selectedIsClose && (
          <div className="w-full mt-5 bg-[#FEFCE8] border border-amber-300 p-5 rounded-[24px] space-y-4 text-left shadow-sm animate-fadeIn" id="calendar-warning-inner-box">
            <p className="text-[#854D0E] text-xs md:text-sm leading-relaxed font-sans font-bold text-center md:text-left">
              Essa data está muito próxima! Podemos ajustar o treino, mas será um desafio. Topa?
            </p>
            
            <div className="flex gap-3 justify-center md:justify-start">
              <button
                type="button"
                onClick={() => {
                  onDateSelect('');
                  setIsTopaChallenge(false);
                }}
                className="flex-1 max-w-[130px] bg-[#E2E8F0] hover:bg-[#CBD5E1] text-[#1E293B] py-2.5 rounded-xl text-xs font-sans font-extrabold uppercase tracking-wider transition-all cursor-pointer text-center"
              >
                Escolher outra
              </button>
              <button
                type="button"
                onClick={() => {
                  setIsTopaChallenge(true);
                }}
                className={`flex-1 max-w-[130px] py-2.5 rounded-xl text-xs font-sans font-extrabold uppercase tracking-wider transition-all cursor-pointer text-white text-center ${
                  isTopaChallenge 
                    ? 'bg-green-600 border border-green-500/30' 
                    : 'bg-[#FF5D22] hover:bg-[#FF4A09]'
                }`}
              >
                {isTopaChallenge ? '✓ Topado!' : 'Topa!'}
              </button>
            </div>
          </div>
        )}

      </div>
    </div>
  );
}
