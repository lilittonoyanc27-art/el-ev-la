import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  BookOpen, 
  User, 
  Users, 
  Info, 
  ChevronRight, 
  Star,
  CheckCircle2,
  Sparkles,
  ShieldCheck,
  RotateCcw
} from 'lucide-react';

// --- Types ---

type Section = 'intro' | 'singular' | 'plural' | 'rules' | 'exercise';

interface ArticleData {
  spanish: string;
  armenian: string;
  description: string;
  example: string;
  exampleTranslation: string;
  gender: 'masculine' | 'feminine';
}

interface ExerciseQuestion {
  word: string;
  translation: string;
  options: string[];
  correct: string;
  hint: string;
}

// --- Data ---

const SINGULAR_ARTICLES: ArticleData[] = [
  { 
    spanish: "el", 
    armenian: "Արական սեռ (եզակի)", 
    description: "Օգտագործվում է արական սեռի եզակի գոյականների հետ:", 
    example: "el libro", 
    exampleTranslation: "գիրքը" ,
    gender: 'masculine'
  },
  { 
    spanish: "la", 
    armenian: "Իգական սեռ (եզակի)", 
    description: "Օգտագործվում է իգական սեռի եզակի գոյականների հետ:", 
    example: "la mesa", 
    exampleTranslation: "սեղանը",
    gender: 'feminine'
  }
];

const PLURAL_ARTICLES: ArticleData[] = [
  { 
    spanish: "los", 
    armenian: "Արական սեռ (հոգնակի)", 
    description: "Օգտագործվում է արական սեռի հոգնակի գոյականների հետ:", 
    example: "los libros", 
    exampleTranslation: "գրքերը",
    gender: 'masculine'
  },
  { 
    spanish: "las", 
    armenian: "Իգական սեռ (հոգնակի)", 
    description: "Օգտագործվում է իգական սեռի հոգնակի գոյականների հետ:", 
    example: "las mesas", 
    exampleTranslation: "սեղանները",
    gender: 'feminine'
  }
];

const ARTICLE_EXERCISES: ExerciseQuestion[] = [
  {
    word: "casa",
    translation: "տուն",
    options: ["el", "la"],
    correct: "la",
    hint: "Իսպաներենում 'casa'-ն իգական սեռի է (ավարտվում է -a-ով):"
  },
  {
    word: "perro",
    translation: "շուն",
    options: ["el", "la"],
    correct: "el",
    hint: "Արական սեռի բառերը հաճախ ավարտվում են -o-ով:"
  },
  {
    word: "flores",
    translation: "ծաղիկներ",
    options: ["los", "las"],
    correct: "las",
    hint: "'Flor' (ծաղիկ) բառը իգական սեռի է, հոգնակին կլինի 'las flores':"
  },
  {
    word: "gatos",
    translation: "կատուներ",
    options: ["los", "las"],
    correct: "los",
    hint: "Արական սեռի հոգնակի թիվը նշելու համար օգտագործում ենք 'los':"
  },
  {
    word: "manzana",
    translation: "խնձոր",
    options: ["el", "la"],
    correct: "la",
    hint: "Բառը ավարտվում է -a-ով, ուստի այն իգական սեռի է:"
  },
  {
    word: "coches",
    translation: "մեքենաներ",
    options: ["los", "las"],
    correct: "los",
    hint: "'Coche'-ն արական սեռի է, հոգնակին՝ 'los coches':"
  }
];

export default function App() {
  const [activeSection, setActiveSection] = useState<Section>('intro');
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState<string | null>(null);
  const [showFeedback, setShowFeedback] = useState(false);

  const handleAnswer = (option: string) => {
    if (showFeedback) return;
    setSelectedAnswer(option);
    setShowFeedback(true);
  };

  const nextQuestion = () => {
    setSelectedAnswer(null);
    setShowFeedback(false);
    setCurrentQuestion((prev) => (prev + 1) % ARTICLE_EXERCISES.length);
  };

  const renderContent = () => {
    switch (activeSection) {
      case 'intro':
        return (
          <motion.div 
            initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}
            className="space-y-8"
          >
            <div className="relative overflow-hidden bg-indigo-600 rounded-[40px] p-8 text-white shadow-2xl shadow-indigo-500/20">
              <Sparkles className="absolute top-4 right-4 w-12 h-12 text-white/20 animate-pulse" />
              <h2 className="text-4xl font-black mb-4 leading-tight">ԻՍՊԱՆԵՐԵՆԻ ԱՐՏԻԿԼՆԵՐԸ</h2>
              <p className="text-indigo-100 text-lg leading-relaxed font-medium">
                Արտիկլները փոքր բառեր են, որոնք դրվում են գոյականների առաջ և ցույց են տալիս դրանց սեռը (արական/իգական) և թիվը (եզակի/հոգնակի):
              </p>
            </div>

            <div className="grid grid-cols-1 gap-4">
              <div className="p-6 bg-white border border-slate-200 rounded-[32px] flex items-start gap-4">
                <div className="p-3 bg-blue-100 rounded-2xl">
                  <User className="w-6 h-6 text-blue-600" />
                </div>
                <div>
                  <h4 className="font-black text-slate-900 text-xl mb-1">Եզակի թիվ</h4>
                  <p className="text-slate-500 font-medium">el (արական), la (իգական):</p>
                </div>
              </div>
              <div className="p-6 bg-white border border-slate-200 rounded-[32px] flex items-start gap-4">
                <div className="p-3 bg-purple-100 rounded-2xl">
                  <Users className="w-6 h-6 text-purple-600" />
                </div>
                <div>
                  <h4 className="font-black text-slate-900 text-xl mb-1">Հոգնակի թիվ</h4>
                  <p className="text-slate-500 font-medium">los (արական), las (իգական):</p>
                </div>
              </div>
            </div>

            <button 
              onClick={() => setActiveSection('singular')}
              className="w-full py-6 bg-slate-900 text-white rounded-[32px] font-black text-xl flex items-center justify-center gap-3 hover:bg-slate-800 transition-all active:scale-95"
            >
              ՍԿՍԵԼ ՈՒՍՈՒՄՆԱՍԻՐՈՒԹՅՈՒՆԸ
              <ChevronRight className="w-6 h-6" />
            </button>
          </motion.div>
        );

      case 'singular':
        return (
          <motion.div 
            initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }}
            className="space-y-6"
          >
            <div className="flex items-center gap-3 mb-2">
              <div className="w-2 h-8 bg-blue-500 rounded-full" />
              <h2 className="text-3xl font-black text-slate-900 uppercase tracking-tight">ԵԶԱԿԻ ԱՐՏԻԿԼՆԵՐ</h2>
            </div>

            <div className="space-y-4">
              {SINGULAR_ARTICLES.map((p, i) => (
                <div key={i} className="bg-white border border-slate-200 rounded-[32px] p-6 shadow-sm hover:shadow-md transition-shadow">
                  <div className="flex justify-between items-center mb-4">
                    <span className="text-5xl font-black text-indigo-600">{p.spanish}</span>
                    <span className="px-4 py-1.5 bg-slate-100 rounded-full text-slate-600 font-black text-sm">{p.armenian}</span>
                  </div>
                  <p className="text-slate-600 font-medium mb-4 leading-relaxed">{p.description}</p>
                  <div className="bg-slate-50 rounded-2xl p-4 border border-slate-100">
                    <p className="text-indigo-600 font-black italic text-lg">"{p.example}"</p>
                    <p className="text-slate-400 text-sm font-bold mt-1">→ {p.exampleTranslation}</p>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
        );

      case 'plural':
        return (
          <motion.div 
            initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }}
            className="space-y-6"
          >
            <div className="flex items-center gap-3 mb-2">
              <div className="w-2 h-8 bg-purple-500 rounded-full" />
              <h2 className="text-3xl font-black text-slate-900 uppercase tracking-tight">ՀՈԳՆԱԿԻ ԱՐՏԻԿԼՆԵՐ</h2>
            </div>

            <div className="space-y-4">
              {PLURAL_ARTICLES.map((p, i) => (
                <div key={i} className="bg-white border border-slate-200 rounded-[32px] p-6 shadow-sm">
                  <div className="flex justify-between items-center mb-4">
                    <span className="text-5xl font-black text-purple-600">{p.spanish}</span>
                    <span className="px-4 py-1.5 bg-slate-100 rounded-full text-slate-600 font-black text-sm">{p.armenian}</span>
                  </div>
                  <p className="text-slate-600 font-medium mb-4 leading-relaxed">{p.description}</p>
                  <div className="bg-slate-50 rounded-2xl p-4 border border-slate-100">
                    <p className="text-purple-600 font-black italic text-lg">"{p.example}"</p>
                    <p className="text-slate-400 text-sm font-bold mt-1">→ {p.exampleTranslation}</p>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
        );

      case 'rules':
        return (
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }}
            className="space-y-8"
          >
            <div className="bg-amber-50 border border-amber-200 rounded-[40px] p-8">
              <div className="flex items-center gap-4 mb-6">
                <div className="p-3 bg-amber-500 rounded-2xl">
                  <Info className="w-8 h-8 text-white" />
                </div>
                <h2 className="text-3xl font-black text-amber-900 uppercase tracking-tight">ՍԵՌԻ ԿԱՆՈՆՆԵՐԸ</h2>
              </div>
              
              <div className="space-y-6">
                <div className="bg-white p-6 rounded-3xl border border-amber-100 shadow-sm">
                  <h4 className="text-xl font-black text-slate-900 mb-3">Ինչպե՞ս տարբերել սեռը:</h4>
                  <p className="text-slate-600 leading-relaxed font-medium">
                    Իսպաներենում բառերի վերջավորությունները հուշում են սեռը.
                  </p>
                  <ul className="mt-4 space-y-3">
                    <li className="flex items-center gap-3">
                      <CheckCircle2 className="w-5 h-5 text-blue-500" />
                      <span className="font-bold text-slate-700"><b>-o</b>-ով ավարտվող բառերը սովորաբար արական են (el/los):</span>
                    </li>
                    <li className="flex items-center gap-3">
                      <CheckCircle2 className="w-5 h-5 text-pink-500" />
                      <span className="font-bold text-slate-700"><b>-a</b>-ով ավարտվող բառերը սովորաբար իգական են (la/las):</span>
                    </li>
                  </ul>
                </div>

                <div className="bg-indigo-900 text-white p-8 rounded-[40px] relative overflow-hidden">
                  <Star className="absolute -bottom-4 -right-4 w-24 h-24 text-white/10 rotate-12" />
                  <h4 className="text-xl font-black mb-4">ՕՐԻՆԱԿՆԵՐ</h4>
                  <div className="space-y-4">
                    <div className="flex flex-col">
                      <span className="text-indigo-300 text-xs font-black uppercase tracking-widest mb-1">Արական</span>
                      <span className="text-2xl font-black">el perr<b>o</b>, los perr<b>os</b></span>
                    </div>
                    <div className="h-px bg-white/10" />
                    <div className="flex flex-col">
                      <span className="text-indigo-300 text-xs font-black uppercase tracking-widest mb-1">Իգական</span>
                      <span className="text-2xl font-black">la cas<b>a</b>, las cas<b>as</b></span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        );

      case 'exercise':
        const q = ARTICLE_EXERCISES[currentQuestion];
        return (
          <motion.div 
            initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}
            className="space-y-8"
          >
            <div className="bg-indigo-600 text-white rounded-[40px] p-8 relative overflow-hidden">
              <Star className="absolute top-4 right-4 w-12 h-12 text-white/10" />
              <h2 className="text-3xl font-black mb-2 uppercase tracking-tight">ՎԱՐԺՈՒԹՅՈՒՆ</h2>
              <p className="text-indigo-100 font-medium">Ընտրիր ճիշտ արտիկլը գոյականի համար:</p>
            </div>

            <div className="bg-white border border-slate-200 rounded-[40px] p-10 text-center space-y-6 shadow-sm">
              <div className="space-y-2">
                <h3 className="text-5xl font-black text-slate-900 tracking-tight">___ {q.word}</h3>
                <p className="text-slate-400 font-bold text-lg italic">({q.translation})</p>
              </div>

              <div className="grid grid-cols-2 gap-4 pt-4">
                {q.options.map((opt) => {
                  const isCorrect = opt === q.correct;
                  const isSelected = selectedAnswer === opt;
                  
                  let btnClass = "bg-slate-50 border-slate-200 text-slate-900";
                  if (showFeedback) {
                    if (isCorrect) btnClass = "bg-emerald-500 border-emerald-400 text-white";
                    else if (isSelected) btnClass = "bg-red-500 border-red-400 text-white";
                    else btnClass = "opacity-30";
                  }

                  return (
                    <button
                      key={opt}
                      onClick={() => handleAnswer(opt)}
                      className={`py-6 rounded-3xl font-black text-3xl border transition-all ${btnClass}`}
                    >
                      {opt}
                    </button>
                  );
                })}
              </div>

              <AnimatePresence>
                {showFeedback && (
                  <motion.div 
                    initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: 'auto' }}
                    className={`p-6 rounded-3xl text-left ${selectedAnswer === q.correct ? 'bg-emerald-50 text-emerald-800' : 'bg-red-50 text-red-800'}`}
                  >
                    <p className="font-bold flex items-center gap-2 mb-2">
                      {selectedAnswer === q.correct ? <CheckCircle2 className="w-5 h-5" /> : <Info className="w-5 h-5" />}
                      {selectedAnswer === q.correct ? 'ՃԻՇՏ Է!' : 'ՍԽԱԼ Է'}
                    </p>
                    <p className="text-sm font-medium opacity-80">{q.hint}</p>
                    <button 
                      onClick={nextQuestion}
                      className="mt-4 w-full py-3 bg-white/50 border border-current rounded-2xl font-black text-sm uppercase tracking-widest"
                    >
                      ՀԱՋՈՐԴԸ
                    </button>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </motion.div>
        );
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 font-sans selection:bg-indigo-100">
      {/* Sidebar / Navigation */}
      <nav className="fixed top-0 left-0 h-full w-20 md:w-72 bg-white border-r border-slate-200 z-50 flex flex-col p-4 md:p-8">
        <div className="mb-12 flex items-center gap-3">
          <div className="w-10 h-10 bg-indigo-600 rounded-2xl flex items-center justify-center shrink-0 shadow-lg shadow-indigo-600/20">
            <BookOpen className="w-6 h-6 text-white" />
          </div>
          <h1 className="hidden md:block text-xl font-black tracking-tighter uppercase">Spanish Guide</h1>
        </div>

        <div className="flex-1 space-y-2">
          {[
            { id: 'intro', icon: Sparkles, label: 'Ներածություն' },
            { id: 'singular', icon: User, label: 'Եզակի թիվ' },
            { id: 'plural', icon: Users, label: 'Հոգնակի թիվ' },
            { id: 'rules', icon: Info, label: 'Կանոններ' },
            { id: 'exercise', icon: Star, label: 'Վարժություն' },
          ].map((item) => (
            <button
              key={item.id}
              onClick={() => setActiveSection(item.id as Section)}
              className={`w-full flex items-center gap-4 p-4 rounded-2xl transition-all group ${
                activeSection === item.id 
                  ? 'bg-indigo-50 text-indigo-600' 
                  : 'text-slate-400 hover:bg-slate-50 hover:text-slate-600'
              }`}
            >
              <item.icon className={`w-6 h-6 shrink-0 ${activeSection === item.id ? 'text-indigo-600' : ''}`} />
              <span className="hidden md:block font-black text-sm uppercase tracking-wider">{item.label}</span>
            </button>
          ))}
        </div>

        <div className="mt-auto hidden md:block">
          <div className="p-6 bg-slate-50 rounded-3xl border border-slate-100">
            <p className="text-[10px] font-black text-slate-400 uppercase tracking-[0.3em] mb-2">Spanish Guide</p>
            <p className="text-xs text-slate-500 font-medium leading-relaxed">
              Սովորիր իսպաներեն հեշտ և արագ:
            </p>
          </div>
        </div>
      </nav>

      {/* Main Content Area */}
      <main className="pl-20 md:pl-72 min-h-screen">
        <div className="max-w-3xl mx-auto py-12 px-6 md:py-20 md:px-12">
          <AnimatePresence mode="wait">
            {renderContent()}
          </AnimatePresence>
        </div>
      </main>

      {/* Mobile Header */}
      <div className="md:hidden fixed top-0 left-0 w-full bg-white/80 backdrop-blur-md border-b border-slate-200 p-4 z-40 flex items-center justify-between">
        <span className="font-black tracking-tighter uppercase text-sm">Spanish Guide</span>
        <div className="w-8 h-8 bg-indigo-600 rounded-lg" />
      </div>
    </div>
  );
}
