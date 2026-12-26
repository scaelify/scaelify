/** Text that lights up word by word as it scrolls through the screen. */
export default function ScrubWords({ text, className = "" }: { text: string; className?: string }) {
  return (
    <p data-words className={className}>
      {text.split(" ").map((word, i) => <span key={i}><span data-word>{word}</span>{" "}</span>)}
    </p>
  );
}
