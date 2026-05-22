import { useApp } from "../context/AppContext";

export default function KeyboardHint({ t }) {
  const { theme } = useApp();
  const isDark = theme === "dark";

  return (
    <div
      className={`hidden lg:flex items-center justify-center gap-4 py-2 text-[10px] font-mono tracking-wide select-none ${
        isDark ? "text-white/15" : "text-black/20"
      }`}
      aria-hidden="true"
    >
      <span>{t.keyboardHint}</span>
    </div>
  );
}
