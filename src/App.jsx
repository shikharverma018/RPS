import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { 
  Hand, 
  Files, 
  Scissors, 
  RotateCcw, 
  Trophy, 
  User, 
  Cpu,
  Swords
} from "lucide-react";

const Emojis = {
  ROCK: <Hand size={48} className="rotate-90" />,
  PAPER: <Files size={48} />,
  SCISSORS: <Scissors size={48} />
};

export default function App() {
  const [userMove, setUserMove] = useState(null);
  const [computerMove, setComputerMove] = useState(null);
  const [userScore, setUserScore] = useState(0);
  const [computerScore, setComputerScore] = useState(0);
  const [result, setResult] = useState("");
  const [isAnimating, setIsAnimating] = useState(false);

  const generateComputerMove = () => {
    const moves = ["ROCK", "PAPER", "SCISSORS"];
    return moves[Math.floor(Math.random() * moves.length)];
  };

  const handleClick = (move) => {
    if (isAnimating) return;
    
    setIsAnimating(true);
    setUserMove(null);
    setComputerMove(null);
    setResult("");

    // Simulate "thinking" or "shaking" delay
    setTimeout(() => {
      const computer = generateComputerMove();
      setUserMove(move);
      setComputerMove(computer);

      if (move === computer) {
        setResult("DRAW");
      } else if (
        (move === "ROCK" && computer === "SCISSORS") ||
        (move === "PAPER" && computer === "ROCK") ||
        (move === "SCISSORS" && computer === "PAPER")
      ) {
        setResult("YOU WIN");
        setUserScore(s => s + 1);
      } else {
        setResult("AI WINS");
        setComputerScore(s => s + 1);
      }
      setIsAnimating(false);
    }, 800);
  };

  const handleReset = () => {
    setUserMove(null);
    setComputerMove(null);
    setUserScore(0);
    setComputerScore(0);
    setResult("");
  };

  return (
    <div className="animate-fade">
      {/* Header & Scoreboard */}
      <header className="mb-12">
        <h1 className="text-gradient text-[3.5rem] font-black mb-8">STELLAR SHOWDOWN</h1>
        <div className="glass-card score-board animate-pop">
          <div className="flex flex-col items-center">
            <div className="flex items-center gap-2 text-muted mb-2">
              <User size={18} /> PLAYER
            </div>
            <div className="text-4xl font-bold">{userScore}</div>
          </div>
          <div className="flex items-center px-4">
            <div className="h-12 w-[1px] bg-glass-border mx-4" />
            <Trophy className="text-secondary opacity-50" />
            <div className="h-12 w-[1px] bg-glass-border mx-4" />
          </div>
          <div className="flex flex-col items-center">
            <div className="flex items-center gap-2 text-muted mb-2">
              <Cpu size={18} /> NEURAL AI
            </div>
            <div className="text-4xl font-bold">{computerScore}</div>
          </div>
        </div>
      </header>

      {/* Battle Arena */}
      <main className="arena">
        <AnimatePresence mode="wait">
          {isAnimating ? (
            <motion.div 
              key="shaking"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="flex items-center gap-12"
            >
              <motion.div animate={{ y: [0, -20, 0] }} transition={{ repeat: Infinity, duration: 0.4 }}>
                <Hand size={80} className="rotate-90 text-primary opacity-50" />
              </motion.div>
              <Swords size={48} className="text-accent animate-pulse" />
              <motion.div animate={{ y: [0, -20, 0] }} transition={{ repeat: Infinity, duration: 0.4, delay: 0.2 }}>
                <Hand size={80} className="-rotate-90 text-secondary opacity-50" />
              </motion.div>
            </motion.div>
          ) : userMove ? (
            <motion.div 
              key="result"
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              className="flex items-center gap-8 md:gap-20"
            >
              <div className="flex flex-col items-center gap-4">
                <div className="text-xs tracking-widest text-muted">YOU PICKED</div>
                <div className={`p-8 rounded-full glass-card border-2 ${result === "YOU WIN" ? "border-primary animate-glow" : "border-transparent"}`}>
                  <div className="text-primary">{Emojis[userMove]}</div>
                </div>
              </div>

              <div className="result-overlay">
                <div className={`result-text ${result === "YOU WIN" ? "text-primary" : result === "AI WINS" ? "text-accent" : "text-white"}`}>
                  {result}
                </div>
              </div>

              <div className="flex flex-col items-center gap-4">
                <div className="text-xs tracking-widest text-muted">AI PICKED</div>
                <div className={`p-8 rounded-full glass-card border-2 ${result === "AI WINS" ? "border-accent animate-glow" : "border-transparent"}`}>
                  <div className="text-secondary">{Emojis[computerMove]}</div>
                </div>
              </div>
            </motion.div>
          ) : (
            <div className="text-muted italic opacity-50 tracking-[0.2em]">WAITING FOR YOUR MOVE...</div>
          )}
        </AnimatePresence>
      </main>

      {/* Controls */}
      <section className="flex flex-col items-center">
        <div className="choice-container">
          {["ROCK", "PAPER", "SCISSORS"].map((move) => (
            <button
              key={move}
              onClick={() => handleClick(move)}
              disabled={isAnimating}
              className={`choice-card ${userMove === move ? "active" : ""}`}
            >
              <div className="choice-icon">{Emojis[move]}</div>
              <span className="font-bold tracking-widest text-xs opacity-70">{move}</span>
            </button>
          ))}
        </div>

        <button onClick={handleReset} className="btn-reset flex items-center gap-2 group">
          <RotateCcw size={16} className="group-hover:rotate-180 transition-transform duration-500" />
          RESET SIMULATION
        </button>
      </section>
    </div>
  );
}