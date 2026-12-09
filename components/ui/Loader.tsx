/*
 * From Uiverse.io by Nawsome - https://uiverse.io/Nawsome/young-goat-78
 * MIT License, Copyright (c) Nawsome
 */
import "./Loader.css";

interface LoaderProps {
  /** Announced to screen readers. */
  label?: string;
  className?: string;
}

/** Animated four-ring loader. Size follows the font size (6em); colours come from the app palette. */
export function Loader({ label = "Chargement…", className = "" }: LoaderProps) {
  return (
    <div role="status" className={`inline-flex ${className}`}>
      <svg className="sos-loader" width="240" height="240" viewBox="0 0 240 240" aria-hidden>
        <circle className="sos-loader__ring sos-loader__ring--a" cx="120" cy="120" r="105" fill="none" stroke="#000" strokeWidth="20" strokeDasharray="0 660" strokeDashoffset="-330" strokeLinecap="round" />
        <circle className="sos-loader__ring sos-loader__ring--b" cx="120" cy="120" r="35" fill="none" stroke="#000" strokeWidth="20" strokeDasharray="0 220" strokeDashoffset="-110" strokeLinecap="round" />
        <circle className="sos-loader__ring sos-loader__ring--c" cx="85" cy="120" r="70" fill="none" stroke="#000" strokeWidth="20" strokeDasharray="0 440" strokeLinecap="round" />
        <circle className="sos-loader__ring sos-loader__ring--d" cx="155" cy="120" r="70" fill="none" stroke="#000" strokeWidth="20" strokeDasharray="0 440" strokeLinecap="round" />
      </svg>
      <span className="sr-only">{label}</span>
    </div>
  );
}
