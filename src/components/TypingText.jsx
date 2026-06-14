import { useState, useEffect, useMemo } from "react";

export default function TypingText({
  texts = ["Full Stack Developer", "AI Engineer", "Python Developer", "Automation Engineer"],
  typingSpeed = 100,
  deletingSpeed = 50,
  delayBetween = 2000,
}) {
  const [currentText, setCurrentText] = useState("");
  const [textIndex, setTextIndex] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);

  const memoizedTexts = useMemo(() => texts, [texts]);

  useEffect(() => {
    let timer;
    const fullText = memoizedTexts[textIndex];

    if (isDeleting) {
      // Deleting effect
      timer = setTimeout(() => {
        setCurrentText((prev) => prev.slice(0, -1));
      }, deletingSpeed);
    } else {
      // Typing effect
      timer = setTimeout(() => {
        setCurrentText((prev) => fullText.slice(0, prev.length + 1));
      }, typingSpeed);
    }

    // If typing completed, pause and then start deleting
    if (!isDeleting && currentText === fullText) {
      clearTimeout(timer);
      timer = setTimeout(() => {
        setIsDeleting(true);
      }, delayBetween);
    }

    // If deleting completed, move to next text
    if (isDeleting && currentText === "") {
      clearTimeout(timer);
      setIsDeleting(false);
      setTextIndex((prev) => (prev + 1) % memoizedTexts.length);
    }

    return () => clearTimeout(timer);
  }, [currentText, isDeleting, textIndex, memoizedTexts, typingSpeed, deletingSpeed, delayBetween]);

  return (
    <span className="inline-flex items-center text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-purple-400 to-indigo-400 font-mono font-bold tracking-wide">
      {currentText}
      <span className="w-[3px] h-[1.1em] ml-1 bg-cyan-400 inline-block animate-pulse shadow-[0_0_8px_rgba(34,211,238,0.8)]" />
    </span>
  );
}
