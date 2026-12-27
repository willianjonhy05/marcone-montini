"use client";

import { useEffect, useRef, useState } from "react";
import { buildWhatsAppUrl } from "@/data/siteData";

export default function Header() {
  const [rolou, setRolou] = useState(false);
  const [menuAberto, setMenuAberto] = useState(false);
  const menuRef = useRef(null);
  const botaoRef = useRef(null);

  useEffect(() => {
    let aguardando = false;
    const atualizar = () => {
      aguardando = false;
      setRolou((window.scrollY || window.pageYOffset) > 24);
    };
    const onScroll = () => {
      if (!aguardando) {
        aguardando = true;
        window.requestAnimationFrame(atualizar);
      }
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    atualizar();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const onClickFora = (e) => {
      if (
        menuRef.current &&
        !menuRef.current.contains(e.target) &&
        botaoRef.current &&
        !botaoRef.current.contains(e.target)
      ) {
        setMenuAberto(false);
      }
    };
    const onKeyDown = (e) => {
      if (e.key === "Escape") setMenuAberto(false);
    };
    document.addEventListener("click", onClickFora);
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("click", onClickFora);
      document.removeEventListener("keydown", onKeyDown);
    };
  }, []);

  const fecharMenu = () => setMenuAberto(false);

  return (
    <header className={`cabecalho${rolou ? " rolou" : ""}`} id="cabecalho">
      <a className="marca" href="#inicio" aria-label="Marcone Montini — voltar ao início">
        <img
          src="/pacote-assets/logo/logo-monograma-transparente.png"
          alt=""
          width={48}
          height={48}
        />
        <span className="marca-texto">
          <strong>Marcone Montini</strong>
        </span>
      </a>

      <button
        ref={botaoRef}
        className="menu-botao"
        id="menu-botao"
        aria-expanded={menuAberto}
        aria-controls="menu"
        aria-label={menuAberto ? "Fechar menu" : "Abrir menu"}
        onClick={() => setMenuAberto((prev) => !prev)}
      >
        <span></span>
        <span></span>
        <span></span>
      </button>

      <nav
        ref={menuRef}
        className={`menu${menuAberto ? " aberto" : ""}`}
        id="menu"
        aria-label="Navegação principal"
      >
        <a href="#inicio" onClick={fecharMenu}>Início</a>
        <a href="#servicos" onClick={fecharMenu}>Serviços</a>
        <a href="#sobre" onClick={fecharMenu}>Sobre</a>
        <a href="#onde" onClick={fecharMenu}>Onde fica</a>
        <a
          className="menu-agendar"
          href={buildWhatsAppUrl()}
          target="_blank"
          rel="noopener noreferrer"
          onClick={fecharMenu}
        >
          Agendar pelo WhatsApp
        </a>
      </nav>
    </header>
  );
}