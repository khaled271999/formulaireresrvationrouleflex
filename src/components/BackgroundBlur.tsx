import { Blurhash } from "react-blurhash";

export default function BackgroundBlur() {
  return (
    <>
      {/* occupe tout l’écran + n’intercepte pas les clics */}
      <Blurhash
        hash="L6PZfSi_.AyE_3t7t7R**0o#DgR4" // remplace par le tiens si tu veux
        resolutionX={32}
        resolutionY={32}
        punch={1}
        style={{
          position: "fixed",
          inset: 0,
          width: "100vw",
          height: "100vh", // <= pas 100%
          zIndex: 0,
          pointerEvents: "none",
        }}
      />
      {/* léger voile bleu par-dessus, pareil: aucune interaction */}
      <div
        className="bg-[rgba(0,174,239,0.08)]"
        style={{
          position: "fixed",
          inset: 0,
          zIndex: 1,
          pointerEvents: "none",
        }}
      />
    </>
  );
}
