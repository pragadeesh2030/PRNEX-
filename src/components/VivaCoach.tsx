import { useState, FormEvent, DragEvent, ChangeEvent } from "react";
import { 
  HelpCircle, 
  ChevronRight, 
  CheckCircle2, 
  Award, 
  Terminal, 
  Code, 
  BookOpen, 
  Lock, 
  Unlock, 
  Key, 
  AlertTriangle,
  RefreshCw,
  Sparkles,
  Info,
  Upload,
  FileCode,
  FileText
} from "lucide-react";
import { VIVA_SNIPPETS } from "../data/snippets";
import { CodeSnippet, CodeLine } from "../types";

export default function VivaCoach() {
  const [unlockedSnippet, setUnlockedSnippet] = useState<CodeSnippet | null>(null);
  const [activeLine, setActiveLine] = useState<CodeLine | null>(null);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [isDragging, setIsDragging] = useState(false);

  // Dynamic file parser to generate dynamic Viva questions and answers
  const parseUploadedFile = (fileName: string, fileContent: string) => {
    const extension = fileName.split('.').pop()?.toLowerCase() || '';
    const language = (extension === 'py' || extension === 'py3') ? 'python' : 'typescript';
    
    const rawLines = fileContent.split(/\r?\n/);
    // Limit to first 60 lines for preview density and focus
    const slicedLines = rawLines.slice(0, 60);
    
    const formattedLines = slicedLines.map((lineStr, idx) => {
      const lineNum = idx + 1;
      let concept = "Instruction Statement Execution";
      let explanation = "An active code instruction setting constants, manipulating values, or executing local computations.";
      let vivaQuestion = "How can you verify that this instruction functions perfectly under external stress?";
      let vivaAnswer = "By authoring targeted isolated Unit Tests using mock runners, and executing Integration testing to assert that other dependencies cooperate correctly.";

      const lineLower = lineStr.toLowerCase();

      if (lineLower.includes("import ") || lineLower.includes("require(") || lineLower.includes("from ")) {
        concept = "Dependency & Module Import";
        explanation = "Imports essential library packages or relative modules to initialize components or configure library features in memory.";
        vivaQuestion = "Why should module imports always reside at the top of the file?";
        vivaAnswer = "Placing imports at the top allows compilers and runtime systems to statically analyze dependencies, execute fast scoping, and flag missing packages before runtime execution.";
      } else if (lineLower.includes("def ") || lineLower.includes("function ") || lineLower.includes("class ") || lineLower.includes("=>")) {
        concept = "Routine & Function Declaration";
        explanation = "Defines a logical scope with parameters, encapsulating operations to support modularity and easy test coverage.";
        vivaQuestion = "What is the call-stack cost of invoking nested functions, and how do closures handle memory?";
        vivaAnswer = "Every invocation pushes a frame onto the runtime call stack. Closures hold references to their parent's scope variables, which prevents those variables from being garbage collected.";
      } else if (lineLower.includes("try:") || lineLower.includes("try {") || lineLower.includes("except") || lineLower.includes("catch")) {
        concept = "Exception Handling Gateway";
        explanation = "Safeguards execution from catastrophic fatal failures by catching unexpected errors gracefully inside a sandbox boundary.";
        vivaQuestion = "Why is catching a raw generic Exception considered a bad practice in structured code?";
        vivaAnswer = "Blanket interception hides hidden logic faults, syntax issues, or system crashes, making debugging difficult. It is best to catch specific anticipated exceptions.";
      } else if (lineLower.includes("return ")) {
        concept = "Context Resolution & Value Return";
        explanation = "Halts execution in the local block immediately and returns the evaluated payload to the caller script.";
        vivaQuestion = "What are the core advantages of returning immutable data models?";
        vivaAnswer = "Returning immutable records prevents side-effect mutations in outer blocks, ensuring state predictability, easier multi-threaded runs, and cleaner test assertions.";
      } else if (lineLower.includes("async") || lineLower.includes("await") || lineLower.includes("promise")) {
        concept = "Asynchronous Non-blocking Instruction";
        explanation = "Instructs the runtime engine to schedule this slow operations onto a background worker pool, allowing the main thread to remain active.";
        vivaQuestion = "What is the difference between synchronous execution and asynchronous event dispatching?";
        vivaAnswer = "Synchronous tasks block execution until they resolve, creating lag. Asynchronous tasks leverage the event loop to run long tasks (like network I/O) non-blockingly.";
      } else if (lineLower.includes("useeffect") || lineLower.includes("usestate") || lineLower.includes("usecontext") || lineLower.includes("useref")) {
        concept = "React State Hook Synchronization";
        explanation = "Hooks into React's render engine to manage reactive state variables or trigger synchronous side-effects on component mounts.";
        vivaQuestion = "What are the fundamental Rules of Hooks in React?";
        vivaAnswer = "Hooks must be called at the top level of functional components—never inside loops, conditions, or nested functions—to maintain a deterministic call index.";
      } else if (lineLower.includes("#") || lineLower.includes("//") || lineLower.includes("/*") || lineLower.includes("*/")) {
        concept = "Codebase Documentation / Inline Comment";
        explanation = "Provides readable annotations explaining system implementation details for other developers without altering runtime actions.";
        vivaQuestion = "Why are excessive comments sometimes seen as a code smell?";
        vivaAnswer = "Because code should be self-documenting. Clear variable names and modular design are preferred, as stale comments can mislead developers if the code changes.";
      } else if (lineLower.includes("if ") || lineLower.includes("else") || lineLower.includes("elif") || lineLower.includes("switch")) {
        concept = "Conditional Branching Gate";
        explanation = "Directs the control flow along separate computational pathways depending on whether a boolean expression evaluates to true or false.";
        vivaQuestion = "What is cyclomatic complexity, and how do conditional statements affect it?";
        vivaAnswer = "Cyclomatic complexity is a metric of the number of linear paths through code. Every conditional statement introduces branching, raising complexity and requiring more test coverage.";
      } else if (lineLower.includes("print(") || lineLower.includes("console.log")) {
        concept = "Standard Output Telemetry Log";
        explanation = "Pushes a textual stream to the system standard output for instant developer visualization and tracking.";
        vivaQuestion = "Why should production systems avoid excessive print statements?";
        vivaAnswer = "Console writes are synchronous blockings that slow down performance. Instead, structured logging libraries with different log levels (debug, info, error) are preferred.";
      }

      return {
        lineNumber: lineNum,
        code: lineStr,
        concept,
        explanation,
        vivaQuestion,
        vivaAnswer
      };
    });

    return {
      id: "uploaded-file",
      projectId: "custom",
      title: `Custom Code Analysis: ${fileName}`,
      language,
      description: `Dynamically analyzed and parsed code from "${fileName}". Click any line in the left workspace editor to immediately inspect its engineering concept and review specific examiner oral questions!`,
      lines: formattedLines
    };
  };

  // Handle uploaded file via input click
  const handleFileChange = (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    processFile(file);
  };

  // Process and read file contents
  const processFile = (file: File) => {
    setLoading(true);
    setError("");

    const reader = new FileReader();
    reader.onload = (event) => {
      const text = event.target?.result as string;
      if (!text) {
        setLoading(false);
        setError("Failed to read file contents or file is empty.");
        return;
      }

      setTimeout(() => {
        try {
          const parsedSnippet = parseUploadedFile(file.name, text);
          setUnlockedSnippet(parsedSnippet);
          setActiveLine(parsedSnippet.lines[0] || null);
          setError("");
        } catch (err) {
          setError("An error occurred while parsing the code file.");
        } finally {
          setLoading(false);
        }
      }, 800);
    };

    reader.onerror = () => {
      setLoading(false);
      setError("An error occurred while reading the file.");
    };

    reader.readAsText(file);
  };

  // Drag and drop handlers
  const handleDragOver = (e: DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    setIsDragging(true);
  };

  const handleDragLeave = () => {
    setIsDragging(false);
  };

  const handleDrop = (e: DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    setIsDragging(false);
    
    const file = e.dataTransfer.files?.[0];
    if (file) {
      processFile(file);
    }
  };

  // Load a reference vault snippet instantly
  const handleLoadVaultSnippet = (projectId: string) => {
    setLoading(true);
    setError("");
    setTimeout(() => {
      const found = VIVA_SNIPPETS.find((s) => s.projectId === projectId);
      if (found) {
        setUnlockedSnippet(found);
        setActiveLine(found.lines[0]);
      } else {
        setError("Failed to load snippet from vault.");
      }
      setLoading(false);
    }, 500);
  };

  const handleLockWorkspace = () => {
    setUnlockedSnippet(null);
    setActiveLine(null);
    setError("");
  };

  return (
    <section id="coach" className="bg-[#fbfbfd] dark:bg-zinc-950 py-24 px-6 relative overflow-hidden border-t border-zinc-200/80 dark:border-zinc-800/80 transition-colors duration-300">
      <div className="absolute top-1/2 left-10 w-[500px] h-[500px] rounded-full bg-blue-500/5 blur-[120px] pointer-events-none"></div>

      <div className="max-w-5xl mx-auto relative z-10">
        
        {/* Main Section Header */}
        <div className="text-center mb-12">
          <div className="inline-flex p-2 bg-emerald-500/10 dark:bg-emerald-950/20 border border-emerald-500/20 dark:border-emerald-900/50 rounded-xl text-emerald-700 dark:text-emerald-400 mb-4 items-center gap-1.5 text-xs font-mono uppercase tracking-wider">
            <Award className="w-4 h-4 text-emerald-600" />
            <span>Premium Academic Coaching</span>
          </div>
          <h2 className="font-sans font-black text-3xl sm:text-5xl text-[#1d1d1f] dark:text-zinc-100 tracking-tight uppercase">
            Oral Viva-Voce Preparation Coach
          </h2>
          <p className="font-sans text-[#86868b] dark:text-zinc-400 text-sm sm:text-base max-w-2xl mx-auto leading-relaxed mt-2">
            Copying code isn't enough to pass external academic reviews. Talk like a lead developer. Upload your custom code file below to instantly generate matching line-by-line examiner oral questions and scoring responses.
          </p>
        </div>

        {!unlockedSnippet ? (
          /* ================= ACTIVE FILE UPLOADER & DROPZONE ================= */
          <div className="max-w-2xl mx-auto space-y-6">
            
            {error && (
              <div className="p-4 bg-rose-50 dark:bg-rose-950/20 border border-rose-100 dark:border-rose-900/50 rounded-2xl text-xs text-rose-700 dark:text-rose-400 space-y-1 text-left flex items-start gap-2 animate-fade-in">
                <AlertTriangle className="w-4 h-4 flex-shrink-0 mt-0.5 text-rose-600" />
                <div>
                  <span className="font-bold block uppercase tracking-wider text-[10px]">Parser Exception</span>
                  <p className="leading-normal">{error}</p>
                </div>
              </div>
            )}

            {/* Drag & Drop Area */}
            <div
              onDragOver={handleDragOver}
              onDragLeave={handleDragLeave}
              onDrop={handleDrop}
              className={`glass-premium shadow-3d-premium border-2 border-dashed rounded-3xl p-8 sm:p-12 text-center transition-all duration-300 relative group flex flex-col items-center justify-center space-y-4 ${
                isDragging 
                  ? "border-[#0071e3] bg-blue-50/20 dark:bg-zinc-800" 
                  : "border-zinc-200 dark:border-zinc-800 hover:border-zinc-350 dark:hover:border-zinc-700"
              }`}
            >
              <input
                type="file"
                id="file-upload-input"
                className="hidden"
                onChange={handleFileChange}
                accept=".py,.js,.ts,.tsx,.java,.cpp,.h,.c,.html,.css,.txt"
              />

              {loading ? (
                <div className="space-y-3 py-6">
                  <RefreshCw className="w-12 h-12 animate-spin text-[#0071e3] mx-auto" />
                  <div>
                    <h3 className="font-sans font-bold text-sm text-[#1d1d1f] dark:text-zinc-100 uppercase">
                      Compiling Abstract Syntax Tree...
                    </h3>
                    <p className="font-sans text-xs text-zinc-400 mt-1">
                      Extracting logical components and synthesizing target examiner oral prompts.
                    </p>
                  </div>
                </div>
              ) : (
                <label 
                  htmlFor="file-upload-input"
                  className="cursor-pointer flex flex-col items-center justify-center space-y-4 w-full"
                >
                  <div className="w-16 h-16 rounded-2xl bg-zinc-50 dark:bg-zinc-950 p-[3px] flex items-center justify-center border border-zinc-200 dark:border-zinc-800 shadow-sm group-hover:scale-105 transition-transform">
                    <div className="w-full h-full rounded-xl bg-white dark:bg-zinc-900 flex items-center justify-center text-[#0071e3]">
                      <Upload className="w-6 h-6 animate-pulse" />
                    </div>
                  </div>

                  <div className="space-y-1.5 max-w-sm">
                    <h3 className="font-sans font-black text-lg text-[#1d1d1f] dark:text-zinc-100 uppercase tracking-tight">
                      Upload Project Code File
                    </h3>
                    <p className="font-sans text-xs text-zinc-500 dark:text-zinc-400 leading-normal">
                      Drag & drop your code file here, or <strong className="text-[#0071e3] underline">browse computer</strong>. Supports Python, TS, JS, Java, CPP, HTML, CSS, TXT.
                    </p>
                  </div>
                </label>
              )}
            </div>

            {/* Vault Snippet Launcher Options */}
            <div className="glass-premium shadow-3d-premium rounded-3xl p-6 space-y-4 text-left transition-colors duration-300">
              <div className="flex items-center gap-2 pb-2 border-b border-zinc-100 dark:border-zinc-850">
                <FileCode className="w-5 h-5 text-emerald-500" />
                <h4 className="font-sans font-black text-xs sm:text-sm text-[#1d1d1f] dark:text-zinc-100 uppercase tracking-wider">
                  Or Load Pre-built Reference Codebase
                </h4>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <button
                  onClick={() => handleLoadVaultSnippet("112")}
                  className="p-3.5 bg-zinc-50 hover:bg-zinc-100 dark:bg-zinc-950 dark:hover:bg-zinc-900 border border-zinc-200/60 dark:border-zinc-800 rounded-2xl text-left transition-all duration-200 group flex flex-col justify-between h-28 cursor-pointer"
                >
                  <div>
                    <span className="text-[8px] font-mono font-bold text-zinc-400 uppercase tracking-widest block">Project 112</span>
                    <h5 className="font-sans font-bold text-xs text-zinc-800 dark:text-zinc-200 group-hover:text-[#0071e3] mt-0.5 leading-snug">
                      Project Jarvis Assistant
                    </h5>
                  </div>
                  <span className="text-[9px] text-[#0071e3] font-mono flex items-center gap-0.5 mt-2">
                    auth.py <ChevronRight className="w-3 h-3 group-hover:translate-x-1 transition-transform" />
                  </span>
                </button>

                <button
                  onClick={() => handleLoadVaultSnippet("105")}
                  className="p-3.5 bg-zinc-50 hover:bg-zinc-100 dark:bg-zinc-950 dark:hover:bg-zinc-900 border border-zinc-200/60 dark:border-zinc-800 rounded-2xl text-left transition-all duration-200 group flex flex-col justify-between h-28 cursor-pointer"
                >
                  <div>
                    <span className="text-[8px] font-mono font-bold text-zinc-400 uppercase tracking-widest block">Project 105</span>
                    <h5 className="font-sans font-bold text-xs text-zinc-800 dark:text-zinc-200 group-hover:text-[#0071e3] mt-0.5 leading-snug">
                      E-Commerce Secure Core
                    </h5>
                  </div>
                  <span className="text-[9px] text-[#0071e3] font-mono flex items-center gap-0.5 mt-2">
                    dashboard.tsx <ChevronRight className="w-3 h-3 group-hover:translate-x-1 transition-transform" />
                  </span>
                </button>

                <button
                  onClick={() => handleLoadVaultSnippet("204")}
                  className="p-3.5 bg-zinc-50 hover:bg-zinc-100 dark:bg-zinc-950 dark:hover:bg-zinc-900 border border-zinc-200/60 dark:border-zinc-800 rounded-2xl text-left transition-all duration-200 group flex flex-col justify-between h-28 cursor-pointer"
                >
                  <div>
                    <span className="text-[8px] font-mono font-bold text-zinc-400 uppercase tracking-widest block">Project 204</span>
                    <h5 className="font-sans font-bold text-xs text-zinc-800 dark:text-zinc-200 group-hover:text-[#0071e3] mt-0.5 leading-snug">
                      TeleScraper Automation
                    </h5>
                  </div>
                  <span className="text-[9px] text-[#0071e3] font-mono flex items-center gap-0.5 mt-2">
                    scraper.py <ChevronRight className="w-3 h-3 group-hover:translate-x-1 transition-transform" />
                  </span>
                </button>
              </div>
            </div>

            <div className="flex gap-2.5 p-4 bg-blue-50/40 dark:bg-blue-950/20 border border-blue-100 dark:border-blue-900/40 rounded-2xl text-left">
              <Info className="w-4 h-4 text-[#0071e3] mt-0.5 flex-shrink-0" />
              <div>
                <span className="text-[9px] font-bold text-[#0071e3] uppercase tracking-wider block">
                  How line-by-line coaching works
                </span>
                <p className="text-[9px] text-zinc-500 dark:text-zinc-400 leading-normal">
                  Our compiler reads your syntax lines, identifies imports, declarations, exceptions, loops, and conditions, and pairs them with high-yield questions examiners ask during viva-voce evaluations. Click on any line to master the concept instantly.
                </p>
              </div>
            </div>

          </div>
        ) : (
          /* ================= DYNAMIC WORKSPACE INTERFACE ================= */
          <div className="space-y-6 animate-fade-in text-left">
            
            {/* Status bar */}
            <div className="flex flex-col sm:flex-row items-center justify-between gap-4 bg-emerald-50 dark:bg-emerald-950/30 border border-emerald-200/80 dark:border-emerald-900/50 rounded-2xl px-6 py-3.5 shadow-sm">
              <div className="flex items-center gap-2.5">
                <div className="w-8 h-8 rounded-full bg-emerald-100 dark:bg-emerald-950 flex items-center justify-center text-emerald-700 dark:text-emerald-400 flex-shrink-0 border border-emerald-200 dark:border-emerald-800">
                  <Unlock className="w-4 h-4" />
                </div>
                <div>
                  <span className="text-[9px] font-mono text-emerald-600 dark:text-emerald-400 font-bold block uppercase tracking-wider">
                    Viva Coaching Active • File Analysis Complete
                  </span>
                  <h4 className="font-sans font-bold text-sm text-zinc-800 dark:text-zinc-200">
                    {unlockedSnippet.title}
                  </h4>
                </div>
              </div>

              <button
                onClick={handleLockWorkspace}
                className="px-3.5 py-1.5 rounded-full bg-zinc-100 hover:bg-zinc-200 dark:bg-zinc-800 dark:hover:bg-zinc-700 text-[10px] text-zinc-600 dark:text-zinc-350 font-sans font-bold border border-zinc-200 dark:border-zinc-700 transition-colors shadow-sm cursor-pointer"
              >
                Upload Different File
              </button>
            </div>

            {/* Dynamic Sandbox Workspace */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
              
              {/* Left IDE Panel */}
              <div className="lg:col-span-7 glass-premium shadow-3d-premium rounded-3xl overflow-hidden flex flex-col transition-colors duration-300">
                
                {/* Window Header */}
                <div className="flex items-center justify-between px-6 py-4 bg-zinc-50 dark:bg-zinc-950 border-b border-zinc-200 dark:border-zinc-805 transition-colors">
                  <div className="flex items-center gap-2">
                    <span className="w-3 h-3 rounded-full bg-rose-400"></span>
                    <span className="w-3 h-3 rounded-full bg-amber-400"></span>
                    <span className="w-3 h-3 rounded-full bg-emerald-400"></span>
                    <span className="text-zinc-500 dark:text-zinc-400 font-mono text-[10px] ml-4 flex items-center gap-1.5">
                      <Terminal className="w-3.5 h-3.5 text-zinc-400" />
                      {unlockedSnippet.language === "typescript" ? "main.tsx" : "source.py"}
                    </span>
                  </div>
                  <span className="text-[9px] font-mono font-bold text-emerald-700 dark:text-emerald-400 uppercase tracking-wider bg-emerald-100 dark:bg-emerald-950/40 px-2 py-0.5 rounded border border-emerald-200/50 dark:border-emerald-900/40">
                    Parsed
                  </span>
                </div>

                {/* Snippet Header Description */}
                <div className="p-4 bg-zinc-50/50 dark:bg-zinc-950/40 border-b border-zinc-200 dark:border-zinc-805 text-zinc-500 dark:text-zinc-400 text-xs leading-relaxed font-sans">
                  {unlockedSnippet.description}
                </div>

                {/* Code Editor Body */}
                <div className="flex-grow p-4 sm:p-6 overflow-x-auto font-mono text-xs sm:text-sm bg-white dark:bg-zinc-905 select-none transition-colors">
                  <div className="min-w-[400px] space-y-1">
                    {unlockedSnippet.lines.map((line) => {
                      const isActive = activeLine?.lineNumber === line.lineNumber;
                      return (
                        <div
                          key={line.lineNumber}
                          onClick={() => setActiveLine(line)}
                          className={`group flex items-start gap-4 px-3 py-1.5 rounded-lg cursor-pointer transition-all duration-150 ${
                            isActive
                              ? "bg-emerald-500/5 dark:bg-emerald-500/10 border-l-4 border-emerald-500 text-[#1d1d1f] dark:text-zinc-100 font-medium"
                              : "hover:bg-zinc-50 dark:hover:bg-zinc-800/40 text-zinc-500 dark:text-zinc-400"
                          }`}
                        >
                          {/* Line Number */}
                          <span className={`w-6 text-right font-mono text-xs select-none flex-shrink-0 mt-0.5 ${
                            isActive ? "text-emerald-600 dark:text-emerald-400 font-bold" : "text-zinc-350 dark:text-zinc-600 group-hover:text-zinc-500"
                          }`}>
                            {line.lineNumber}
                          </span>
                          {/* Code string */}
                          <span className="whitespace-pre flex-grow text-[11px] sm:text-xs">
                            {line.code || " "}
                          </span>
                          {/* Hover Indicator */}
                          <span className="opacity-0 group-hover:opacity-100 text-[10px] text-zinc-400 font-sans transition-opacity flex-shrink-0">
                            Explain
                          </span>
                        </div>
                      );
                    })}
                  </div>
                </div>
              </div>

              {/* Right Explanation / Coaching Panel */}
              <div className="lg:col-span-5 flex flex-col glass-premium shadow-3d-premium rounded-3xl p-6 sm:p-8 space-y-6 justify-between transition-colors duration-300">
                {activeLine ? (
                  <div className="space-y-6 flex-grow flex flex-col justify-between">
                    <div className="space-y-5">
                      
                      {/* Title Concept */}
                      <div className="space-y-1">
                        <span className="text-[10px] text-zinc-400 dark:text-zinc-500 font-mono uppercase tracking-widest block">
                          Active Line ( Line {activeLine.lineNumber} )
                        </span>
                        <h3 className="font-sans font-black text-lg text-[#1d1d1f] dark:text-zinc-100 flex items-center gap-2">
                          <Code className="w-5 h-5 text-emerald-500 flex-shrink-0" />
                          {activeLine.concept}
                        </h3>
                      </div>

                      {/* Core Explanation */}
                      <div className="space-y-1.5">
                        <h4 className="font-sans font-bold text-[10px] text-zinc-400 dark:text-zinc-500 uppercase tracking-wider flex items-center gap-1.5 border-b border-zinc-100 dark:border-zinc-800 pb-1">
                          <BookOpen className="w-3.5 h-3.5 text-[#0071e3]" />
                          Architect Explanation
                        </h4>
                        <p className="font-sans text-xs text-zinc-600 dark:text-zinc-350 bg-zinc-50 dark:bg-zinc-950 p-3 rounded-xl border border-zinc-200/80 dark:border-zinc-805 leading-relaxed">
                          {activeLine.explanation}
                        </p>
                      </div>

                      {/* Examiner's Question */}
                      <div className="space-y-1.5">
                        <h4 className="font-sans font-bold text-[10px] text-zinc-400 dark:text-zinc-500 uppercase tracking-wider flex items-center gap-1.5 border-b border-zinc-100 dark:border-zinc-800 pb-1">
                          <HelpCircle className="w-3.5 h-3.5 text-rose-500" />
                          Examiner's Target Question
                        </h4>
                        <p className="font-sans text-xs font-bold text-rose-700 dark:text-rose-400 bg-rose-50 dark:bg-rose-950/50 p-3 rounded-xl border border-rose-200/60 dark:border-rose-900/40 leading-relaxed">
                          "{activeLine.vivaQuestion}"
                        </p>
                      </div>

                      {/* Ideal Response */}
                      <div className="space-y-1.5">
                        <h4 className="font-sans font-bold text-[10px] text-zinc-400 dark:text-zinc-500 uppercase tracking-wider flex items-center gap-1.5 border-b border-zinc-100 dark:border-zinc-800 pb-1">
                          <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500" />
                          Scoring Response ( Perfect Marks )
                        </h4>
                        <p className="font-sans text-xs text-emerald-700 dark:text-emerald-400 bg-emerald-50 dark:bg-emerald-950/50 p-3 rounded-xl border border-emerald-200/60 dark:border-emerald-900/40 leading-relaxed">
                          {activeLine.vivaAnswer}
                        </p>
                      </div>
                    </div>

                    <div className="pt-6 border-t border-zinc-100 dark:border-zinc-800">
                      <div className="flex gap-2 p-3 bg-zinc-50 dark:bg-zinc-950 border border-zinc-200 dark:border-zinc-800 rounded-xl items-start">
                        <span className="text-emerald-600 font-bold select-none text-xs">ℹ</span>
                        <span className="text-[10px] text-zinc-500 dark:text-zinc-400 leading-normal font-sans">
                          Click any other line inside the left editor window to instantly query and generate matching oral viva questions.
                        </span>
                      </div>
                    </div>
                  </div>
                ) : (
                  <div className="text-center py-12 flex flex-col items-center justify-center h-full space-y-4">
                    <HelpCircle className="w-12 h-12 text-zinc-300 dark:text-zinc-700 animate-pulse" />
                    <div>
                      <h4 className="font-sans font-bold text-zinc-400 text-sm">Select a Code Line</h4>
                      <p className="font-sans text-xs text-zinc-500 dark:text-zinc-400 max-w-xs mx-auto leading-normal mt-1">
                        Click any code line in the left editor panel to inspect its engineering concepts and examiner oral questions.
                      </p>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
