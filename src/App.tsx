import { useState, useEffect, useRef, useMemo } from "react";
import { motion, AnimatePresence } from "motion/react";
import {
  ChevronLeft,
  ChevronRight,
  Play,
  Pause,
  RotateCcw,
  Printer,
  Edit,
  User,
  Calendar,
  GraduationCap,
  Activity,
  Heart,
  Info,
  Sparkles,
  RefreshCw,
  Sliders,
  FileText,
  CheckCircle2,
  AlertTriangle,
  Layers,
  Flame,
  Award,
  BookOpen,
  ArrowRight,
  Sparkle,
} from "lucide-react";
import { Patient, AcademicMetadata } from "./types";
import {
  initialMetadata,
  mariaData,
  olsemarData,
  slidesData,
} from "./data";

// Animated Pool SVG Component
const HydroPoolIllustration = ({ activeForce }: { activeForce?: string }) => {
  return (
    <div className="relative w-full h-48 md:h-64 bg-gradient-to-b from-emerald-50 to-teal-100 rounded-2xl overflow-hidden border border-emerald-200 shadow-inner flex items-center justify-center">
      {/* Animated Water Waves */}
      <svg className="absolute inset-0 w-full h-full" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <linearGradient id="waterGrad" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#059669" stopOpacity="0.4" />
            <stop offset="100%" stopColor="#0f766e" stopOpacity="0.75" />
          </linearGradient>
        </defs>
        
        {/* Wave 1 */}
        <motion.path
          d="M0,80 C150,110 350,50 500,80 C650,110 850,50 1000,80 L1000,300 L0,300 Z"
          fill="url(#waterGrad)"
          animate={{
            d: [
              "M0,80 C150,110 350,50 500,80 C650,110 850,50 1000,80 L1000,300 L0,300 Z",
              "M0,90 C150,60 350,100 500,90 C650,80 850,100 1000,90 L1000,300 L0,300 Z",
              "M0,80 C150,110 350,50 500,80 C650,110 850,50 1000,80 L1000,300 L0,300 Z",
            ]
          }}
          transition={{
            repeat: Infinity,
            duration: 6,
            ease: "easeInOut"
          }}
        />

        {/* Wave 2 */}
        <motion.path
          d="M0,95 C150,75 300,115 450,95 C600,75 750,115 1000,95 L1000,300 L0,300 Z"
          fill="#0d9488"
          opacity="0.35"
          animate={{
            d: [
              "M0,95 C150,75 300,115 450,95 C600,75 750,115 1000,95 L1000,300 L0,300 Z",
              "M0,85 C150,105 300,75 450,85 C600,105 750,75 1000,85 L1000,300 L0,300 Z",
              "M0,95 C150,75 300,115 450,95 C600,75 750,115 1000,95 L1000,300 L0,300 Z",
            ]
          }}
          transition={{
            repeat: Infinity,
            duration: 8,
            ease: "easeInOut"
          }}
        />

        {/* Bubbles */}
        <circle cx="10%" cy="80%" r="4" fill="white" opacity="0.6" className="animate-bounce" style={{ animationDelay: "0s", animationDuration: "3s" }} />
        <circle cx="35%" cy="75%" r="6" fill="white" opacity="0.4" className="animate-bounce" style={{ animationDelay: "0.5s", animationDuration: "4s" }} />
        <circle cx="60%" cy="85%" r="3" fill="white" opacity="0.7" className="animate-bounce" style={{ animationDelay: "1s", animationDuration: "2.5s" }} />
        <circle cx="85%" cy="70%" r="5" fill="white" opacity="0.5" className="animate-bounce" style={{ animationDelay: "1.5s", animationDuration: "3.5s" }} />
      </svg>

      {/* Hydrotherapy Pool Container and Floating Person Representation */}
      <div className="relative z-10 flex flex-col items-center">
        {/* Floating person graphic */}
        <motion.div 
          className="relative flex flex-col items-center justify-center"
          animate={{
            y: [-4, 4, -4],
            rotate: [-1, 1, -1]
          }}
          transition={{
            repeat: Infinity,
            duration: 4,
            ease: "easeInOut"
          }}
        >
          {/* Head */}
          <div className="w-8 h-8 rounded-full bg-orange-200 border-2 border-emerald-600 shadow-md flex items-center justify-center">
            <span className="text-[9px] font-bold text-emerald-800">☺</span>
          </div>
          {/* Torso/Pool float */}
          <div className="w-24 h-6 rounded-full bg-emerald-400 border-2 border-emerald-600 mt-1 flex items-center justify-center shadow-md relative">
            <div className="absolute -top-1 left-2 right-2 h-1 bg-white/40 rounded-full" />
            <span className="text-[8px] font-bold text-emerald-950 tracking-wider">REABILITAÇÃO</span>
          </div>
          {/* Floating arms/legs indicator */}
          <div className="flex gap-12 -mt-1">
            <div className="w-3 h-10 bg-orange-200 rounded-full border border-emerald-600 origin-top rotate-12" />
            <div className="w-3 h-10 bg-orange-200 rounded-full border border-emerald-600 origin-top -rotate-12" />
          </div>
        </motion.div>

        {/* Dynamic Forces Labels based on active selection */}
        <div className="absolute top-2 left-2 right-2 flex justify-between px-2 text-[10px] font-semibold text-slate-800 select-none">
          {/* Flutuação Force Vector */}
          <motion.div 
            className={`p-1.5 rounded-lg border flex flex-col items-center transition-all duration-300 ${
              activeForce === "Flutuação" || activeForce?.includes("Flutuação")
                ? "bg-emerald-600 text-white border-emerald-500 scale-110 shadow-lg" 
                : "bg-white/90 text-slate-700 border-slate-200"
            }`}
          >
            <span>▲ Flutuação (Empuxo)</span>
            <span className="text-[8px] font-normal opacity-90">Sustentação & Menor Impacto</span>
          </motion.div>

          {/* Pressão Hidrostática Force Vector */}
          <motion.div 
            className={`p-1.5 rounded-lg border flex flex-col items-center transition-all duration-300 ${
              activeForce === "Pressão Hidrostática" || activeForce?.includes("Pressão")
                ? "bg-emerald-600 text-white border-emerald-500 scale-110 shadow-lg" 
                : "bg-white/90 text-slate-700 border-slate-200"
            }`}
          >
            <span>▶ ◀ Pressão Hidrostática</span>
            <span className="text-[8px] font-normal opacity-90">Drenagem de Edema & Estabilidade</span>
          </motion.div>
        </div>

        <div className="absolute bottom-2 left-2 right-2 flex justify-between px-2 text-[10px] font-semibold text-slate-800 select-none">
          {/* Temperatura Thermal effect */}
          <motion.div 
            className={`p-1.5 rounded-lg border flex flex-col items-center transition-all duration-300 ${
              activeForce?.includes("Temperatura") || activeForce?.includes("33°C")
                ? "bg-rose-600 text-white border-rose-500 scale-110 shadow-lg" 
                : "bg-white/90 text-slate-700 border-slate-200"
            }`}
          >
            <span>♨ Temperatura (33°C)</span>
            <span className="text-[8px] font-normal opacity-90">Relaxamento & Alívio de Dor</span>
          </motion.div>

          {/* Viscosidade Resistance effect */}
          <motion.div 
            className={`p-1.5 rounded-lg border flex flex-col items-center transition-all duration-300 ${
              activeForce?.includes("Viscosidade") || activeForce?.includes("Resistência")
                ? "bg-teal-600 text-white border-teal-500 scale-110 shadow-lg" 
                : "bg-white/90 text-slate-700 border-slate-200"
            }`}
          >
            <span>⚡ Viscosidade (Resistência)</span>
            <span className="text-[8px] font-normal opacity-90">Fortalecimento Seguro</span>
          </motion.div>
        </div>
      </div>
    </div>
  );
};

// Anatomical Highlight SVG Component for Maria Genoveva (Pain points)
const PainMapMaria = ({ activeTopic }: { activeTopic: string }) => {
  return (
    <div className="p-4 bg-white rounded-2xl border border-slate-200 shadow-sm flex flex-col items-center">
      <h4 className="text-xs font-bold text-slate-800 uppercase tracking-wider mb-2">Mapa de Sintomas e Técnicas</h4>
      
      <div className="relative w-48 h-64 flex items-center justify-center">
        {/* Human outline mockup with SVGs */}
        <svg viewBox="0 0 100 150" className="w-full h-full text-slate-300">
          {/* Head */}
          <circle cx="50" cy="20" r="10" fill="none" stroke="currentColor" strokeWidth="1.5" />
          {/* Spine / Body */}
          <line x1="50" y1="30" x2="50" y2="85" stroke="currentColor" strokeWidth="1.5" />
          {/* Arms */}
          <line x1="50" y1="35" x2="25" y2="55" stroke="currentColor" strokeWidth="1.5" />
          <line x1="50" y1="35" x2="75" y2="55" stroke="currentColor" strokeWidth="1.5" />
          {/* Hands */}
          <circle cx="23" cy="57" r="4" fill="none" stroke="currentColor" strokeWidth="1.5" />
          <circle cx="77" cy="57" r="4" fill="none" stroke="currentColor" strokeWidth="1.5" />
          {/* Legs */}
          <line x1="50" y1="85" x2="35" y2="130" stroke="currentColor" strokeWidth="1.5" />
          <line x1="50" y1="85" x2="65" y2="130" stroke="currentColor" strokeWidth="1.5" />
          {/* Feet */}
          <line x1="35" y1="130" x2="27" y2="132" stroke="currentColor" strokeWidth="2" />
          <line x1="65" y1="130" x2="73" y2="132" stroke="currentColor" strokeWidth="2" />

          {/* Glow indicator for hands and elbow pain */}
          <motion.circle
            cx="23" cy="57" r="8"
            className="cursor-pointer"
            fill={activeTopic.includes("mão") || activeTopic.includes("Mãos") || activeTopic.includes("artrose") ? "#ef4444" : "#e2e8f0"}
            opacity={activeTopic.includes("mão") || activeTopic.includes("Mãos") || activeTopic.includes("artrose") ? 0.6 : 0.2}
            animate={activeTopic.includes("mão") || activeTopic.includes("Mãos") || activeTopic.includes("artrose") ? { r: [6, 12, 6] } : {}}
            transition={{ repeat: Infinity, duration: 1.5 }}
          />
          <motion.circle
            cx="77" cy="57" r="8"
            fill={activeTopic.includes("mão") || activeTopic.includes("Mãos") || activeTopic.includes("artrose") ? "#ef4444" : "#e2e8f0"}
            opacity={activeTopic.includes("mão") || activeTopic.includes("Mãos") || activeTopic.includes("artrose") ? 0.6 : 0.2}
            animate={activeTopic.includes("mão") || activeTopic.includes("Mãos") || activeTopic.includes("artrose") ? { r: [6, 12, 6] } : {}}
            transition={{ repeat: Infinity, duration: 1.5 }}
          />
          
          {/* Elbow indicators */}
          <circle cx="36" cy="46" r="4" fill={activeTopic.includes("cotovelo") || activeTopic.includes("mão") ? "#f97316" : "none"} opacity="0.6" />
          <circle cx="64" cy="46" r="4" fill={activeTopic.includes("cotovelo") || activeTopic.includes("mão") ? "#f97316" : "none"} opacity="0.6" />

          {/* Tibial pain region (shin bones) */}
          <rect x="31" y="100" width="3" height="20" rx="1.5" fill={activeTopic.includes("tibial") || activeTopic.includes("perna") ? "#ef4444" : "none"} opacity="0.7" />
          <rect x="66" y="100" width="3" height="20" rx="1.5" fill={activeTopic.includes("tibial") || activeTopic.includes("perna") ? "#ef4444" : "none"} opacity="0.7" />

          {/* Ankles region */}
          <circle
            cx="35" cy="123" r="7"
            fill={activeTopic.includes("tornozelo") || activeTopic.includes("edema") || activeTopic.includes("perna") ? "#059669" : "#e2e8f0"}
            opacity={activeTopic.includes("tornozelo") || activeTopic.includes("edema") || activeTopic.includes("perna") ? 0.6 : 0.2}
            animate={activeTopic.includes("tornozelo") || activeTopic.includes("edema") || activeTopic.includes("perna") ? { r: [5, 10, 5] } : {}}
            transition={{ repeat: Infinity, duration: 2 }}
          />
          <circle
            cx="65" cy="123" r="7"
            fill={activeTopic.includes("tornozelo") || activeTopic.includes("edema") || activeTopic.includes("perna") ? "#059669" : "#e2e8f0"}
            opacity={activeTopic.includes("tornozelo") || activeTopic.includes("edema") || activeTopic.includes("perna") ? 0.6 : 0.2}
            animate={activeTopic.includes("tornozelo") || activeTopic.includes("edema") || activeTopic.includes("perna") ? { r: [5, 10, 5] } : {}}
            transition={{ repeat: Infinity, duration: 2 }}
          />

          {/* Hálux direito (Right big toe) */}
          <circle cx="28" cy="132" r="3" fill={activeTopic.includes("hálux") || activeTopic.includes("pés") ? "#f43f5e" : "none"} opacity="0.9" />
        </svg>

        {/* Mini legend panel */}
        <div className="absolute bottom-1 bg-slate-50/95 text-[8px] font-semibold border border-slate-200 p-1.5 rounded text-slate-800 flex flex-col gap-0.5 shadow">
          <div className="flex items-center gap-1"><span className="w-2 h-2 rounded-full bg-red-500 inline-block"></span> Artrose/Dor Crônica</div>
          <div className="flex items-center gap-1"><span className="w-2 h-2 rounded-full bg-emerald-500 inline-block"></span> Edema/Inchaço</div>
          <div className="flex items-center gap-1"><span className="w-2 h-2 rounded-full bg-rose-500 inline-block"></span> Alteração no Hálux</div>
        </div>
      </div>
    </div>
  );
};

// Anatomical Highlight SVG Component for Olsemar Araújo (Stroke recovery)
const PainMapOlsemar = ({ activeTopic }: { activeTopic: string }) => {
  return (
    <div className="p-4 bg-white rounded-2xl border border-slate-200 shadow-sm flex flex-col items-center">
      <h4 className="text-xs font-bold text-slate-800 uppercase tracking-wider mb-2">Foco da Reabilitação</h4>
      
      <div className="relative w-48 h-64 flex items-center justify-center">
        {/* Human outline mockup with SVGs */}
        <svg viewBox="0 0 100 150" className="w-full h-full text-slate-300">
          {/* Head & Brain region highlighting AVC */}
          <circle cx="50" cy="20" r="10" fill="none" stroke="currentColor" strokeWidth="1.5" />
          <motion.path 
            d="M 45 15 Q 42 20 48 23" 
            stroke="#e11d48" 
            strokeWidth="2" 
            fill="none" 
            opacity={activeTopic.includes("AVC") || activeTopic.includes("Isquêmico") ? 1 : 0.2}
            animate={{ opacity: [0.4, 1, 0.4] }}
            transition={{ repeat: Infinity, duration: 2 }}
          />
          
          {/* Spine / Body */}
          <line x1="50" y1="30" x2="50" y2="85" stroke="currentColor" strokeWidth="1.5" />
          
          {/* Left Arm (Preserved) */}
          <line x1="50" y1="35" x2="25" y2="55" stroke="#16a34a" strokeWidth="2" />
          <circle cx="23" cy="57" r="3" fill="#16a34a" />

          {/* Right Arm (Déficit leve) */}
          <motion.line 
            x1="50" y1="35" x2="75" y2="55" 
            stroke={activeTopic.includes("braço") || activeTopic.includes("mão") || activeTopic.includes("membro") || activeTopic.includes("superior") ? "#f59e0b" : "#94a3b8"} 
            strokeWidth="3.5"
            animate={activeTopic.includes("braço") || activeTopic.includes("mão") || activeTopic.includes("membro") ? { strokeWidth: [3, 5, 3] } : {}}
            transition={{ repeat: Infinity, duration: 1.5 }}
          />
          <motion.circle 
            cx="75" cy="55" r="5" 
            fill={activeTopic.includes("mão") || activeTopic.includes("braço") ? "#f59e0b" : "#94a3b8"} 
            animate={activeTopic.includes("mão") ? { scale: [1, 1.4, 1] } : {}}
            transition={{ repeat: Infinity, duration: 1.2 }}
          />

          {/* Legs showing gait and postural changes */}
          {/* Left leg */}
          <line x1="50" y1="85" x2="38" y2="130" stroke="currentColor" strokeWidth="1.5" />
          {/* Right leg showing compensated gait / wider step */}
          <motion.line 
            x1="50" y1="85" x2="68" y2="130" 
            stroke={activeTopic.includes("marcha") || activeTopic.includes("compensação") || activeTopic.includes("passada") ? "#059669" : "currentColor"} 
            strokeWidth={activeTopic.includes("marcha") || activeTopic.includes("compensação") ? "3" : "1.5"} 
          />

          {/* Feet showing step posture (one foot rigidly in front) */}
          {/* Left foot */}
          <line x1="38" y1="130" x2="30" y2="132" stroke="currentColor" strokeWidth="2" />
          {/* Right foot in front */}
          <line x1="68" y1="130" x2="73" y2="135" stroke="#059669" strokeWidth="3" />
        </svg>

        {/* Mini legend panel */}
        <div className="absolute bottom-1 bg-slate-50/95 text-[8px] font-semibold border border-slate-200 p-1.5 rounded text-slate-800 flex flex-col gap-0.5 shadow">
          <div className="flex items-center gap-1"><span className="w-2 h-2 rounded-full bg-emerald-500 inline-block"></span> Membro Sadio (Esq.)</div>
          <div className="flex items-center gap-1"><span className="w-2 h-2 rounded-full bg-amber-500 inline-block"></span> Déficit Motor (Dir.)</div>
          <div className="flex items-center gap-1"><span className="w-2 h-2 rounded-full bg-teal-500 inline-block"></span> Marcha Alargada</div>
        </div>
      </div>
    </div>
  );
};

export default function App() {
  // Application states
  const [currentSlideIndex, setCurrentSlideIndex] = useState(0);
  const [academic, setAcademic] = useState<AcademicMetadata>(initialMetadata);
  const [maria, setMaria] = useState<Patient>(mariaData);
  const [olsemar, setOlsemar] = useState<Patient>(olsemarData);
  
  // Interactive active highlights
  const [selectedTechniqueIndex, setSelectedTechniqueIndex] = useState<number | null>(null);
  const [activeTab, setActiveTab] = useState<"slides" | "editor" | "pdf">("slides");
  
  // Presenter tool state
  const [isTimerRunning, setIsTimerRunning] = useState(false);
  const [timerSeconds, setTimerSeconds] = useState(0);
  const [showSpeakerNotes, setShowSpeakerNotes] = useState(true);

  // Keyboard navigation listener
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (activeTab !== "slides") return;
      if (e.key === "ArrowRight" || e.key === "Space") {
        e.preventDefault();
        setCurrentSlideIndex((prev) => Math.min(prev + 1, slidesData.length - 1));
      } else if (e.key === "ArrowLeft") {
        e.preventDefault();
        setCurrentSlideIndex((prev) => Math.max(prev - 1, 0));
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [activeTab]);

  // Timer Tick effect - safely using primitive state variable and stable action
  useEffect(() => {
    let interval: any = null;
    if (isTimerRunning) {
      interval = setInterval(() => {
        setTimerSeconds((prev) => prev + 1);
      }, 1000);
    } else {
      clearInterval(interval);
    }
    return () => clearInterval(interval);
  }, [isTimerRunning]);

  // Format timer seconds into MM:SS
  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, "0")}:${secs.toString().padStart(2, "0")}`;
  };

  // Speaker notes content dictionary based on current slide type
  const activeSlide = slidesData[currentSlideIndex];
  
  const speakerNotesDict = useMemo(() => {
    return {
      "cover": `Boas-vindas a todos! Meu nome é ${academic.academicName}, e hoje irei apresentar o relato de casos clínicos da disciplina de ${academic.subject}. Nosso foco será a reabilitação aquática de dois pacientes distintos: a Sra. Maria Genoveva, que sofre com quadro de artrose dolorosa nas mãos e edema periférico, e o Sr. Olsemar Araújo, que busca recuperar força e amplitude de movimento após um acidente vascular cerebral isquêmico ocorrido há cerca de 3 anos.`,
      "profile-maria": `Iniciando com a paciente Maria Genoveva, de 63 anos, pedagoga ativa. Ela nos procurou com diagnóstico clínico de artrose nas mãos. A dor nas articulações dos dedos irradia até o cotovelo, dificultando tarefas manuais do dia a dia. Além disso, ela refere dor na face anterior das pernas (região tibial) e em ambos os tornozelos bilateralmente, o que afeta diretamente seu padrão de caminhada.`,
      "history-maria": `No histórico da Sra. Maria, vemos dores crônicas com início há 10 anos. Ela tem histórico de duas infecções por COVID-19, passou por cirurgia bariátrica há 4 anos (o que requer atenção quanto à absorção de nutrientes) e retirada da vesícula biliar. Faz uso de anti-hipertensivo (Corus), estatina (Rosuvastatina) e ansiolítico (Escitalopram), além de suplementar vitaminas B e D. Há antecedentes familiares de neoplasia.`,
      "evaluation-maria": `Durante a avaliação física, destacamos uma escala visual analógica de dor (EVA) de 8/10 em dias mais frios. Notamos hálux valgo doloroso e edema importante em ambos os tornozelos. Embora sua postura e equilíbrio em ambiente terrestre estejam adequados, sua marcha apresenta nítida compensação bilateral (mancada protetora) para evitar a descarga total de peso sobre os calcanhares e hálux inflamados. Força e ADM estão globalmente preservadas, sugerindo potencial para excelente recuperação funcional.`,
      "techniques-maria": `Aqui abordamos o coração do tratamento hidoterápico. Para a artrose das mãos e cotovelo, utilizamos a temperatura da água (33°C) para relaxamento de tecidos periarticulares e vasodilatação, associando exercícios de mobilização sem o peso da gravidade. O edema nos tornozelos é reduzido pela Pressão Hidrostática, que atua como um gradiente compressivo, impulsionando os fluidos linfáticos. Para a marcha compensada, a flutuação diminui a descarga de peso articular em até 80% (na altura do peito), permitindo reeducar os passos sem dor.`,
      "evolution-maria": `Evolução pós-sessões: A paciente relatou melhora imediata nas dores das pernas e tornozelos devido ao efeito compressivo e flutuação. A temperatura e a massagem hidrodinâmica proporcionaram profundo relaxamento muscular global e facilitação do sono. Ela demonstrou excelente adaptação à hidrocinesioterapia e motivação contínua.`,
      "profile-olsemar": `Passamos agora ao segundo caso clínico: o Sr. Olsemar Araújo, de 67 anos, operador de máquinas aposentado, que sofreu um Acidente Vascular Cerebral Isquêmico (AVCI) em 20 de janeiro de 2023. Sua queixa principal é a dificuldade de movimentação e fraqueza no membro superior direito, além de uma postura rígida. Ele é muito motivado e tem o desejo expressivo de retornar à musculação.`,
      "history-olsemar": `O histórico de Olsemar inclui o evento encefálico há cerca de 3 anos, cirurgia de amigdalectomia pregressa e diagnóstico de Diabetes Mellitus como comorbidade importante. Ele faz uso de medicação para hipertensão arterial (Losartana e Hidroclorotiazida), AAS para prevenção de novos eventos isquêmicos e Rosuvastatina para controle lipídico.`,
      "evaluation-olsemar": `Na avaliação cinético-funcional, identificamos dificuldade de trocas posturais terrestres devido à espasticidade/rigidez leve (pé direito se posiciona fixamente à frente do outro). O equilíbrio estático é bom. Na marcha, ele compensa o hemicorpo direito alargando a base (afastando os pés) para ganhar estabilidade. Apresenta boa força funcional, porém com déficit de destreza, coordenação fina e amplitude de movimento no braço direito, enquanto o esquerdo está 100% preservado.`,
      "techniques-olsemar": `A proposta terapêutica aquática foca na facilitação neuromuscular. A flutuação diminui o peso relativo do braço direito, permitindo exercícios ativos de alcance e pinça que seriam extremamente exaustivos no solo. O fortalecimento muscular é feito aproveitando a viscosidade da água (resistência hidrodinâmica) – quanto mais rápido ele move o braço, maior a carga, garantindo total segurança biológica. O treino de marcha na água aproveita a turbulência para desafiar o equilíbrio dinâmico e treinar a dissociação de cinturas pélvica e escapular.`,
      "evolution-olsemar": `Resultados do Sr. Olsemar: O paciente é extremamente assíduo e realiza exercícios complementares recomendados para casa. Relatou ganho de força muscular palpável no braço direito, maior destreza na mão acometida e melhor alinhamento postural. A piscina propiciou um ambiente lúdico e seguro, impulsionando sua autoconfiança de forma fantástica.`,
      "conclusion": `Para concluir, os dois casos demonstram o imenso valor terapêutico da Fisioterapia Aquática. O ambiente aquático une forças físicas únicas: a flutuação elimina o impacto e a compressão articular, a pressão hidrostática drena edemas e a viscosidade atua como um halter adaptativo perfeito. Conseguimos alívio da dor crônica de Maria e melhora motora pós-AVC de Olsemar, confirmando que a água é um recurso padrão-ouro de reabilitação cinético-funcional.`
    };
  }, [academic, maria, olsemar]);

  const activeSpeakerNotes = speakerNotesDict[activeSlide?.type as keyof typeof speakerNotesDict] || "Sem notas disponíveis para este slide.";

  // Dynamic values for rendering content on slides
  const currentPatient = activeSlide?.type.includes("maria") ? maria : olsemar;

  // Print function
  const triggerPrint = () => {
    setActiveTab("pdf");
    setTimeout(() => {
      window.print();
    }, 500);
  };

  return (
    <div className="min-h-screen bg-[#F4F7F5] font-sans text-slate-800 flex flex-col selection:bg-emerald-500 selection:text-white">
      {/* Upper Navigation Bar */}
      <header className="bg-white border-b border-slate-200 px-4 py-3 sticky top-0 z-50 flex flex-wrap items-center justify-between gap-3 no-print shadow-sm">
        <div className="flex items-center gap-2">
          <div className="w-9 h-9 rounded-xl bg-gradient-to-tr from-emerald-600 to-teal-500 flex items-center justify-center shadow-lg shadow-emerald-500/10">
            <Activity className="w-5 h-5 text-white" />
          </div>
          <div>
            <h1 className="text-sm font-bold text-slate-800 font-display tracking-tight">Fisioterapia Aquática</h1>
            <p className="text-[10px] text-slate-500">Relato de Casos Clínicos • Apresentador de Slides</p>
          </div>
        </div>

        {/* Mode Selector Tabs */}
        <div className="bg-slate-100 p-0.5 rounded-xl border border-slate-200 flex">
          <button
            onClick={() => setActiveTab("slides")}
            className={`px-3 py-1.5 rounded-lg text-xs font-semibold flex items-center gap-1.5 transition-all cursor-pointer ${
              activeTab === "slides"
                ? "bg-emerald-700 text-white shadow"
                : "text-slate-600 hover:text-slate-900"
            }`}
          >
            <Sliders className="w-3.5 h-3.5" />
            <span>Apresentação</span>
          </button>
          <button
            onClick={() => setActiveTab("editor")}
            className={`px-3 py-1.5 rounded-lg text-xs font-semibold flex items-center gap-1.5 transition-all cursor-pointer ${
              activeTab === "editor"
                ? "bg-emerald-700 text-white shadow"
                : "text-slate-600 hover:text-slate-900"
            }`}
          >
            <Edit className="w-3.5 h-3.5" />
            <span>Editar Conteúdo</span>
          </button>
          <button
            onClick={() => setActiveTab("pdf")}
            className={`px-3 py-1.5 rounded-lg text-xs font-semibold flex items-center gap-1.5 transition-all cursor-pointer ${
              activeTab === "pdf"
                ? "bg-emerald-700 text-white shadow"
                : "text-slate-600 hover:text-slate-900"
            }`}
          >
            <FileText className="w-3.5 h-3.5" />
            <span>Ver Modo PDF</span>
          </button>
        </div>

        {/* Presenter Controls / Timer */}
        <div className="flex items-center gap-3">
          <div className="bg-slate-50 border border-slate-200 rounded-xl px-3 py-1 flex items-center gap-2">
            <span className="text-[10px] uppercase text-slate-400 font-bold font-mono">Cronômetro</span>
            <span className="font-mono text-xs font-bold text-emerald-700">{formatTime(timerSeconds)}</span>
            <button
              onClick={() => setIsTimerRunning(!isTimerRunning)}
              className="text-slate-500 hover:text-slate-800 transition-colors cursor-pointer"
              title={isTimerRunning ? "Pausar" : "Iniciar"}
            >
              {isTimerRunning ? <Pause className="w-3 h-3" /> : <Play className="w-3 h-3" />}
            </button>
            <button
              onClick={() => {
                setIsTimerRunning(false);
                setTimerSeconds(0);
              }}
              className="text-slate-500 hover:text-slate-800 transition-colors cursor-pointer"
              title="Resetar"
            >
              <RotateCcw className="w-3 h-3" />
            </button>
          </div>

          <button
            onClick={triggerPrint}
            className="bg-emerald-800 hover:bg-emerald-900 border border-emerald-700 px-3 py-1.5 rounded-xl text-xs font-bold flex items-center gap-1.5 text-white transition-all cursor-pointer shadow-sm"
          >
            <Printer className="w-3.5 h-3.5" />
            <span>Salvar como PDF / Imprimir</span>
          </button>
        </div>
      </header>

      {/* Editor Tab View */}
      {activeTab === "editor" && (
        <div className="flex-1 max-w-4xl w-full mx-auto p-4 md:p-6 no-print space-y-6">
          <div className="bg-white rounded-2xl p-6 border border-slate-200 shadow-sm">
            <div className="flex items-center gap-2 mb-4 border-b border-slate-100 pb-3">
              <GraduationCap className="w-5 h-5 text-emerald-600" />
              <h2 className="text-base font-bold text-slate-800 font-display">Identificação Acadêmica da Capa</h2>
            </div>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-semibold text-slate-500 mb-1">Acadêmico(a)</label>
                <input
                  type="text"
                  value={academic.academicName}
                  onChange={(e) => setAcademic({ ...academic, academicName: e.target.value })}
                  className="w-full bg-slate-50 border border-slate-200 rounded-lg px-3 py-2 text-sm text-slate-800 focus:outline-none focus:bg-white focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-600"
                  placeholder="Nome do Estudante"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-500 mb-1">Disciplina</label>
                <input
                  type="text"
                  value={academic.subject}
                  onChange={(e) => setAcademic({ ...academic, subject: e.target.value })}
                  className="w-full bg-slate-50 border border-slate-200 rounded-lg px-3 py-2 text-sm text-slate-800 focus:outline-none focus:bg-white focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-600"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-500 mb-1">Professor(a)</label>
                <input
                  type="text"
                  value={academic.professor}
                  onChange={(e) => setAcademic({ ...academic, professor: e.target.value })}
                  className="w-full bg-slate-50 border border-slate-200 rounded-lg px-3 py-2 text-sm text-slate-800 focus:outline-none focus:bg-white focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-600"
                  placeholder="Nome do Professor"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-500 mb-1">Data</label>
                <input
                  type="text"
                  value={academic.date}
                  onChange={(e) => setAcademic({ ...academic, date: e.target.value })}
                  className="w-full bg-slate-50 border border-slate-200 rounded-lg px-3 py-2 text-sm text-slate-800 focus:outline-none focus:bg-white focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-600"
                />
              </div>
            </div>
          </div>

          {/* Maria Genoveva Editable Data */}
          <div className="bg-white rounded-2xl p-6 border border-slate-200 shadow-sm space-y-4">
            <div className="flex items-center gap-2 border-b border-slate-100 pb-3">
              <User className="w-5 h-5 text-emerald-600" />
              <h2 className="text-base font-bold text-slate-800 font-display">Dados do Paciente 1: Maria Genoveva</h2>
            </div>
            
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div>
                <label className="block text-xs font-semibold text-slate-500 mb-1">Nome</label>
                <input
                  type="text"
                  value={maria.name}
                  onChange={(e) => setMaria({ ...maria, name: e.target.value })}
                  className="w-full bg-slate-50 border border-slate-200 rounded-lg px-3 py-2 text-sm text-slate-800 focus:outline-none focus:bg-white focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-600"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-500 mb-1">Idade</label>
                <input
                  type="number"
                  value={maria.age}
                  onChange={(e) => setMaria({ ...maria, age: parseInt(e.target.value) || 0 })}
                  className="w-full bg-slate-50 border border-slate-200 rounded-lg px-3 py-2 text-sm text-slate-800 focus:outline-none focus:bg-white focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-600"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-500 mb-1">Profissão</label>
                <input
                  type="text"
                  value={maria.profession}
                  onChange={(e) => setMaria({ ...maria, profession: e.target.value })}
                  className="w-full bg-slate-50 border border-slate-200 rounded-lg px-3 py-2 text-sm text-slate-800 focus:outline-none focus:bg-white focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-600"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-500 mb-1">Queixas Principais (um por linha)</label>
              <textarea
                value={maria.complaints.join("\n")}
                onChange={(e) => setMaria({ ...maria, complaints: e.target.value.split("\n") })}
                className="w-full bg-slate-50 border border-slate-200 rounded-lg px-3 py-2 text-sm text-slate-800 focus:outline-none focus:bg-white focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-600 h-24"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-500 mb-1">História Pregressa (um por linha)</label>
              <textarea
                value={maria.history.past.join("\n")}
                onChange={(e) => setMaria({ ...maria, history: { ...maria.history, past: e.target.value.split("\n") } })}
                className="w-full bg-slate-50 border border-slate-200 rounded-lg px-3 py-2 text-sm text-slate-800 focus:outline-none focus:bg-white focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-600 h-20"
              />
            </div>
            
            <div>
              <label className="block text-xs font-semibold text-slate-500 mb-1">Medicamentos (um por linha)</label>
              <textarea
                value={maria.history.medications.join("\n")}
                onChange={(e) => setMaria({ ...maria, history: { ...maria.history, medications: e.target.value.split("\n") } })}
                className="w-full bg-slate-50 border border-slate-200 rounded-lg px-3 py-2 text-sm text-slate-800 focus:outline-none focus:bg-white focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-600 h-20"
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-semibold text-slate-500 mb-1">Escala de Dor</label>
                <input
                  type="text"
                  value={maria.evaluation.painScale}
                  onChange={(e) => setMaria({ ...maria, evaluation: { ...maria.evaluation, painScale: e.target.value } })}
                  className="w-full bg-slate-50 border border-slate-200 rounded-lg px-3 py-2 text-sm text-slate-800 focus:outline-none focus:bg-white focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-600"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-500 mb-1">Marcha Terrestre</label>
                <input
                  type="text"
                  value={maria.evaluation.gait}
                  onChange={(e) => setMaria({ ...maria, evaluation: { ...maria.evaluation, gait: e.target.value } })}
                  className="w-full bg-slate-50 border border-slate-200 rounded-lg px-3 py-2 text-sm text-slate-800 focus:outline-none focus:bg-white focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-600"
                />
              </div>
            </div>
          </div>

          {/* Olsemar Araújo Editable Data */}
          <div className="bg-white rounded-2xl p-6 border border-slate-200 shadow-sm space-y-4">
            <div className="flex items-center gap-2 border-b border-slate-100 pb-3">
              <User className="w-5 h-5 text-emerald-600" />
              <h2 className="text-base font-bold text-slate-800 font-display">Dados do Paciente 2: Olsemar Araújo</h2>
            </div>
            
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div>
                <label className="block text-xs font-semibold text-slate-500 mb-1">Nome</label>
                <input
                  type="text"
                  value={olsemar.name}
                  onChange={(e) => setOlsemar({ ...olsemar, name: e.target.value })}
                  className="w-full bg-slate-50 border border-slate-200 rounded-lg px-3 py-2 text-sm text-slate-800 focus:outline-none focus:bg-white focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-600"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-500 mb-1">Idade</label>
                <input
                  type="number"
                  value={olsemar.age}
                  onChange={(e) => setOlsemar({ ...olsemar, age: parseInt(e.target.value) || 0 })}
                  className="w-full bg-slate-50 border border-slate-200 rounded-lg px-3 py-2 text-sm text-slate-800 focus:outline-none focus:bg-white focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-600"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-500 mb-1">Profissão</label>
                <input
                  type="text"
                  value={olsemar.profession}
                  onChange={(e) => setOlsemar({ ...olsemar, profession: e.target.value })}
                  className="w-full bg-slate-50 border border-slate-200 rounded-lg px-3 py-2 text-sm text-slate-800 focus:outline-none focus:bg-white focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-600"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-500 mb-1">Queixas Principais (um por linha)</label>
              <textarea
                value={olsemar.complaints.join("\n")}
                onChange={(e) => setOlsemar({ ...olsemar, complaints: e.target.value.split("\n") })}
                className="w-full bg-slate-50 border border-slate-200 rounded-lg px-3 py-2 text-sm text-slate-800 focus:outline-none focus:bg-white focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-600 h-24"
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-semibold text-slate-500 mb-1">Medicamentos (um por linha)</label>
                <textarea
                  value={olsemar.history.medications.join("\n")}
                  onChange={(e) => setOlsemar({ ...olsemar, history: { ...olsemar.history, medications: e.target.value.split("\n") } })}
                  className="w-full bg-slate-50 border border-slate-200 rounded-lg px-3 py-2 text-sm text-slate-800 focus:outline-none focus:bg-white focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-600 h-20"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-500 mb-1">Trocas Posturais / Rigidez</label>
                <input
                  type="text"
                  value={olsemar.evaluation.posture}
                  onChange={(e) => setOlsemar({ ...olsemar, evaluation: { ...olsemar.evaluation, posture: e.target.value } })}
                  className="w-full bg-slate-50 border border-slate-200 rounded-lg px-3 py-2 text-sm text-slate-800 focus:outline-none focus:bg-white focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-600"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-semibold text-slate-500 mb-1">Equilíbrio Terrestre</label>
                <input
                  type="text"
                  value={olsemar.evaluation.balance}
                  onChange={(e) => setOlsemar({ ...olsemar, evaluation: { ...olsemar.evaluation, balance: e.target.value } })}
                  className="w-full bg-slate-50 border border-slate-200 rounded-lg px-3 py-2 text-sm text-slate-800 focus:outline-none focus:bg-white focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-600"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-500 mb-1">Marcha Compensada</label>
                <input
                  type="text"
                  value={olsemar.evaluation.gait}
                  onChange={(e) => setOlsemar({ ...olsemar, evaluation: { ...olsemar.evaluation, gait: e.target.value } })}
                  className="w-full bg-slate-50 border border-slate-200 rounded-lg px-3 py-2 text-sm text-slate-800 focus:outline-none focus:bg-white focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-600"
                />
              </div>
            </div>
          </div>

          <div className="flex justify-end p-2 pb-6">
            <button
              onClick={() => setActiveTab("slides")}
              className="bg-emerald-700 hover:bg-emerald-800 text-white font-bold px-6 py-3 rounded-xl shadow flex items-center gap-2 transition-all cursor-pointer"
            >
              <span>Ver Slides com Dados Atualizados</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      )}

      {/* Slide Presenter View */}
      {activeTab === "slides" && (
        <div className="flex-1 flex flex-col md:flex-row no-print h-[calc(100vh-60px)] overflow-hidden">
          
          {/* Thumbnails Sidebar / Index (Left side) */}
          <aside className="w-full md:w-64 bg-white border-r border-slate-200 p-3 overflow-y-auto hidden md:block select-none">
            <div className="text-[10px] uppercase tracking-wider text-slate-400 font-bold mb-3 px-1.5 flex items-center gap-1.5">
              <BookOpen className="w-3.5 h-3.5" />
              <span>Menu de Slides</span>
            </div>
            
            <div className="space-y-1.5">
              {slidesData.map((slide, index) => {
                const isActive = currentSlideIndex === index;
                return (
                  <button
                    key={slide.id}
                    onClick={() => {
                      setCurrentSlideIndex(index);
                      setSelectedTechniqueIndex(null);
                    }}
                    className={`w-full text-left p-2.5 rounded-xl text-xs font-medium flex items-start gap-2.5 transition-all cursor-pointer ${
                      isActive
                        ? "bg-emerald-50/70 text-emerald-850 border-l-4 border-emerald-600 pl-2 font-bold shadow-sm"
                        : "text-slate-600 hover:bg-slate-50 hover:text-slate-800"
                    }`}
                  >
                    <span className="font-mono text-[10px] text-slate-400 mt-0.5">
                      {slide.id.toString().padStart(2, "0")}
                    </span>
                    <div className="truncate">
                      <p className="font-semibold truncate">{slide.title}</p>
                      <p className="text-[9px] text-slate-400 truncate">{slide.subtitle}</p>
                    </div>
                  </button>
                );
              })}
            </div>
          </aside>

          {/* Core Interactive Presentation Card Canvas (Center) */}
          <main className="flex-1 bg-[#F4F7F5] p-4 md:p-8 flex flex-col items-center justify-center overflow-y-auto relative">
            
            {/* Top wave pattern element in canvas background */}
            <div className="absolute top-0 inset-x-0 h-40 bg-gradient-to-b from-emerald-500/10 to-transparent pointer-events-none" />

            {/* Slide Rounded Paper Container */}
            <div className="w-full max-w-4xl bg-white text-slate-800 rounded-3xl shadow-[0_20px_50px_rgba(0,0,0,0.06)] border border-slate-200 flex flex-col justify-between overflow-hidden relative min-h-[480px] md:min-h-[520px]">
              
              {/* Aquatic Hydrographic Visual Accents */}
              <div className="absolute top-0 right-0 w-24 h-24 bg-gradient-to-bl from-emerald-100/30 to-transparent rounded-full pointer-events-none" />
              <div className="absolute bottom-0 left-0 w-40 h-40 bg-gradient-to-tr from-emerald-100/20 to-transparent rounded-full pointer-events-none" />
              
              {/* Slide Paper Header */}
              <div className="p-5 md:p-7 border-b border-slate-100 bg-gradient-to-r from-emerald-50/50 to-slate-50/50 flex items-center justify-between relative z-10 select-none">
                <div className="flex items-center gap-2">
                  <div className="bg-emerald-850 text-white text-[9px] md:text-[10px] font-extrabold uppercase tracking-widest px-2.5 py-1 rounded-full flex items-center gap-1 shadow-sm">
                    <Sparkle className="w-3 h-3 fill-white" />
                    <span>Fisioterapia Aquática</span>
                  </div>
                  <span className="text-slate-300">|</span>
                  <span className="text-[10px] font-mono font-bold text-slate-400">
                    SLIDE {currentSlideIndex + 1} DE {slidesData.length}
                  </span>
                </div>
                
                {/* Visual state indicator */}
                <div className="text-right">
                  <p className="text-[9px] font-mono font-bold uppercase text-slate-400">Disciplina</p>
                  <p className="text-[10px] font-bold text-emerald-800">{academic.subject}</p>
                </div>
              </div>

              {/* Slide Core Content Body with Animated Transitions */}
              <div className="p-6 md:p-10 flex-1 flex flex-col justify-center relative z-10">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={currentSlideIndex}
                    initial={{ opacity: 0, x: 25 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -25 }}
                    transition={{ duration: 0.25, ease: "easeOut" }}
                    className="space-y-4 md:space-y-6 w-full"
                  >
                    {/* Render Title/Subtitle dynamically */}
                    {activeSlide?.type !== "cover" && (
                      <div className="space-y-1 select-none">
                        <div className="flex items-center gap-2">
                          <div className="w-1.5 h-6 bg-emerald-500 rounded-full" />
                          <h3 className="text-xl md:text-3xl font-serif italic text-emerald-900 tracking-tight leading-tight">
                            {activeSlide.title}
                          </h3>
                        </div>
                        <p className="text-[10px] md:text-xs text-emerald-700/80 uppercase tracking-[0.2em] font-bold">
                          {activeSlide.subtitle}
                        </p>
                      </div>
                    )}

                    {/* RENDER BY SLIDE TYPE */}

                    {/* Type 1: COVER SLIDE */}
                    {activeSlide?.type === "cover" && (
                      <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-center">
                        <div className="md:col-span-7 space-y-4 text-left">
                          <div className="space-y-2">
                            <span className="bg-emerald-50 border border-emerald-100 text-emerald-850 text-[10px] font-bold uppercase tracking-wider px-3 py-1 rounded-full">
                              Estudo de Casos
                            </span>
                            <h2 className="text-3xl md:text-5xl font-serif italic text-emerald-950 leading-tight tracking-tight">
                              Fisioterapia Aquática:<br />
                              <span className="text-emerald-700 block mt-1">Relato de Casos Clínicos</span>
                            </h2>
                          </div>
                          
                          <p className="text-xs md:text-sm text-slate-600 leading-relaxed max-w-md">
                            Apresentação de condutas terapêuticas em piscina aquecida focado na reabilitação motora, alívio de dor crônica e ganho funcional dos pacientes Maria Genoveva e Olsemar Araújo.
                          </p>

                          {/* Interactive Patient tags */}
                          <div className="flex flex-wrap gap-2 pt-2">
                            <div className="bg-emerald-50/70 border border-emerald-100/60 px-3 py-1.5 rounded-xl text-xs font-bold text-emerald-900 flex items-center gap-2">
                              <span className="w-2 h-2 rounded-full bg-emerald-500"></span>
                              <span>{maria.name} (63 anos)</span>
                            </div>
                            <div className="bg-emerald-50/70 border border-emerald-100/60 px-3 py-1.5 rounded-xl text-xs font-bold text-emerald-900 flex items-center gap-2">
                              <span className="w-2 h-2 rounded-full bg-emerald-500"></span>
                              <span>{olsemar.name} (67 anos)</span>
                            </div>
                          </div>

                          {/* Academic Details fillable */}
                          <div className="pt-4 grid grid-cols-1 sm:grid-cols-2 gap-3 border-t border-slate-100 text-xs text-slate-500">
                            <div>
                              <p className="font-semibold uppercase tracking-wider text-[9px] text-slate-400">Estudante Acadêmico(a)</p>
                              <p className="font-bold text-slate-700">{academic.academicName || "estudante"}</p>
                            </div>
                            <div>
                              <p className="font-semibold uppercase tracking-wider text-[9px] text-slate-400">Orientador Professor(a)</p>
                              <p className="font-bold text-slate-700">{academic.professor || "professor"}</p>
                            </div>
                          </div>
                        </div>

                        {/* Slide 1 Pool Graphic Illustration */}
                        <div className="md:col-span-5">
                          <HydroPoolIllustration activeForce="Flutuação" />
                          <p className="text-[10px] text-center text-emerald-800 italic mt-1 select-none">
                            Meio líquido: redução de impacto & facilitação mecânica
                          </p>
                        </div>
                      </div>
                    )}

                    {/* Type 2: PATIENT PROFILE (Maria) */}
                    {activeSlide?.type === "profile-maria" && (
                      <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-center">
                        <div className="md:col-span-7 space-y-4">
                          {/* Profile details list card */}
                          <div className="bg-slate-50/80 backdrop-blur-sm p-5 rounded-2xl border border-slate-200 shadow-sm space-y-3.5">
                            <div className="grid grid-cols-2 gap-4">
                              <div className="bg-white p-2.5 rounded-xl border border-slate-200/60 shadow-xs">
                                <p className="text-[9px] font-bold uppercase text-slate-400">Idade</p>
                                <p className="text-sm font-extrabold text-slate-800">{maria.age} Anos</p>
                              </div>
                              <div className="bg-white p-2.5 rounded-xl border border-slate-200/60 shadow-xs">
                                <p className="text-[9px] font-bold uppercase text-slate-400">Profissão</p>
                                <p className="text-sm font-extrabold text-slate-800 truncate">{maria.profession}</p>
                              </div>
                            </div>

                            <div>
                              <p className="text-[10px] font-bold uppercase text-slate-400 mb-1">Diagnóstico Clínico</p>
                              <div className="bg-[#FDF6F6] border border-rose-100 text-rose-900 rounded-xl p-2.5 flex items-center gap-2">
                                <Flame className="w-4 h-4 shrink-0 text-rose-500 animate-pulse" />
                                <span className="text-xs font-bold">{maria.diagnoses.join(", ")}</span>
                              </div>
                            </div>

                            <div className="space-y-1.5">
                              <p className="text-[10px] font-bold uppercase text-slate-400">Sintomatologia & Queixa Principal</p>
                              <ul className="space-y-1 text-xs text-slate-700">
                                {maria.complaints.map((c, i) => (
                                  <li key={i} className="flex items-start gap-2">
                                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 mt-1.5 shrink-0" />
                                    <span>{c}</span>
                                  </li>
                                ))}
                              </ul>
                            </div>
                          </div>
                        </div>

                        {/* Anatomic symptom visual map */}
                        <div className="md:col-span-5">
                          <PainMapMaria activeTopic="artrose hands" />
                        </div>
                      </div>
                    )}

                    {/* Type 3: CLINICAL HISTORY (Maria) */}
                    {activeSlide?.type === "history-maria" && (
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-6">
                        <div className="bg-slate-50/70 p-5 rounded-2xl border border-slate-200 space-y-3 shadow-sm">
                          <h4 className="text-xs font-bold text-emerald-950 uppercase tracking-wider flex items-center gap-1.5 border-b border-slate-200 pb-2">
                            <Info className="w-4 h-4 text-emerald-600" />
                            <span>História Clínica</span>
                          </h4>
                          
                          <div className="space-y-3 text-xs text-slate-700 leading-relaxed">
                            <div>
                              <p className="font-bold text-[10px] text-slate-400 uppercase">História da Moléstia Atual (HMA)</p>
                              <p className="text-slate-800 font-medium">{maria.history.onset}</p>
                            </div>

                            <div>
                              <p className="font-bold text-[10px] text-slate-400 uppercase mb-1">História Pregressa / Cirurgias</p>
                              <ul className="space-y-1">
                                {maria.history.past.map((p, i) => (
                                  <li key={i} className="flex items-center gap-2 bg-slate-100/50 p-1.5 rounded-lg border border-slate-200/40">
                                    <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                                    <span className="font-medium text-slate-800">{p}</span>
                                  </li>
                                ))}
                              </ul>
                            </div>
                          </div>
                        </div>

                        <div className="bg-slate-50/70 p-5 rounded-2xl border border-slate-200 space-y-3 shadow-sm flex flex-col justify-between">
                          <div>
                            <h4 className="text-xs font-bold text-emerald-950 uppercase tracking-wider flex items-center gap-1.5 border-b border-slate-200 pb-2 mb-3">
                              <Activity className="w-4 h-4 text-emerald-600" />
                              <span>Fatores de Risco e Medicamentos</span>
                            </h4>
                            
                            <div className="space-y-3 text-xs">
                              <div>
                                <p className="font-bold text-[10px] text-slate-400 uppercase mb-1">Farmacologia de Uso Diário</p>
                                <div className="flex flex-wrap gap-1.5">
                                  {maria.history.medications.map((m, i) => (
                                    <span key={i} className="bg-emerald-50/60 text-emerald-900 border border-emerald-100 text-[10px] font-semibold px-2.5 py-1 rounded-lg">
                                      {m}
                                    </span>
                                  ))}
                                </div>
                              </div>

                              <div>
                                <p className="font-bold text-[10px] text-slate-400 uppercase">Antecedentes Patológicos</p>
                                <p className="text-slate-700 font-medium">{maria.history.familyHistory.join(", ") || "Nenhum relevante"}</p>
                              </div>
                            </div>
                          </div>

                          <div className="bg-emerald-50/60 border border-emerald-100/70 p-3 rounded-xl flex items-center gap-2.5 text-[11px] text-emerald-900 font-medium">
                            <Sparkles className="w-4 h-4 text-emerald-600 shrink-0" />
                            <span>A cirurgia bariátrica de 4 anos ressalta a necessidade de monitorar cansaço e dores via suplementação de vitaminas B e D.</span>
                          </div>
                        </div>
                      </div>
                    )}

                    {/* Type 4: PHYSICAL EVALUATION (Maria) */}
                    {activeSlide?.type === "evaluation-maria" && (
                      <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-center">
                        <div className="md:col-span-7 space-y-4">
                          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                            <div className="bg-[#FDF6F6] border border-rose-100 p-4 rounded-2xl text-center shadow-sm">
                              <p className="text-[10px] font-bold uppercase text-rose-500">Intensidade da Dor (EVA)</p>
                              <p className="text-2xl font-extrabold text-rose-800">{maria.evaluation.painScale.split(" ")[0]} <span className="text-sm font-normal text-rose-600">/10</span></p>
                              <p className="text-[9px] text-rose-600 mt-1 font-semibold">{maria.evaluation.painScale.substring(maria.evaluation.painScale.indexOf("em"))}</p>
                            </div>

                            <div className="bg-emerald-50/50 border border-emerald-100/50 p-4 rounded-2xl text-center shadow-sm flex flex-col justify-center">
                              <p className="text-[10px] font-bold uppercase text-emerald-800">Equilíbrio & Postura</p>
                              <p className="text-lg font-bold text-emerald-950">Estáveis (Preservados)</p>
                              <p className="text-[9px] text-emerald-750 mt-0.5">Sem risco imediato de queda terrestre</p>
                            </div>
                          </div>

                          {/* Evaluation observations card */}
                          <div className="bg-slate-50/80 p-4 rounded-2xl border border-slate-200 space-y-3 text-xs">
                            <div>
                              <p className="font-bold text-[10px] text-slate-400 uppercase">Marcha Terrestre Compensada</p>
                              <div className="bg-[#FFFDF5] border border-amber-100 text-amber-900 rounded-xl p-2.5 flex items-start gap-2 mt-1">
                                <AlertTriangle className="w-4 h-4 shrink-0 text-amber-500 mt-0.5" />
                                <span className="font-medium text-slate-850">{maria.evaluation.gait}</span>
                              </div>
                            </div>

                            <div>
                              <p className="font-bold text-[10px] text-slate-400 uppercase">Exame Físico e Inspeção</p>
                              <div className="mt-1 flex flex-col gap-1">
                                {maria.evaluation.physicalExam.map((e, i) => (
                                  <div key={i} className="flex items-center gap-2 bg-slate-100/40 p-1.5 rounded-lg border border-slate-200/50">
                                    <span className="w-1.5 h-1.5 rounded-full bg-rose-500" />
                                    <span className="font-medium text-slate-700">{e}</span>
                                  </div>
                                ))}
                              </div>
                            </div>
                          </div>
                        </div>

                        <div className="md:col-span-5">
                          <PainMapMaria activeTopic="tibial tornozelo hálux" />
                        </div>
                      </div>
                    )}

                    {/* Type 5: TECHNIQUES & INTERACTIVITY (Maria) */}
                    {activeSlide?.type === "techniques-maria" && (
                      <div className="grid grid-cols-1 md:grid-cols-12 gap-5 items-stretch">
                        {/* Interactive techniques list */}
                        <div className="md:col-span-7 space-y-3 flex flex-col justify-between">
                          <div className="space-y-1.5">
                            <p className="text-[10px] font-extrabold uppercase text-slate-400 tracking-wider">Selecione uma técnica para entender o benefício:</p>
                            <div className="space-y-1.5">
                              {maria.techniques.map((tech, idx) => {
                                const isSelected = selectedTechniqueIndex === idx;
                                return (
                                  <button
                                    key={idx}
                                    onClick={() => setSelectedTechniqueIndex(isSelected ? null : idx)}
                                    className={`w-full text-left p-2.5 rounded-xl border text-xs transition-all flex items-start justify-between gap-2 cursor-pointer ${
                                      isSelected
                                        ? "bg-emerald-800 border-emerald-800 text-white shadow-md scale-[1.01]"
                                        : "bg-white hover:bg-emerald-50/40 border-slate-200 text-slate-850"
                                    }`}
                                  >
                                    <div className="space-y-1">
                                      <div className="flex items-center gap-1.5">
                                        <span className={`w-2 h-2 rounded-full ${isSelected ? "bg-white" : "bg-emerald-600"} shrink-0`} />
                                        <p className="font-bold leading-tight">{tech.name}</p>
                                      </div>
                                      <p className={`text-[10px] line-clamp-1 ${isSelected ? "text-emerald-100" : "text-slate-500"}`}>
                                        {tech.description}
                                      </p>
                                    </div>
                                    <span className={`text-[9px] font-bold uppercase tracking-wider px-1.5 py-0.5 rounded-md ${
                                      isSelected ? "bg-emerald-900 text-emerald-100" : "bg-emerald-50/80 text-emerald-800 border border-emerald-100/60"
                                    }`}>
                                      {tech.hydroProperty.split(" ")[0]}
                                    </span>
                                  </button>
                                );
                              })}
                            </div>
                          </div>

                          {/* Dynamic detailed clinical description of selected technique */}
                          <div className="bg-emerald-950 text-emerald-50 p-3.5 rounded-xl shadow mt-2 min-h-[70px] flex flex-col justify-center border border-emerald-900">
                            {selectedTechniqueIndex !== null ? (
                              <div className="space-y-1">
                                <p className="text-[9px] font-bold uppercase tracking-wider text-emerald-300">
                                  Como a {maria.techniques[selectedTechniqueIndex].hydroProperty} ajuda no corpo:
                                </p>
                                <p className="text-xs font-semibold leading-snug">
                                  {maria.techniques[selectedTechniqueIndex].benefit}
                                </p>
                              </div>
                            ) : (
                              <p className="text-xs italic text-emerald-300/80 text-center select-none">
                                Clique em qualquer técnica acima para ver o mecanismo fisiológico detalhado.
                              </p>
                            )}
                          </div>
                        </div>

                        {/* Interactive illustrative pool panel */}
                        <div className="md:col-span-5 flex flex-col gap-2 justify-between">
                          <HydroPoolIllustration 
                            activeForce={selectedTechniqueIndex !== null ? maria.techniques[selectedTechniqueIndex].hydroProperty : "Flutuação"} 
                          />
                          <div className="bg-slate-50 p-3 rounded-2xl border border-slate-200 text-[11px] text-slate-700 shadow-sm leading-snug">
                            <p className="font-bold text-emerald-950 uppercase text-[9px] mb-1">Mecanismo do Tratamento:</p>
                            A água aquecida em <span className="font-bold text-emerald-700">33°C</span> dilata os vasos sanguíneos das mãos reduzindo rigidez, enquanto a <span className="font-bold text-emerald-700">Flutuação</span> apoia os calcanhares para reeducar a marcha.
                          </div>
                        </div>
                      </div>
                    )}

                    {/* Type 6: EVOLUTION (Maria) */}
                    {activeSlide?.type === "evolution-maria" && (
                      <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-center">
                        <div className="md:col-span-7 space-y-4">
                          <div className="space-y-2">
                            <h4 className="text-xs font-bold text-slate-400 uppercase tracking-wider">Evolução do Caso</h4>
                            <p className="text-xs text-slate-600 leading-relaxed">
                              Ao longo do tratamento na piscina, a paciente demonstrou excelente resposta mecânica às condutas propostas. O feedback subjetivo e objetivo confirma as teorias fisiológicas:
                            </p>
                          </div>

                          <div className="space-y-2">
                            {maria.feedback.map((f, i) => (
                              <div key={i} className="bg-white/80 p-3.5 rounded-xl border-l-4 border-emerald-500 shadow-sm flex items-center gap-3">
                                <div className="w-6 h-6 rounded-full bg-emerald-50 border border-emerald-100 flex items-center justify-center shrink-0">
                                  <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                                </div>
                                <span className="text-xs font-bold text-slate-800 leading-tight">{f}</span>
                              </div>
                            ))}
                          </div>
                        </div>

                        {/* Visual summary card */}
                        <div className="md:col-span-5 bg-gradient-to-br from-emerald-50/60 to-emerald-50/30 border border-emerald-100/70 p-5 rounded-2xl shadow-sm text-center space-y-4 flex flex-col items-center justify-center min-h-[220px]">
                          <div className="w-12 h-12 rounded-full bg-emerald-100 flex items-center justify-center shadow-md">
                            <Heart className="w-6 h-6 text-emerald-600 fill-emerald-500 animate-pulse" />
                          </div>
                          <div>
                            <p className="text-[10px] font-bold text-emerald-700 uppercase tracking-widest">Resultado Geral</p>
                            <h4 className="text-base font-extrabold text-emerald-950 mt-1 font-display">Alívio de Dor & Relaxamento</h4>
                            <p className="text-xs text-emerald-800 leading-snug mt-1.5 max-w-[180px] mx-auto">
                              Sucesso total na redução das dores nas pernas e na reabilitação global do movimento manual.
                            </p>
                          </div>
                        </div>
                      </div>
                    )}

                    {/* Type 7: PATIENT PROFILE (Olsemar) */}
                    {activeSlide?.type === "profile-olsemar" && (
                      <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-center">
                        <div className="md:col-span-7 space-y-4">
                          <div className="bg-slate-50/80 backdrop-blur-sm p-5 rounded-2xl border border-slate-200 shadow-sm space-y-3.5">
                            <div className="grid grid-cols-2 gap-4">
                              <div className="bg-white p-2.5 rounded-xl border border-slate-200/60 shadow-xs">
                                <p className="text-[9px] font-bold uppercase text-slate-400">Idade</p>
                                <p className="text-sm font-extrabold text-slate-800">{olsemar.age} Anos</p>
                              </div>
                              <div className="bg-white p-2.5 rounded-xl border border-slate-200/60 shadow-xs">
                                <p className="text-[9px] font-bold uppercase text-slate-400">Profissão</p>
                                <p className="text-sm font-extrabold text-slate-800 truncate">{olsemar.profession}</p>
                              </div>
                            </div>

                            <div>
                              <p className="text-[10px] font-bold uppercase text-slate-400 mb-1">Diagnóstico Clínico de Base</p>
                              <div className="bg-[#FDF6F6] border border-rose-100 text-rose-900 rounded-xl p-2.5 flex items-center gap-2">
                                <Activity className="w-4 h-4 shrink-0 text-rose-600" />
                                <span className="text-xs font-bold">{olsemar.diagnoses.join(", ")}</span>
                              </div>
                            </div>

                            <div className="space-y-1.5">
                              <p className="text-[10px] font-bold uppercase text-slate-400">Queixa e Metas Funcionais</p>
                              <ul className="space-y-1.5 text-xs text-slate-700">
                                {olsemar.complaints.map((c, i) => (
                                  <li key={i} className="flex items-start gap-2">
                                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 mt-1.5 shrink-0" />
                                    <span>{c}</span>
                                  </li>
                                ))}
                              </ul>
                            </div>
                          </div>
                        </div>

                        <div className="md:col-span-5">
                          <PainMapOlsemar activeTopic="AVC Isquêmico braço direito" />
                        </div>
                      </div>
                    )}

                    {/* Type 8: CLINICAL HISTORY (Olsemar) */}
                    {activeSlide?.type === "history-olsemar" && (
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-6">
                        <div className="bg-slate-50/70 p-5 rounded-2xl border border-slate-200 space-y-3.5 shadow-sm">
                          <h4 className="text-xs font-bold text-emerald-950 uppercase tracking-wider flex items-center gap-1.5 border-b border-slate-200 pb-2">
                            <Info className="w-4 h-4 text-emerald-600" />
                            <span>História do AVC (AVCI)</span>
                          </h4>
                          
                          <div className="space-y-3 text-xs leading-relaxed text-slate-700">
                            <div>
                              <p className="font-bold text-[10px] text-slate-400 uppercase">Moléstia Atual (HMA)</p>
                              <p className="text-slate-800 font-medium">AVC Isquêmico ocorrido em {olsemar.diagnoses[0].match(/\((.*?)\)/)?.[1] || "20/01/2023"}. Sequela em hemicorpo direito com hemiparesia leve em braço direito.</p>
                            </div>

                            <div>
                              <p className="font-bold text-[10px] text-slate-400 uppercase mb-1">História Pregressa</p>
                              <p className="font-medium bg-white p-2 rounded-xl border border-slate-200 shadow-xs inline-block">{olsemar.history.past.join(", ")}</p>
                            </div>
                          </div>
                        </div>

                        <div className="bg-slate-50/70 p-5 rounded-2xl border border-slate-200 space-y-3.5 shadow-sm flex flex-col justify-between">
                          <div>
                            <h4 className="text-xs font-bold text-emerald-950 uppercase tracking-wider flex items-center gap-1.5 border-b border-slate-200 pb-2 mb-3">
                              <Activity className="w-4 h-4 text-emerald-600" />
                              <span>Fatores de Risco e Tratamento</span>
                            </h4>
                            
                            <div className="space-y-3 text-xs">
                              <div>
                                <p className="font-bold text-[10px] text-slate-400 uppercase mb-1">Medicamentos Diários</p>
                                <div className="flex flex-wrap gap-1.5">
                                  {olsemar.history.medications.map((m, i) => (
                                    <span key={i} className="bg-emerald-50/60 text-emerald-900 border border-emerald-100 text-[10px] font-semibold px-2.5 py-1 rounded-lg">
                                      {m}
                                    </span>
                                  ))}
                                </div>
                              </div>

                              <div>
                                <p className="font-bold text-[10px] text-slate-400 uppercase">Antecedentes Clínicos</p>
                                <div className="bg-[#FFFDF5] border border-amber-100 text-amber-900 rounded-lg p-2 flex items-center gap-2 mt-1">
                                  <span className="w-1.5 h-1.5 rounded-full bg-amber-500" />
                                  <p className="text-xs font-bold">Comorbidade: {olsemar.history.familyHistory.join(", ")}</p>
                                </div>
                              </div>
                            </div>
                          </div>

                          <div className="bg-emerald-50/60 border border-emerald-100/70 p-2.5 rounded-xl text-[10px] text-emerald-900 font-medium">
                            A comorbidade do diabetes mellitus requer atenção para monitorar fadiga precoce e integridade cutânea dos membros inferiores antes de entrar na piscina.
                          </div>
                        </div>
                      </div>
                    )}

                    {/* Type 9: PHYSICAL EVALUATION (Olsemar) */}
                    {activeSlide?.type === "evaluation-olsemar" && (
                      <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-center">
                        <div className="md:col-span-7 space-y-3.5">
                          <div className="bg-slate-50/80 p-4.5 rounded-2xl border border-slate-200 text-xs space-y-3 shadow-sm">
                            <div>
                              <p className="font-bold text-[10px] text-slate-400 uppercase">Trocas Posturais e Alinhamento</p>
                              <div className="bg-[#FFFDF5] border border-amber-100 text-amber-900 rounded-xl p-2.5 flex items-start gap-2 mt-0.5">
                                <AlertTriangle className="w-4 h-4 text-amber-500 shrink-0 mt-0.5" />
                                <span className="font-medium text-slate-800">{olsemar.evaluation.posture}</span>
                              </div>
                            </div>

                            <div className="grid grid-cols-2 gap-3">
                              <div className="bg-white p-2 rounded-lg border border-slate-200 shadow-xs">
                                <p className="text-[9px] font-bold uppercase text-slate-400">Equilíbrio Estático</p>
                                <p className="text-xs font-bold text-emerald-950">{olsemar.evaluation.balance}</p>
                              </div>
                              <div className="bg-white p-2 rounded-lg border border-slate-200 shadow-xs">
                                <p className="text-[9px] font-bold uppercase text-slate-400">Braço Direito</p>
                                <p className="text-xs font-bold text-emerald-950">Déficit Leve Motor</p>
                              </div>
                            </div>

                            <div>
                              <p className="font-bold text-[10px] text-slate-400 uppercase">Padrão da Marcha Terrestre</p>
                              <div className="bg-white border border-slate-200 rounded-xl p-2.5 font-medium text-slate-850 shadow-xs mt-1">
                                {olsemar.evaluation.gait}
                              </div>
                            </div>
                          </div>
                        </div>

                        <div className="md:col-span-5">
                          <PainMapOlsemar activeTopic="troca postural marcha compensação" />
                        </div>
                      </div>
                    )}

                    {/* Type 10: TECHNIQUES & INTERACTIVITY (Olsemar) */}
                    {activeSlide?.type === "techniques-olsemar" && (
                      <div className="grid grid-cols-1 md:grid-cols-12 gap-5 items-stretch">
                        <div className="md:col-span-7 space-y-3 flex flex-col justify-between">
                          <div className="space-y-1.5">
                            <p className="text-[10px] font-extrabold uppercase text-slate-400 tracking-wider">Técnicas Neurofuncionais Aquáticas:</p>
                            <div className="space-y-1.5">
                              {olsemar.techniques.map((tech, idx) => {
                                const isSelected = selectedTechniqueIndex === idx;
                                return (
                                  <button
                                    key={idx}
                                    onClick={() => setSelectedTechniqueIndex(isSelected ? null : idx)}
                                    className={`w-full text-left p-2.5 rounded-xl border text-xs transition-all flex items-start justify-between gap-2 cursor-pointer ${
                                      isSelected
                                        ? "bg-emerald-800 border-emerald-700 text-white shadow-md scale-[1.01]"
                                        : "bg-white hover:bg-emerald-50/40 border-slate-200 text-slate-800"
                                    }`}
                                  >
                                    <div className="space-y-1">
                                      <div className="flex items-center gap-1.5">
                                        <span className={`w-2 h-2 rounded-full ${isSelected ? "bg-white" : "bg-emerald-600"} shrink-0`} />
                                        <p className="font-bold leading-tight">{tech.name}</p>
                                      </div>
                                      <p className={`text-[10px] line-clamp-1 ${isSelected ? "text-emerald-100" : "text-slate-500"}`}>
                                        {tech.description}
                                      </p>
                                    </div>
                                    <span className={`text-[9px] font-bold uppercase tracking-wider px-1.5 py-0.5 rounded-md ${
                                      isSelected ? "bg-emerald-900 text-emerald-100" : "bg-emerald-50/80 text-emerald-800 border border-emerald-100/60"
                                    }`}>
                                      {tech.hydroProperty.split(" ")[0]}
                                    </span>
                                  </button>
                                );
                              })}
                            </div>
                          </div>

                          {/* Dynamic detailed clinical description of selected technique */}
                          <div className="bg-emerald-950 text-emerald-50 p-3.5 rounded-xl shadow-lg mt-2 min-h-[70px] flex flex-col justify-center border border-emerald-900">
                            {selectedTechniqueIndex !== null ? (
                              <div className="space-y-1">
                                <p className="text-[9px] font-bold uppercase tracking-wider text-emerald-300">
                                  Benefício da {olsemar.techniques[selectedTechniqueIndex].hydroProperty} na hemiparesia:
                                </p>
                                <p className="text-xs font-semibold leading-snug">
                                  {olsemar.techniques[selectedTechniqueIndex].benefit}
                                </p>
                              </div>
                            ) : (
                              <p className="text-xs italic text-emerald-300/80 text-center select-none">
                                Clique em qualquer técnica acima para examinar o efeito neuromuscular.
                              </p>
                            )}
                          </div>
                        </div>

                        {/* Illustrative pool panel */}
                        <div className="md:col-span-5 flex flex-col gap-2 justify-between">
                          <HydroPoolIllustration 
                            activeForce={selectedTechniqueIndex !== null ? olsemar.techniques[selectedTechniqueIndex].hydroProperty : "Viscosidade"} 
                          />
                          <div className="bg-slate-50 p-3 rounded-2xl border border-slate-200 text-[11px] text-slate-700 shadow-sm leading-snug">
                            <p className="font-bold text-emerald-950 uppercase text-[9px] mb-1">Mecanismo do Tratamento:</p>
                            A <span className="font-bold text-emerald-700">Flutuação Assistida</span> auxilia a elevar o braço fraco com menos esforço, estimulando a neuroplasticidade e restaurando a amplitude de movimento (ADM).
                          </div>
                        </div>
                      </div>
                    )}

                    {/* Type 11: EVOLUTION (Olsemar) */}
                    {activeSlide?.type === "evolution-olsemar" && (
                      <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-center">
                        <div className="md:col-span-7 space-y-4">
                          <div className="space-y-2">
                            <h4 className="text-xs font-bold text-slate-400 uppercase tracking-wider">Evolução Motora</h4>
                            <p className="text-xs text-slate-600 leading-relaxed">
                              A alta motivação do paciente aliada às propriedades hidrodinâmicas promoveu um avanço notável na coordenação motora fina e na autoconfiança de marcha:
                            </p>
                          </div>

                          <div className="space-y-2">
                            {olsemar.feedback.map((f, i) => (
                              <div key={i} className="bg-white/80 p-3 rounded-xl border-l-4 border-emerald-500 shadow-sm flex items-center gap-3">
                                <div className="w-5.5 h-5.5 rounded-full bg-emerald-50 border border-emerald-100 flex items-center justify-center shrink-0">
                                  <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
                                </div>
                                <span className="text-xs font-bold text-slate-800 leading-tight">{f}</span>
                              </div>
                            ))}
                          </div>
                        </div>

                        {/* Visual summary card */}
                        <div className="md:col-span-5 bg-gradient-to-br from-emerald-50/60 to-emerald-50/30 border border-emerald-100/70 p-5 rounded-2xl shadow-sm text-center space-y-4 flex flex-col items-center justify-center min-h-[220px]">
                          <div className="w-12 h-12 rounded-full bg-emerald-100 flex items-center justify-center shadow-md">
                            <Award className="w-6 h-6 text-emerald-600 animate-bounce" />
                          </div>
                          <div>
                            <p className="text-[10px] font-bold text-emerald-700 uppercase tracking-widest">Sucesso Terapêutico</p>
                            <h4 className="text-base font-extrabold text-emerald-950 mt-1 font-display">Ganho Funcional de Braço</h4>
                            <p className="text-xs text-emerald-800 leading-snug mt-1.5 max-w-[180px] mx-auto">
                              Evolução perceptível na força e controle do membro superior direito, viabilizando o retorno seguro à musculação.
                            </p>
                          </div>
                        </div>
                      </div>
                    )}

                    {/* Type 12: CONCLUSION */}
                    {activeSlide?.type === "conclusion" && (
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-stretch">
                        {/* Slide 12 comparative results card */}
                        <div className="bg-slate-50/80 p-5 rounded-2xl border border-slate-200 shadow-sm flex flex-col justify-between space-y-3">
                          <h4 className="text-xs font-bold text-emerald-950 uppercase tracking-wider flex items-center gap-1 border-b border-slate-200 pb-2">
                            <Activity className="w-4 h-4 text-emerald-600" />
                            <span>Síntese dos Casos</span>
                          </h4>

                          <div className="space-y-3 text-xs">
                            <div className="bg-white p-2.5 rounded-xl border border-slate-200 shadow-xs">
                              <p className="font-bold text-emerald-900 text-[10px] uppercase">Paciente 1: Maria Genoveva</p>
                              <p className="text-slate-700 leading-normal font-medium mt-1">
                                Redução da dor em membros inferiores, alívio do inchaço nos tornozelos e relaxamento das mãos por indução térmica e compressão.
                              </p>
                            </div>

                            <div className="bg-white p-2.5 rounded-xl border border-slate-200 shadow-xs">
                              <p className="font-bold text-emerald-900 text-[10px] uppercase">Paciente 2: Olsemar Araújo</p>
                              <p className="text-slate-700 leading-normal font-medium mt-1">
                                Ganho de força no membro superior direito, melhora funcional da marcha alargada e do equilíbrio por resistência hidrodinâmica.
                              </p>
                            </div>
                          </div>
                        </div>

                        {/* Aquatic benefits list card */}
                        <div className="bg-gradient-to-br from-emerald-50/30 to-emerald-50/10 p-5 rounded-2xl border border-slate-200 shadow-sm flex flex-col justify-between">
                          <h4 className="text-xs font-bold text-emerald-950 uppercase tracking-wider border-b border-slate-200 pb-2">
                            Benefícios Globais da Fisioterapia Aquática
                          </h4>

                          <ul className="space-y-2 text-xs text-slate-800 font-medium py-3">
                            <li className="flex items-center gap-2">
                              <span className="w-5 h-5 rounded-full bg-emerald-100 text-emerald-800 flex items-center justify-center text-[10px] font-bold">🏊</span>
                              <span>Menor impacto articular (flutuação reduz gravidade)</span>
                            </li>
                            <li className="flex items-center gap-2">
                              <span className="w-5 h-5 rounded-full bg-emerald-100 text-emerald-800 flex items-center justify-center text-[10px] font-bold">🏊</span>
                              <span>Vasodilatação periférica e alívio da dor (calor local)</span>
                            </li>
                            <li className="flex items-center gap-2">
                              <span className="w-5 h-5 rounded-full bg-emerald-100 text-emerald-800 flex items-center justify-center text-[10px] font-bold">🏊</span>
                              <span>Fortalecimento isotônico gradual (resistência viscosa)</span>
                            </li>
                            <li className="flex items-center gap-2">
                              <span className="w-5 h-5 rounded-full bg-emerald-100 text-emerald-800 flex items-center justify-center text-[10px] font-bold">🏊</span>
                              <span>Estabilidade dinâmica e treino postural seguro</span>
                            </li>
                          </ul>

                          <div className="text-[10px] text-emerald-800 italic text-center font-bold">
                            Fisioterapia Aquática: Ciência, Água e Reabilitação
                          </div>
                        </div>
                      </div>
                    )}
                  </motion.div>
                </AnimatePresence>
              </div>

              {/* Slide Card Footer (Student information) */}
              <div className="bg-white/90 px-6 py-4 border-t border-slate-200 flex flex-wrap items-center justify-between gap-2 text-xs text-slate-500 font-medium relative z-10 select-none">
                <div className="flex items-center gap-1.5">
                  <User className="w-3.5 h-3.5 text-emerald-600" />
                  <span>Acadêmico(a): <strong className="text-slate-800">{academic.academicName || "________"}</strong></span>
                </div>
                <div className="flex items-center gap-1.5">
                  <GraduationCap className="w-3.5 h-3.5 text-emerald-600" />
                  <span>Professor(a): <strong className="text-slate-800">{academic.professor || "________"}</strong></span>
                </div>
                <div className="flex items-center gap-1.5">
                  <Calendar className="w-3.5 h-3.5 text-emerald-600" />
                  <span>Data: <strong className="text-slate-800">{academic.date || "________"}</strong></span>
                </div>
              </div>
            </div>

            {/* Prev/Next buttons floating controls */}
            <div className="flex items-center justify-between w-full max-w-4xl mt-4 select-none">
              <button
                onClick={() => {
                  setCurrentSlideIndex((prev) => Math.max(prev - 1, 0));
                  setSelectedTechniqueIndex(null);
                }}
                disabled={currentSlideIndex === 0}
                className={`px-4 py-2.5 rounded-xl text-xs font-bold flex items-center gap-1.5 transition-all cursor-pointer ${
                  currentSlideIndex === 0
                    ? "bg-slate-800 text-slate-600 cursor-not-allowed"
                    : "bg-slate-950 text-slate-100 hover:bg-slate-800"
                }`}
              >
                <ChevronLeft className="w-4 h-4" />
                <span>Anterior</span>
              </button>

              <div className="flex gap-1.5 overflow-x-auto max-w-sm px-4">
                {slidesData.map((_, i) => (
                  <button
                    key={i}
                    onClick={() => {
                      setCurrentSlideIndex(i);
                      setSelectedTechniqueIndex(null);
                    }}
                    className={`w-2.5 h-2.5 rounded-full transition-all cursor-pointer ${
                      currentSlideIndex === i ? "bg-emerald-600 scale-125 font-bold shadow-xs" : "bg-slate-300 hover:bg-slate-500"
                    }`}
                    title={`Slide ${i + 1}`}
                  />
                ))}
              </div>

              <button
                onClick={() => {
                  setCurrentSlideIndex((prev) => Math.min(prev + 1, slidesData.length - 1));
                  setSelectedTechniqueIndex(null);
                }}
                disabled={currentSlideIndex === slidesData.length - 1}
                className={`px-4 py-2.5 rounded-xl text-xs font-bold flex items-center gap-1.5 transition-all cursor-pointer ${
                  currentSlideIndex === slidesData.length - 1
                    ? "bg-slate-800 text-slate-600 cursor-not-allowed"
                    : "bg-slate-950 text-slate-100 hover:bg-slate-800"
                }`}
              >
                <span>Próximo</span>
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </main>
        </div>
      )}

      {/* Slide Speaker Notes Bottom Drawer */}
      {activeTab === "slides" && showSpeakerNotes && (
        <section className="bg-slate-950 border-t border-slate-800 p-4 no-print relative select-none">
          <div className="max-w-4xl mx-auto space-y-2">
            <div className="flex items-center justify-between border-b border-slate-800 pb-1.5">
              <div className="flex items-center gap-1.5">
                <Info className="w-4 h-4 text-cyan-400" />
                <h4 className="text-xs font-bold uppercase tracking-wider text-slate-300 font-display">
                  Guia do Orador / Notas de Apoio (Slide {currentSlideIndex + 1})
                </h4>
              </div>
              <button
                onClick={() => setShowSpeakerNotes(false)}
                className="text-[10px] text-slate-500 hover:text-slate-300 underline cursor-pointer"
              >
                Ocultar Notas
              </button>
            </div>
            <p className="text-xs text-slate-300 leading-relaxed max-h-24 overflow-y-auto">
              {activeSpeakerNotes}
            </p>
          </div>
        </section>
      )}

      {/* Button to bring back speaker notes if closed */}
      {activeTab === "slides" && !showSpeakerNotes && (
        <button
          onClick={() => setShowSpeakerNotes(true)}
          className="fixed bottom-4 right-4 bg-slate-950 text-[10px] font-bold text-slate-300 px-3 py-2 rounded-lg border border-slate-800 shadow-md hover:bg-slate-900 cursor-pointer no-print z-40"
        >
          Ver Notas do Orador
        </button>
      )}

      {/* Full sequential view (PDF Printing Mode) */}
      {activeTab === "pdf" && (
        <div className="bg-white text-slate-900 p-4 md:p-8 space-y-12">
          {/* Cover note alerting how to download as PDF */}
          <div className="bg-[#FFFDF5] border border-amber-100 p-4 rounded-xl max-w-4xl mx-auto text-xs space-y-2 text-slate-800 no-print">
            <p className="font-bold flex items-center gap-1.5 text-emerald-950">
              <Info className="w-4 h-4 text-emerald-700" />
              <span>Instruções para salvar em PDF:</span>
            </p>
            <ol className="list-decimal pl-4 space-y-1 font-medium">
              <li>Clique no botão <strong className="text-emerald-900">"Salvar como PDF / Imprimir"</strong> no topo da página ou pressione <kbd className="bg-slate-200 px-1 rounded">Ctrl + P</kbd>.</li>
              <li>No painel de impressão do seu navegador, escolha a opção de Destino: <strong className="text-emerald-900">"Salvar como PDF"</strong> ou <strong className="text-emerald-900">"Save as PDF"</strong>.</li>
              <li>Defina o Layout como <strong className="text-emerald-900">Paisagem (Landscape)</strong> para alinhar perfeitamente os slides.</li>
              <li>Ative a opção <strong className="text-emerald-900">"Imprimir gráficos de fundo"</strong> (Background graphics) nas configurações para manter as cores e estilo!</li>
            </ol>
            <button
              onClick={() => setActiveTab("slides")}
              className="bg-emerald-700 text-white font-bold px-4 py-1.5 rounded-lg mt-1 text-[11px] inline-block cursor-pointer hover:bg-emerald-600 transition-colors"
            >
              Voltar ao Modo Apresentação
            </button>
          </div>

          <div className="space-y-8 max-w-4xl mx-auto">
            {slidesData.map((slide, sIdx) => {
              const isMaria = slide.type.includes("maria");
              const currentP = isMaria ? maria : olsemar;
              return (
                <div
                  key={slide.id}
                  className="print-page bg-gradient-to-b from-[#F4F7F5] to-slate-50 border border-slate-200 rounded-3xl p-6 md:p-10 shadow-lg min-h-[460px] flex flex-col justify-between"
                  style={{ pageBreakAfter: "always" }}
                >
                  {/* Header */}
                  <div className="border-b border-slate-200 pb-3 flex items-center justify-between mb-4">
                    <div className="flex items-center gap-2">
                      <span className="bg-emerald-700 text-white text-[9px] font-extrabold uppercase tracking-wider px-2 py-0.5 rounded-full">
                        Fisioterapia Aquática
                      </span>
                      <span className="text-[10px] font-bold text-slate-400">| SLIDE {slide.id}</span>
                    </div>
                    <span className="text-[10px] font-bold text-emerald-800 uppercase tracking-widest">Estudo de Casos</span>
                  </div>

                  {/* Body Content */}
                  <div className="flex-1 flex flex-col justify-center space-y-4">
                    <div className="flex items-center gap-2 mb-2">
                      <div className="w-1.5 h-6 bg-emerald-600 rounded-full" />
                      <h3 className="text-xl md:text-2xl font-bold font-display text-emerald-950 leading-tight">
                        {slide.title}
                      </h3>
                    </div>
                    <p className="text-xs text-emerald-800 font-semibold mb-3">{slide.subtitle}</p>

                    {/* SLIDE COVER TYPE */}
                    {slide.type === "cover" && (
                      <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-center">
                        <div className="md:col-span-8 space-y-3">
                          <p className="text-xs text-slate-600 max-w-md">
                            Apresentação de casos clínicos focada nos pacientes Maria Genoveva e Olsemar Araújo, abordando diagnósticos, avaliações e condutas terapêuticas.
                          </p>
                          <div className="flex gap-2 py-1">
                            <span className="bg-emerald-50 text-[10px] font-bold text-emerald-900 border border-emerald-100/60 px-2.5 py-1 rounded-lg">Maria Genoveva (63 anos)</span>
                            <span className="bg-emerald-50 text-[10px] font-bold text-emerald-900 border border-emerald-100/60 px-2.5 py-1 rounded-lg">Olsemar Araújo (67 anos)</span>
                          </div>
                        </div>
                        <div className="md:col-span-4">
                          <div className="bg-[#FFFDF5] border border-amber-100 text-amber-900 rounded-xl p-3 text-center text-[11px] font-bold">
                            Fisioterapia Aquática Acadêmica
                          </div>
                        </div>
                      </div>
                    )}

                    {/* SLIDE PROFILE */}
                    {(slide.type === "profile-maria" || slide.type === "profile-olsemar") && (
                      <div className="grid grid-cols-2 gap-4 bg-white p-4 rounded-xl border border-slate-200 text-xs">
                        <div>
                          <p className="text-[9px] font-bold text-slate-400 uppercase">Paciente</p>
                          <p className="font-extrabold text-slate-800">{currentP.name}, {currentP.age} anos ({currentP.profession})</p>
                        </div>
                        <div>
                          <p className="text-[9px] font-bold text-slate-400 uppercase">Diagnóstico Clínico</p>
                          <p className="font-extrabold text-rose-800">{currentP.diagnoses.join(", ")}</p>
                        </div>
                        <div className="col-span-2 pt-2 border-t border-slate-200">
                          <p className="text-[9px] font-bold text-slate-400 uppercase mb-1">Principais Queixas</p>
                          <ul className="list-disc pl-4 space-y-0.5 text-slate-700">
                            {currentP.complaints.map((c, idx) => (
                              <li key={idx}>{c}</li>
                            ))}
                          </ul>
                        </div>
                      </div>
                    )}

                    {/* SLIDE HISTORY */}
                    {(slide.type === "history-maria" || slide.type === "history-olsemar") && (
                      <div className="grid grid-cols-2 gap-4 text-xs">
                        <div className="bg-white p-3 rounded-xl border border-slate-200">
                          <p className="text-[9px] font-bold text-slate-400 uppercase mb-1">Histórico Patológico</p>
                          {isMaria ? (
                            <div className="space-y-1 text-slate-700">
                              <p><strong>Início:</strong> {maria.history.onset}</p>
                              <p><strong>Pregressa:</strong> {maria.history.past.join(", ")}</p>
                            </div>
                          ) : (
                            <div className="space-y-1 text-slate-700">
                              <p><strong>Evento:</strong> AVC Isquêmico em {olsemar.diagnoses[0].match(/\((.*?)\)/)?.[1]}</p>
                              <p><strong>Pregressa:</strong> {olsemar.history.past.join(", ")}</p>
                            </div>
                          )}
                        </div>
                        <div className="bg-white p-3 rounded-xl border border-slate-200">
                          <p className="text-[9px] font-bold text-slate-400 uppercase mb-1">Medicamentos de Uso Diário</p>
                          <ul className="list-disc pl-4 space-y-0.5 text-slate-700">
                            {currentP.history.medications.map((m, idx) => (
                              <li key={idx}>{m}</li>
                            ))}
                          </ul>
                        </div>
                      </div>
                    )}

                    {/* SLIDE EVALUATION */}
                    {(slide.type === "evaluation-maria" || slide.type === "evaluation-olsemar") && (
                      <div className="grid grid-cols-3 gap-3 text-xs bg-white p-4 rounded-xl border border-slate-200">
                        <div className="p-2 bg-slate-100/50 rounded-lg">
                          <p className="text-[9px] font-bold text-slate-400 uppercase">Marcha</p>
                          <p className="font-bold text-slate-800">{currentP.evaluation.gait}</p>
                        </div>
                        <div className="p-2 bg-slate-100/50 rounded-lg">
                          <p className="text-[9px] font-bold text-slate-400 uppercase">Equilíbrio</p>
                          <p className="font-bold text-slate-800">{currentP.evaluation.balance}</p>
                        </div>
                        <div className="p-2 bg-slate-100/50 rounded-lg">
                          <p className="text-[9px] font-bold text-slate-400 uppercase">Força / ADM</p>
                          <p className="font-bold text-slate-800">{currentP.evaluation.strengthAndROM}</p>
                        </div>
                        <div className="col-span-3 pt-2 border-t border-slate-200 text-slate-700">
                          <p className="text-[9px] font-bold text-slate-400 uppercase">Fatores Físicos Observados</p>
                          <p className="font-medium">{currentP.evaluation.physicalExam.join(" • ")}</p>
                          {currentP.evaluation.painScale && <p className="mt-1"><strong>Dor:</strong> {currentP.evaluation.painScale}</p>}
                        </div>
                      </div>
                    )}

                    {/* SLIDE OBJECTIVES & TECHNIQUES */}
                    {(slide.type === "techniques-maria" || slide.type === "techniques-olsemar") && (
                      <div className="grid grid-cols-2 gap-4 text-xs">
                        <div className="bg-white p-3 rounded-xl border border-slate-200 shadow-xs">
                          <p className="text-[9px] font-bold text-slate-400 uppercase mb-1">Objetivos Terapêuticos</p>
                          <ul className="list-disc pl-4 space-y-0.5 text-slate-700 font-medium">
                            {currentP.objectives.map((obj, idx) => (
                              <li key={idx}>{obj}</li>
                            ))}
                          </ul>
                        </div>
                        <div className="bg-white p-3 rounded-xl border border-slate-200 shadow-xs space-y-1.5">
                          <p className="text-[9px] font-bold text-slate-400 uppercase">Conduta & Técnicas Utilizadas</p>
                          <div className="space-y-1">
                            {currentP.techniques.map((tech, idx) => (
                              <div key={idx} className="bg-emerald-50/50 p-1.5 rounded border border-emerald-100/60">
                                <p className="font-bold text-emerald-900 text-[10px]">{tech.name}</p>
                                <p className="text-[9px] text-slate-500">{tech.description}</p>
                              </div>
                            ))}
                          </div>
                        </div>
                      </div>
                    )}

                    {/* SLIDE EVOLUTION */}
                    {(slide.type === "evolution-maria" || slide.type === "evolution-olsemar") && (
                      <div className="bg-white p-4 rounded-xl border border-slate-200 text-xs space-y-2">
                        <p className="text-[9px] font-bold text-slate-400 uppercase">Evolução Clínica & Feedbacks obtidos:</p>
                        <ul className="list-disc pl-4 space-y-1 text-slate-700 font-bold">
                          {currentP.feedback.map((f, idx) => (
                            <li key={idx} className="text-emerald-950">{f}</li>
                          ))}
                        </ul>
                      </div>
                    )}

                    {/* SLIDE CONCLUSION */}
                    {slide.type === "conclusion" && (
                      <div className="grid grid-cols-2 gap-4 text-xs">
                        <div className="bg-white p-3 rounded-xl border border-slate-200 shadow-xs">
                          <p className="text-[9px] font-bold text-slate-400 uppercase mb-1">Resultados Maria Genoveva</p>
                          <p className="text-slate-700">Diminuição de dor articular, controle de edema nos pés e tornozelos por pressão hidrostática, melhora mecânica da marcha e profundo relaxamento muscular geral.</p>
                        </div>
                        <div className="bg-white p-3 rounded-xl border border-slate-200 shadow-xs">
                          <p className="text-[9px] font-bold text-slate-400 uppercase mb-1">Resultados Olsemar Araújo</p>
                          <p className="text-slate-700">Ganho funcional do membro superior direito, evolução perceptível da coordenação e força muscular, melhora do padrão de marcha e segurança nas atividades diárias.</p>
                        </div>
                      </div>
                    )}
                  </div>

                  {/* Footer */}
                  <div className="border-t border-slate-200 pt-3 flex items-center justify-between text-[10px] text-slate-500">
                    <span>Estudante: <strong>{academic.academicName}</strong></span>
                    <span>Professor: <strong>{academic.professor}</strong></span>
                    <span>Data: <strong>{academic.date}</strong></span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
}
