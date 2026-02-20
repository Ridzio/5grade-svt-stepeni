/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect, useMemo } from 'react';
import { 
  Calculator, 
  MoveRight, 
  Variable, 
  RefreshCw, 
  CheckCircle2, 
  XCircle,
  Play,
  Pause,
  RotateCcw,
  Info
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

// --- Types ---
type Tab = 'formulas' | 'arithmetic' | 'simulation' | 'tasks';

// --- Components ---

const Card = ({ children, title, icon: Icon }: { children: React.ReactNode; title: string; icon: any }) => (
  <div className="bg-white border border-zinc-200 rounded-xl shadow-sm overflow-hidden">
    <div className="px-4 py-3 border-bottom border-zinc-100 bg-zinc-50 flex items-center gap-2">
      <Icon className="w-4 h-4 text-zinc-500" />
      <h3 className="text-sm font-semibold text-zinc-700 uppercase tracking-wider">{title}</h3>
    </div>
    <div className="p-6">
      {children}
    </div>
  </div>
);

const InputField = ({ label, value, onChange, unit }: { label: string; value: number | string; onChange: (val: string) => void; unit?: string }) => (
  <div className="flex flex-col gap-1.5">
    <label className="text-xs font-medium text-zinc-500 uppercase tracking-tight italic">{label}</label>
    <div className="relative">
      <input
        type="number"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="w-full px-3 py-2 bg-zinc-50 border border-zinc-200 rounded-lg text-zinc-900 font-mono focus:outline-none focus:ring-2 focus:ring-zinc-900/10 transition-all"
      />
      {unit && (
        <span className="absolute right-3 top-1/2 -translate-y-1/2 text-[10px] font-bold text-zinc-400 uppercase">
          {unit}
        </span>
      )}
    </div>
  </div>
);

export default function App() {
  const [activeTab, setActiveTab] = useState<Tab>('formulas');
  
  // Formula State: s = vt
  const [motionV, setMotionV] = useState<number>(80);
  const [motionT, setMotionT] = useState<number>(6);
  const motionS = useMemo(() => motionV * motionT, [motionV, motionT]);

  // Formula State: s = 100 + vt
  const [offsetV, setOffsetV] = useState<number>(5);
  const [offsetT, setOffsetT] = useState<number>(3);
  const offsetS = useMemo(() => 100 + offsetV * offsetT, [offsetV, offsetT]);

  // Arithmetic State
  const [userAnswer, setUserAnswer] = useState<string>('');
  const [feedback, setFeedback] = useState<'correct' | 'incorrect' | null>(null);
  const [currentProblemIndex, setCurrentProblemIndex] = useState(0);

  const problems = [
    { q: "55² - 17²", a: 55*55 - 17*17 },
    { q: "14² + 15²", a: 14*14 + 15*15 },
    { q: "31 + 13²", a: 31 + 13*13 },
    { q: "4 * 14²", a: 4 * 14*14 },
    { q: "35³ + 125", a: Math.pow(35, 3) + 125 },
    { q: "9³ - 17 * 27", a: Math.pow(9, 3) - 17 * 27 },
    { q: "(8³ - 12) / 4", a: (Math.pow(8, 3) - 12) / 4 },
    { q: "5³ + 5²", a: Math.pow(5, 3) + Math.pow(5, 2) },
  ];

  const checkArithmetic = () => {
    if (parseFloat(userAnswer) === problems[currentProblemIndex].a) {
      setFeedback('correct');
      setTimeout(() => {
        setFeedback(null);
        setUserAnswer('');
        setCurrentProblemIndex((prev) => (prev + 1) % problems.length);
      }, 1500);
    } else {
      setFeedback('incorrect');
      setTimeout(() => setFeedback(null), 1000);
    }
  };

  // Simulation State
  const [simRunning, setSimRunning] = useState(false);
  const [simTime, setSimTime] = useState(0);
  const [simV, setSimV] = useState(20);
  const [simV2, setSimV2] = useState(15);
  const [simType, setSimType] = useState<'simple' | 'approaching' | 'chasing'>('simple');
  const [simInitialDist, setSimInitialDist] = useState(30);

  const simProgress = useMemo(() => simTime * simV, [simTime, simV]);
  const simProgress2 = useMemo(() => simTime * simV2, [simTime, simV2]);

  // Tasks State
  const [taskAnswers, setTaskAnswers] = useState<Record<string, string>>({});
  const [taskFeedback, setTaskFeedback] = useState<Record<string, 'correct' | 'incorrect' | null>>({});

  const formulaTasks = [
    {
      id: '1a',
      formula: 's = vt',
      text: 'а) путь (s), если v = 80 км/ч и t = 6 ч',
      correct: 480,
      unit: 'км'
    },
    {
      id: '1b',
      formula: 's = vt',
      text: 'б) скорость (v), если s = 120 км и t = 5 ч',
      correct: 24,
      unit: 'км/ч'
    },
    {
      id: '1c',
      formula: 's = vt',
      text: 'в) время (t), если s = 60 км и v = 15 км/ч',
      correct: 4,
      unit: 'ч'
    },
    {
      id: '2a',
      formula: 's = 100 + vt',
      text: 'а) расстояние (s), если v = 5 км/ч и t = 3 ч',
      correct: 115,
      unit: 'км'
    },
    {
      id: '2b',
      formula: 's = 100 + vt',
      text: 'б) время (t), если v = 12 км/ч и s = 160 км',
      correct: 5,
      unit: 'ч'
    },
    {
      id: '2c',
      formula: 's = 100 + vt',
      text: 'в) скорость (v), если s = 145 км и t = 15 ч',
      correct: 3,
      unit: 'км/ч'
    },
    {
      id: '168',
      formula: 's = vt',
      text: '168. Катер за 2 ч прошел 48 км, а теплоход за 3 ч – 54 км. На сколько скорость катера больше скорости теплохода?',
      correct: 6,
      unit: 'км/ч'
    },
    {
      id: '169',
      formula: 's = vt',
      text: '169. Автомобиль за 4 ч проехал 288 км. Какое расстояние проедет автомобиль за 7 ч, если будет двигаться с той же скоростью?',
      correct: 504,
      unit: 'км'
    },
    {
      id: '170',
      formula: 's = vt',
      text: '170. Расстояние 240 км автомобиль прошел за 4 ч. Сколько времени потребуется на это расстояние, если увеличить скорость на 20 км/ч?',
      correct: 3,
      unit: 'ч'
    },
    {
      id: 'cyclists',
      formula: 'v_approach',
      text: 'Два велосипедиста выехали одновременно навстречу друг другу. Скорости 12.8 км/ч и 10.5 км/ч. Через 0.6 ч они встретились. Какое расстояние было между ними в начале?',
      correct: 13.98,
      unit: 'км'
    },
    {
      id: 'trains_opp',
      formula: 'v_approach',
      text: 'Со станции одновременно в противоположных направлениях вышли 2 поезда. Скорости 65 км/ч и 72 км/ч. Какое расстояние будет между поездами через 3 ч?',
      correct: 411,
      unit: 'км'
    },
    {
      id: 'trains_chase',
      formula: 'v_chase',
      text: 'Из одного города в одном направлении вышли 2 поезда. Скорость первого 60 км/ч, второго – 90 км/ч, и он вышел на 2 ч позже. Через сколько часов второй поезд поравняется с первым?',
      correct: 4,
      unit: 'ч'
    },
    {
      id: 'bus_chase',
      formula: 'v_chase',
      text: 'Автобус и микроавтобус (63 км/ч) едут в одном направлении. Микроавтобус на 16 км ближе к цели. Через какое время автобус поравняется, если его скорость больше на 4 км/ч?',
      correct: 4,
      unit: 'ч'
    }
  ];

  const checkTask = (id: string, correct: number) => {
    const val = parseFloat(taskAnswers[id]);
    if (val === correct) {
      setTaskFeedback(prev => ({ ...prev, [id]: 'correct' }));
    } else {
      setTaskFeedback(prev => ({ ...prev, [id]: 'incorrect' }));
      setTimeout(() => setTaskFeedback(prev => ({ ...prev, [id]: null })), 1000);
    }
  };

  const handleStart = () => {
    if (!simRunning) {
      setSimTime(0);
    }
    setSimRunning(!simRunning);
  };

  useEffect(() => {
    let interval: any;
    if (simRunning) {
      interval = setInterval(() => {
        setSimTime((t) => {
          const nextT = t + 0.05;
          const p1 = nextT * simV;
          const p2 = nextT * simV2;

          if (simType === 'simple') {
            if (p1 >= 100) {
              setSimRunning(false);
              return 100 / (simV || 1);
            }
          } else if (simType === 'approaching') {
            if (p1 + p2 >= 100) {
              setSimRunning(false);
              return 100 / ((simV + simV2) || 1);
            }
          } else if (simType === 'chasing') {
            if (simV > simV2 && p1 >= p2 + simInitialDist) {
              setSimRunning(false);
              return simInitialDist / (simV - simV2);
            }
            if (p1 >= 100 && (p2 + simInitialDist) >= 100) {
              setSimRunning(false);
            }
          }
          return nextT;
        });
      }, 50);
    }
    return () => clearInterval(interval);
  }, [simRunning, simV, simV2, simType, simInitialDist]);

  const tabs: {id: Tab, label: string}[] = [
    { id: 'formulas', label: 'Формулы' },
    { id: 'tasks', label: 'Задачи' },
    { id: 'arithmetic', label: 'Арифметика' },
    { id: 'simulation', label: 'Симуляция' }
  ];

  return (
    <div className="min-h-screen bg-[#E4E3E0] text-[#141414] font-sans selection:bg-zinc-900 selection:text-white">
      {/* Header */}
      <header className="border-b border-[#141414] px-8 py-6 flex justify-between items-end">
        <div>
          <h1 className="text-4xl font-bold tracking-tighter uppercase">МатЛаб <span className="font-serif italic font-normal lowercase opacity-50">v1.0</span></h1>
          <p className="text-xs font-mono uppercase tracking-widest mt-1 opacity-60">Движок формул и арифметических вычислений</p>
        </div>
        <nav className="flex gap-8">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`text-xs font-bold uppercase tracking-widest pb-1 border-b-2 transition-all ${
                activeTab === tab.id ? 'border-[#141414] opacity-100' : 'border-transparent opacity-40 hover:opacity-70'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </nav>
      </header>

      <main className="max-w-6xl mx-auto p-8">
        <AnimatePresence mode="wait">
          {activeTab === 'formulas' && (
            <motion.div
              key="formulas"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              className="grid grid-cols-1 md:grid-cols-2 gap-8"
            >
              <Card title="Формула движения" icon={MoveRight}>
                <div className="space-y-6">
                  <div className="bg-zinc-900 text-white p-4 rounded-lg flex items-center justify-center gap-4">
                    <span className="text-2xl font-serif italic">s = v · t</span>
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <InputField label="Скорость (v)" value={motionV} onChange={(v) => setMotionV(Number(v))} unit="км/ч" />
                    <InputField label="Время (t)" value={motionT} onChange={(t) => setMotionT(Number(t))} unit="ч" />
                  </div>
                  <div className="pt-4 border-t border-zinc-100">
                    <div className="flex justify-between items-center">
                      <span className="text-xs font-bold uppercase text-zinc-400">Пройденный путь (s)</span>
                      <span className="text-3xl font-mono font-bold">{motionS} <span className="text-sm font-normal text-zinc-400">км</span></span>
                    </div>
                  </div>
                </div>
              </Card>

              <Card title="Линейное смещение" icon={Variable}>
                <div className="space-y-6">
                  <div className="bg-zinc-900 text-white p-4 rounded-lg flex items-center justify-center gap-4">
                    <span className="text-2xl font-serif italic">s = 100 + v · t</span>
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <InputField label="Скорость (v)" value={offsetV} onChange={(v) => setOffsetV(Number(v))} unit="км/ч" />
                    <InputField label="Время (t)" value={offsetT} onChange={(t) => setOffsetT(Number(t))} unit="ч" />
                  </div>
                  <div className="pt-4 border-t border-zinc-100">
                    <div className="flex justify-between items-center">
                      <span className="text-xs font-bold uppercase text-zinc-400">Общее расстояние (s)</span>
                      <span className="text-3xl font-mono font-bold">{offsetS} <span className="text-sm font-normal text-zinc-400">км</span></span>
                    </div>
                  </div>
                </div>
              </Card>

              <Card title="Встречное движение" icon={MoveRight}>
                <div className="space-y-6">
                  <div className="bg-zinc-900 text-white p-4 rounded-lg flex flex-col items-center justify-center gap-2">
                    <span className="text-xl font-serif italic">v_сбл = v₁ + v₂</span>
                    <span className="text-xl font-serif italic">s = (v₁ + v₂) · t</span>
                  </div>
                  <p className="text-xs text-zinc-500 italic">Скорость сближения — это сумма скоростей объектов, движущихся навстречу друг другу.</p>
                </div>
              </Card>

              <Card title="Движение вдогонку" icon={Variable}>
                <div className="space-y-6">
                  <div className="bg-zinc-900 text-white p-4 rounded-lg flex flex-col items-center justify-center gap-2">
                    <span className="text-xl font-serif italic">v_сбл = v₁ - v₂</span>
                    <span className="text-xl font-serif italic">t = s_нач / (v₁ - v₂)</span>
                  </div>
                  <p className="text-xs text-zinc-500 italic">Скорость сближения при движении в одном направлении — это разность скоростей (быстрый минус медленный).</p>
                </div>
              </Card>

              <div className="md:col-span-2">
                <div className="bg-zinc-100 border border-zinc-200 p-4 rounded-lg flex items-start gap-3">
                  <Info className="w-5 h-5 text-zinc-400 mt-0.5" />
                  <p className="text-xs text-zinc-500 leading-relaxed">
                    На основе задач 145 и 149. Эти формулы демонстрируют зависимость между расстоянием, скоростью и временем. 
                    Формула со смещением представляет начальное расстояние в 100 км от точки отсчета.
                  </p>
                </div>
              </div>
            </motion.div>
          )}

          {activeTab === 'tasks' && (
            <motion.div
              key="tasks"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              className="space-y-8"
            >
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <Card title="Задачи на s = vt" icon={MoveRight}>
                  <div className="space-y-6">
                    {formulaTasks.filter(t => t.formula === 's = vt').map(task => (
                      <div key={task.id} className="p-4 bg-zinc-50 rounded-lg border border-zinc-100 space-y-3">
                        <p className="text-sm font-medium text-zinc-700">{task.text}</p>
                        <div className="flex gap-2">
                          <div className="relative flex-1">
                            <input
                              type="number"
                              placeholder="Ответ..."
                              value={taskAnswers[task.id] || ''}
                              onChange={(e) => setTaskAnswers(prev => ({ ...prev, [task.id]: e.target.value }))}
                              className="w-full px-3 py-2 bg-white border border-zinc-200 rounded-lg text-sm font-mono focus:outline-none focus:ring-2 focus:ring-zinc-900/10"
                            />
                            <div className="absolute right-2 top-1/2 -translate-y-1/2">
                              {taskFeedback[task.id] === 'correct' && <CheckCircle2 className="w-4 h-4 text-emerald-500" />}
                              {taskFeedback[task.id] === 'incorrect' && <XCircle className="w-4 h-4 text-rose-500" />}
                            </div>
                          </div>
                          <button
                            onClick={() => checkTask(task.id, task.correct)}
                            className="px-4 py-2 bg-zinc-900 text-white text-xs font-bold uppercase rounded-lg hover:bg-zinc-800 transition-colors"
                          >
                            ОК
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                </Card>

                <Card title="Задачи на s = 100 + vt" icon={Variable}>
                  <div className="space-y-6">
                    {formulaTasks.filter(t => t.formula === 's = 100 + vt').map(task => (
                      <div key={task.id} className="p-4 bg-zinc-50 rounded-lg border border-zinc-100 space-y-3">
                        <p className="text-sm font-medium text-zinc-700">{task.text}</p>
                        <div className="flex gap-2">
                          <div className="relative flex-1">
                            <input
                              type="number"
                              placeholder="Ответ..."
                              value={taskAnswers[task.id] || ''}
                              onChange={(e) => setTaskAnswers(prev => ({ ...prev, [task.id]: e.target.value }))}
                              className="w-full px-3 py-2 bg-white border border-zinc-200 rounded-lg text-sm font-mono focus:outline-none focus:ring-2 focus:ring-zinc-900/10"
                            />
                            <div className="absolute right-2 top-1/2 -translate-y-1/2">
                              {taskFeedback[task.id] === 'correct' && <CheckCircle2 className="w-4 h-4 text-emerald-500" />}
                              {taskFeedback[task.id] === 'incorrect' && <XCircle className="w-4 h-4 text-rose-500" />}
                            </div>
                          </div>
                          <button
                            onClick={() => checkTask(task.id, task.correct)}
                            className="px-4 py-2 bg-zinc-900 text-white text-xs font-bold uppercase rounded-lg hover:bg-zinc-800 transition-colors"
                          >
                            ОК
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                </Card>

                <Card title="Встречное и вдогонку" icon={Calculator}>
                  <div className="space-y-6">
                    {formulaTasks.filter(t => t.formula === 'v_approach' || t.formula === 'v_chase').map(task => (
                      <div key={task.id} className="p-4 bg-zinc-50 rounded-lg border border-zinc-100 space-y-3">
                        <p className="text-sm font-medium text-zinc-700">{task.text}</p>
                        <div className="flex gap-2">
                          <div className="relative flex-1">
                            <input
                              type="number"
                              placeholder="Ответ..."
                              value={taskAnswers[task.id] || ''}
                              onChange={(e) => setTaskAnswers(prev => ({ ...prev, [task.id]: e.target.value }))}
                              className="w-full px-3 py-2 bg-white border border-zinc-200 rounded-lg text-sm font-mono focus:outline-none focus:ring-2 focus:ring-zinc-900/10"
                            />
                            <div className="absolute right-2 top-1/2 -translate-y-1/2">
                              {taskFeedback[task.id] === 'correct' && <CheckCircle2 className="w-4 h-4 text-emerald-500" />}
                              {taskFeedback[task.id] === 'incorrect' && <XCircle className="w-4 h-4 text-rose-500" />}
                            </div>
                          </div>
                          <button
                            onClick={() => checkTask(task.id, task.correct)}
                            className="px-4 py-2 bg-zinc-900 text-white text-xs font-bold uppercase rounded-lg hover:bg-zinc-800 transition-colors"
                          >
                            ОК
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                </Card>
              </div>
            </motion.div>
          )}

          {activeTab === 'arithmetic' && (
            <motion.div
              key="arithmetic"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              className="max-w-2xl mx-auto"
            >
              <Card title="Арифметическая практика" icon={Calculator}>
                <div className="space-y-8 text-center">
                  <div className="py-12">
                    <span className="text-xs font-bold uppercase tracking-[0.2em] text-zinc-400 block mb-4">Вычислите значение:</span>
                    <h2 className="text-6xl font-serif italic tracking-tight">{problems[currentProblemIndex].q}</h2>
                  </div>

                  <div className="flex gap-4 max-w-sm mx-auto">
                    <div className="relative flex-1">
                      <input
                        type="number"
                        placeholder="Результат..."
                        value={userAnswer}
                        onChange={(e) => setUserAnswer(e.target.value)}
                        onKeyDown={(e) => e.key === 'Enter' && checkArithmetic()}
                        className="w-full px-6 py-4 bg-zinc-50 border-2 border-zinc-200 rounded-xl text-2xl font-mono focus:outline-none focus:border-zinc-900 transition-all"
                      />
                      <div className="absolute right-4 top-1/2 -translate-y-1/2">
                        {feedback === 'correct' && <CheckCircle2 className="w-6 h-6 text-emerald-500" />}
                        {feedback === 'incorrect' && <XCircle className="w-6 h-6 text-rose-500" />}
                      </div>
                    </div>
                    <button
                      onClick={checkArithmetic}
                      className="px-8 py-4 bg-zinc-900 text-white rounded-xl font-bold uppercase tracking-widest hover:bg-zinc-800 transition-colors"
                    >
                      Проверить
                    </button>
                  </div>

                  <div className="flex justify-center gap-2">
                    {problems.map((_, i) => (
                      <div 
                        key={i} 
                        className={`w-2 h-2 rounded-full transition-all ${i === currentProblemIndex ? 'bg-zinc-900 w-6' : 'bg-zinc-200'}`} 
                      />
                    ))}
                  </div>
                </div>
              </Card>
            </motion.div>
          )}

          {activeTab === 'simulation' && (
            <motion.div
              key="simulation"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              className="space-y-8"
            >
              <div className="flex gap-4 mb-4">
                {(['simple', 'approaching', 'chasing'] as const).map((type) => (
                  <button
                    key={type}
                    onClick={() => {
                      setSimType(type);
                      setSimProgress(0);
                      setSimProgress2(0);
                      setSimRunning(false);
                    }}
                    className={`px-4 py-2 rounded-lg text-xs font-bold uppercase tracking-widest transition-all ${
                      simType === type ? 'bg-zinc-900 text-white' : 'bg-zinc-100 text-zinc-400 hover:bg-zinc-200'
                    }`}
                  >
                    {type === 'simple' ? 'Один объект' : type === 'approaching' ? 'Навстречу' : 'Вдогонку'}
                  </button>
                ))}
              </div>

              <Card title="Симулятор движения" icon={Play}>
                <div className="space-y-12">
                  {/* Track */}
                  <div className="relative h-32 bg-zinc-100 rounded-2xl border-2 border-dashed border-zinc-300 overflow-hidden">
                    {/* Grid Lines */}
                    <div className="absolute inset-0 flex justify-between px-4 pointer-events-none">
                      {[...Array(11)].map((_, i) => (
                        <div key={i} className="h-full w-px bg-zinc-200 flex flex-col justify-end pb-2">
                          <span className="text-[10px] font-mono text-zinc-400 -translate-x-1/2">{i * 10}</span>
                        </div>
                      ))}
                    </div>

                    {/* Object 1 */}
                    <motion.div 
                      className="absolute top-1/3 -translate-y-1/2 w-16 h-8 bg-zinc-900 rounded-lg flex items-center justify-center shadow-xl z-10"
                      style={{ left: `${Math.min(110, simProgress)}%` }}
                    >
                      <span className="text-[8px] text-white font-bold">V1</span>
                    </motion.div>

                    {/* Object 2 (Conditional) */}
                    {simType !== 'simple' && (
                      <motion.div 
                        className={`absolute bottom-1/3 translate-y-1/2 w-16 h-8 rounded-lg flex items-center justify-center shadow-xl z-10 ${
                          simType === 'approaching' ? 'bg-emerald-600' : 'bg-rose-600'
                        }`}
                        style={{ 
                          left: simType === 'approaching' ? 'auto' : `${Math.min(110, simProgress2 + simInitialDist)}%`,
                          right: simType === 'approaching' ? `${Math.min(110, simProgress2)}%` : 'auto',
                        }}
                      >
                        <span className="text-[8px] text-white font-bold">V2</span>
                      </motion.div>
                    )}

                    {/* Progress Fills */}
                    <div 
                      className="absolute inset-y-0 left-0 bg-zinc-900/5 transition-all duration-50"
                      style={{ width: `${simProgress}%` }}
                    />
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-end">
                    <div className="space-y-4">
                      <InputField label="Скорость V1" value={simV} onChange={(v) => setSimV(Number(v))} unit="ед/с" />
                      {simType !== 'simple' && (
                        <InputField label="Скорость V2" value={simV2} onChange={(v) => setSimV2(Number(v))} unit="ед/с" />
                      )}
                      {simType === 'chasing' && (
                        <InputField label="Нач. дистанция" value={simInitialDist} onChange={(v) => setSimInitialDist(Number(v))} unit="ед" />
                      )}
                    </div>
                    
                    <div className="flex gap-2">
                      <button
                        onClick={handleStart}
                        className={`flex-1 flex items-center justify-center gap-2 px-6 py-3 rounded-xl font-bold uppercase tracking-widest transition-all ${
                          simRunning 
                            ? 'bg-zinc-200 text-zinc-600' 
                            : 'bg-zinc-900 text-white hover:bg-zinc-800'
                        }`}
                      >
                        {simRunning ? <><Pause className="w-4 h-4" /> Пауза</> : <><Play className="w-4 h-4" /> Старт</>}
                      </button>
                      <button
                        onClick={() => {
                          setSimRunning(false);
                          setSimTime(0);
                        }}
                        className="p-3 bg-zinc-100 text-zinc-500 rounded-xl hover:bg-zinc-200 transition-all"
                      >
                        <RotateCcw className="w-5 h-5" />
                      </button>
                    </div>

                    <div className="bg-zinc-50 p-4 rounded-xl border border-zinc-200">
                      <div className="flex justify-between items-center mb-1">
                        <span className="text-[10px] font-bold text-zinc-400 uppercase">Позиция V1</span>
                        <span className="text-xs font-mono font-bold">{Math.min(100, simProgress).toFixed(1)}%</span>
                      </div>
                      <div className="w-full h-1.5 bg-zinc-200 rounded-full overflow-hidden mb-4">
                        <div className="h-full bg-zinc-900" style={{ width: `${Math.min(100, simProgress)}%` }} />
                      </div>
                      
                      {simType !== 'simple' && (
                        <>
                          <div className="flex justify-between items-center mb-1">
                            <span className="text-[10px] font-bold text-zinc-400 uppercase">Позиция V2</span>
                            <span className="text-xs font-mono font-bold">
                              {simType === 'approaching' 
                                ? Math.max(0, 100 - simProgress2).toFixed(1) 
                                : Math.min(100, simProgress2 + simInitialDist).toFixed(1)}%
                            </span>
                          </div>
                          <div className="w-full h-1.5 bg-zinc-200 rounded-full overflow-hidden">
                            <div 
                              className={`h-full ${simType === 'approaching' ? 'bg-emerald-600' : 'bg-rose-600'}`} 
                              style={{ 
                                width: simType === 'approaching' 
                                  ? `${Math.max(0, 100 - simProgress2)}%` 
                                  : `${Math.min(100, simProgress2 + simInitialDist)}%` 
                              }} 
                            />
                          </div>
                        </>
                      )}
                    </div>
                  </div>
                </div>
              </Card>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {[
                  { label: "Скорость V1", val: simV, unit: "ед/с" },
                  { label: "Прошедшее время", val: simTime.toFixed(2), unit: "с" },
                  { label: "Общий путь V1", val: simProgress.toFixed(0), unit: "ед" }
                ].map((stat, i) => (
                  <div key={i} className="bg-white p-6 rounded-xl border border-zinc-200 shadow-sm">
                    <span className="text-[10px] font-bold text-zinc-400 uppercase tracking-widest block mb-1">{stat.label}</span>
                    <div className="flex items-baseline gap-2">
                      <span className="text-3xl font-mono font-bold">{stat.val}</span>
                      <span className="text-xs text-zinc-400 uppercase">{stat.unit}</span>
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </main>

      {/* Footer */}
      <footer className="fixed bottom-0 left-0 right-0 border-t border-[#141414] bg-[#E4E3E0] px-8 py-4 flex justify-between items-center z-50">
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-2">
            <div className="w-2 h-2 bg-emerald-500 rounded-full animate-pulse" />
            <span className="text-[10px] font-bold uppercase tracking-widest opacity-60">Система готова</span>
          </div>
          <div className="h-4 w-px bg-zinc-300" />
          <span className="text-[10px] font-mono opacity-40">LAT: 37.78193 | LNG: -122.40476</span>
        </div>
        <div className="flex gap-6">
          <a href="#" className="text-[10px] font-bold uppercase tracking-widest opacity-40 hover:opacity-100 transition-opacity">Документация</a>
          <a href="#" className="text-[10px] font-bold uppercase tracking-widest opacity-40 hover:opacity-100 transition-opacity">Исходный код</a>
        </div>
      </footer>
    </div>
  );
}
