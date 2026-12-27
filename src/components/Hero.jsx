"use client";

import { useEffect, useRef } from "react";
import { AGENDAMENTO_URL } from "@/lib/api";

export default function Hero() {
  const videoRef = useRef(null);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    const movimentoReduzido = window.matchMedia("(prefers-reduced-motion: reduce)");
    const economiaDados = navigator.connection && navigator.connection.saveData;

    video.muted = true;
    video.defaultMuted = true;
    video.playbackRate = 0.55;

    const tocarVideo = () => {
      video.muted = true;
      video.playbackRate = 0.55;
      const promessa = video.play();
      if (promessa) promessa.catch(() => {});
    };

    video.addEventListener("loadedmetadata", tocarVideo);
    video.addEventListener("canplay", tocarVideo);
    document.addEventListener("pointerdown", tocarVideo, { once: true });
    document.addEventListener("touchstart", tocarVideo, { once: true });

    let observer;
    if (movimentoReduzido.matches || economiaDados) {
      video.removeAttribute("autoplay");
      video.pause();
    } else {
      tocarVideo();
      if ("IntersectionObserver" in window) {
        observer = new IntersectionObserver(
          (entradas) => {
            entradas.forEach((entrada) => {
              if (entrada.isIntersecting) tocarVideo();
              else video.pause();
            });
          },
          { threshold: 0.08 }
        );
        observer.observe(video);
      }
    }

    return () => {
      video.removeEventListener("loadedmetadata", tocarVideo);
      video.removeEventListener("canplay", tocarVideo);
      document.removeEventListener("pointerdown", tocarVideo);
      document.removeEventListener("touchstart", tocarVideo);
      if (observer) observer.disconnect();
    };
  }, []);

  return (
    <section className="hero" aria-label="Apresentação">
      <div className="hero-foto" aria-hidden="true">
        <video
          ref={videoRef}
          id="hero-video"
          autoPlay
          muted
          loop
          playsInline
          preload="metadata"
          disablePictureInPicture
          poster="/pacotes-assets/imagens/hero-massagem.jpg"
        >
          <source src="/pacotes-assets/imagens/hero-massagem.mp4" type="video/mp4" />
        </video>
      </div>
      <div className="hero-veu" aria-hidden="true"></div>
      <svg className="onda onda--hero" viewBox="0 0 600 120" preserveAspectRatio="none" aria-hidden="true">
        <path d="M0,70 C120,30 240,110 360,70 C460,38 540,90 600,60" />
        <path d="M0,84 C120,44 240,124 360,84 C460,52 540,104 600,74" />
        <path d="M0,98 C120,58 240,138 360,98 C460,66 540,118 600,88" />
        <path d="M0,56 C120,16 240,96 360,56 C460,24 540,76 600,46" />
      </svg>
      <div className="hero-conteudo">
        <p className="hero-linha entra" style={{ "--atraso": "0ms" }}>
          Recuperação&nbsp;&nbsp;•&nbsp;&nbsp;Relaxamento&nbsp;&nbsp;•&nbsp;&nbsp;Performance
        </p>
        <h1 className="hero-titulo entra" style={{ "--atraso": "70ms" }}>
          <span
            style={{
              position: "absolute",
              width: "1px",
              height: "1px",
              overflow: "hidden",
              clip: "rect(0 0 0 0)",
              whiteSpace: "nowrap",
            }}
          >
            Massoterapia em Teresina — Marcone Montini.{" "}
          </span>
          Desacelere.
        </h1>
        <p className="hero-assinatura entra" style={{ "--atraso": "140ms" }}>
          Seu corpo merece.
        </p>
        <p className="hero-apoio entra" style={{ "--atraso": "210ms" }}>
          Dor, tensão ou só o cansaço acumulado da semana?
          <br />
          No Horto, você entra travado e sai leve — atendimento
          <br />
          reservado, no seu horário, sem pressa e sem exposição.
        </p>
        <a
          className="botao botao--grande entra"
          style={{ "--atraso": "290ms" }}
          href={AGENDAMENTO_URL}
        >
          Agendar horário
        </a>
        <p className="hero-horario entra" style={{ "--atraso": "360ms" }}>
          Horto, Teresina&nbsp;&nbsp;•&nbsp;&nbsp;Hora marcada
        </p>
      </div>
    </section>
  );
}