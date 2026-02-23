import { useState, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import confetti from "canvas-confetti";
import heroImg from "@/assets/birthday-hero.jpg";
import memory1 from "@/assets/memory-1.jpg";
import memory2 from "@/assets/memory-2.jpg";
import memory3 from "@/assets/memory-3.jpg";
import memory4 from "@/assets/memory-4.jpg";

const memories = [
  { src: memory1, caption: "Great times together 💛" },
  { src: memory2, caption: "The sweetest moments 🍰" },
  { src: memory3, caption: "Celebrating you! 🎈" },
  { src: memory4, caption: "Surprises & joy 🎁" },
];

const FloatingEmoji = ({ emoji, delay, x }: { emoji: string; delay: number; x: number }) => (
  <motion.span
    className="absolute text-3xl md:text-5xl pointer-events-none select-none"
    initial={{ y: "100vh", x: 0, opacity: 0, rotate: 0 }}
    animate={{ y: "-20vh", opacity: [0, 1, 1, 0], rotate: 360 }}
    transition={{ duration: 5, delay, ease: "easeOut" }}
    style={{ left: `${x}%` }}
  >
    {emoji}
  </motion.span>
);

const emojis = ["🎂", "🎁", "🎈", "🎉", "✨", "💛", "🥳", "🍰", "🎊", "💖"];

export default function BirthdaySurprise() {
  const [revealed, setRevealed] = useState(false);

  const fireConfetti = useCallback(() => {
    const duration = 5000;
    const end = Date.now() + duration;
    const colors = ["#f59e0b", "#ef4444", "#ec4899", "#8b5cf6", "#06b6d4", "#10b981"];

    const frame = () => {
      confetti({ particleCount: 3, angle: 60, spread: 55, origin: { x: 0 }, colors });
      confetti({ particleCount: 3, angle: 120, spread: 55, origin: { x: 1 }, colors });
      if (Date.now() < end) requestAnimationFrame(frame);
    };
    frame();
    confetti({ particleCount: 200, spread: 120, origin: { y: 0.6 }, colors });
  }, []);

  const handleReveal = () => {
    if (revealed) return;
    setRevealed(true);
    fireConfetti();
  };

  return (
    <div className="min-h-screen bg-background">
      <AnimatePresence mode="wait">
        {!revealed ? (
          /* ── GIFT BOX SCREEN ── */
          <motion.div
            key="gift"
            className="fixed inset-0 flex flex-col items-center justify-center gap-8 px-6 bg-background z-50"
            exit={{ opacity: 0, scale: 0.9 }}
            transition={{ duration: 0.5 }}
          >
            {/* Background sparkles */}
            <div className="absolute inset-0 overflow-hidden pointer-events-none">
              {[...Array(8)].map((_, i) => (
                <motion.div
                  key={i}
                  className="absolute w-2 h-2 rounded-full bg-primary/40"
                  style={{ left: `${10 + i * 11}%`, top: `${15 + (i % 4) * 20}%` }}
                  animate={{ scale: [0, 1.5, 0], opacity: [0, 0.7, 0] }}
                  transition={{ duration: 2.5, delay: i * 0.35, repeat: Infinity }}
                />
              ))}
            </div>

            <motion.p
              className="text-muted-foreground text-lg tracking-widest uppercase"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
            >
              You've got a surprise
            </motion.p>

            <motion.button
              onClick={handleReveal}
              className="relative w-44 h-44 md:w-56 md:h-56 rounded-3xl bg-card flex items-center justify-center cursor-pointer border-2 border-primary/20 animate-pulse-glow select-none"
              initial={{ scale: 0, rotate: -10 }}
              animate={{ scale: 1, rotate: 0 }}
              transition={{ type: "spring", stiffness: 200, damping: 15, delay: 0.4 }}
              whileHover={{ scale: 1.08, rotate: 3 }}
              whileTap={{ scale: 0.92 }}
            >
              <span className="text-7xl md:text-9xl animate-float">🎁</span>
            </motion.button>

            <motion.p
              className="text-foreground font-medium text-xl"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.8 }}
            >
              Tap to open!
            </motion.p>
          </motion.div>
        ) : (
          /* ── REVEALED CONTENT ── */
          <motion.div
            key="content"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.3 }}
          >
            {/* Floating emojis overlay */}
            <div className="fixed inset-0 overflow-hidden pointer-events-none z-40">
              {emojis.map((emoji, i) => (
                <FloatingEmoji key={i} emoji={emoji} delay={0.2 + i * 0.35} x={5 + i * 9} />
              ))}
            </div>

            {/* ── HERO SECTION ── */}
            <section className="relative h-screen flex items-center justify-center overflow-hidden">
              <div className="absolute inset-0">
                <img src={heroImg} alt="Birthday celebration" className="w-full h-full object-cover" />
                <div className="absolute inset-0 bg-foreground/50" />
              </div>

              <div className="relative z-10 text-center px-6">
                <motion.span
                  className="text-8xl md:text-[10rem] block"
                  initial={{ scale: 0, rotate: -30 }}
                  animate={{ scale: 1, rotate: 0 }}
                  transition={{ type: "spring", delay: 0.5 }}
                >
                  🎂
                </motion.span>

                <motion.h1
                  className="font-display text-5xl md:text-8xl font-black text-card mt-4 leading-tight"
                  initial={{ y: 40, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{ delay: 0.7 }}
                >
                  Happy Birthday!
                </motion.h1>

                <motion.p
                  className="text-card/90 text-xl md:text-2xl mt-4 max-w-lg mx-auto"
                  initial={{ y: 20, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{ delay: 0.9 }}
                >
                  Today is all about you. Scroll down for your surprise! ✨
                </motion.p>

                <motion.div
                  className="mt-10"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 1.3 }}
                >
                  <span className="text-card/70 text-sm tracking-widest uppercase animate-bounce inline-block">
                    ↓ Scroll down ↓
                  </span>
                </motion.div>
              </div>
            </section>

            {/* ── MESSAGE SECTION ── */}
            <section className="py-20 md:py-32 px-6 bg-card">
              <motion.div
                className="max-w-2xl mx-auto text-center"
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.7 }}
              >
                <span className="text-6xl block mb-6">💌</span>
                <h2 className="font-display text-3xl md:text-5xl font-bold text-foreground mb-6">
                  A Little Message For You
                </h2>
                <p className="text-lg md:text-xl text-muted-foreground leading-relaxed">
                  On this special day, I just want you to know how incredible you are.
                  You light up every room, make everyone smile, and the world is a better
                  place because you're in it. Here's to another year of adventures,
                  laughter, and making beautiful memories together!
                </p>
                <div className="mt-8 inline-block px-8 py-3 rounded-full bg-primary text-primary-foreground font-semibold text-lg">
                  🥳 You're amazing! 🥳
                </div>
              </motion.div>
            </section>

            {/* ── PHOTO MEMORIES ── */}
            <section className="py-20 md:py-32 px-6 bg-background">
              <motion.h2
                className="font-display text-3xl md:text-5xl font-bold text-foreground text-center mb-4"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
              >
                Our Memories 📸
              </motion.h2>
              <motion.p
                className="text-muted-foreground text-center mb-12 text-lg"
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
              >
                Some of our favorite moments together
              </motion.p>

              <div className="max-w-5xl mx-auto grid grid-cols-1 sm:grid-cols-2 gap-6">
                {memories.map((mem, i) => (
                  <motion.div
                    key={i}
                    className="group relative rounded-2xl overflow-hidden shadow-lg border border-border"
                    initial={{ opacity: 0, y: 30, scale: 0.95 }}
                    whileInView={{ opacity: 1, y: 0, scale: 1 }}
                    viewport={{ once: true, margin: "-50px" }}
                    transition={{ delay: i * 0.15, duration: 0.5 }}
                    whileHover={{ y: -5 }}
                  >
                    <img
                      src={mem.src}
                      alt={mem.caption}
                      className="w-full h-64 sm:h-72 object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-foreground/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                    <p className="absolute bottom-4 left-4 right-4 text-card font-medium text-lg opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                      {mem.caption}
                    </p>
                  </motion.div>
                ))}
              </div>
            </section>

            {/* ── VIDEO MESSAGE SECTION ── */}
            <section className="py-20 md:py-32 px-6 bg-card">
              <motion.div
                className="max-w-3xl mx-auto text-center"
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.7 }}
              >
                <span className="text-6xl block mb-6">🎥</span>
                <h2 className="font-display text-3xl md:text-5xl font-bold text-foreground mb-6">
                  A Special Video For You
                </h2>
                <p className="text-muted-foreground text-lg mb-10">
                  Press play and enjoy this message from the heart 💖
                </p>

                <div className="relative aspect-video rounded-2xl overflow-hidden border-2 border-border bg-muted flex items-center justify-center">
                  {/* Replace this with a real video: <video src="your-video.mp4" controls className="w-full h-full object-cover" /> */}
                  <div className="text-center px-6">
                    <span className="text-6xl block mb-4">🎬</span>
                    <p className="text-muted-foreground text-lg">
                      Your video will appear here
                    </p>
                    <p className="text-muted-foreground/60 text-sm mt-2">
                      Replace this placeholder with your video file
                    </p>
                  </div>
                </div>
              </motion.div>
            </section>

            {/* ── FINAL WISH ── */}
            <section className="py-24 md:py-36 px-6 bg-background text-center">
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
              >
                <span className="text-7xl md:text-9xl block mb-6">🎉</span>
                <h2 className="font-display text-4xl md:text-6xl font-black text-primary mb-4">
                  Make a Wish!
                </h2>
                <p className="text-xl text-muted-foreground max-w-md mx-auto">
                  Close your eyes, take a deep breath, and make your biggest wish come true.
                </p>
                <p className="mt-8 text-foreground font-semibold text-2xl">
                  With all my love 💛
                </p>
              </motion.div>
            </section>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
