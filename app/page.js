"use client";

import { useEffect } from "react";

const WHATS = "https://wa.me/5517997254480";
const INSTA = "https://www.instagram.com/robsin_sousa/";

const auto = [
  ["Lavação detalhada", "Limpeza interna e externa detalhada, com cuidado em cada canto do carro."],
  ["Polimento e cristalização", "Brilho renovado e proteção para a pintura, com acabamento de carro novo."],
  ["Insulfilm", "Troca e aplicação de insulfilm com acabamento limpo e sem bolhas."],
  ["Revitalização de interior", "Interior renovado, plásticos e tecidos tratados para voltar a parecer novo."],
];

const casa = [
  ["Sofás", "Higienização profunda que remove sujeira, ácaros e maus odores do tecido."],
  ["Tapetes e poltronas", "Descontaminação e realce da cor original, sem agredir as fibras."],
  ["Colchões", "Limpeza profunda com produtos germicidas e bactericidas."],
  ["Bancos de carro", "Bancos, teto, carpetes e forros higienizados por dentro."],
];

function Cards({ items }) {
  return (
    <div className="grid">
      {items.map(([t, d], i) => (
        <article className="card reveal" style={{ transitionDelay: `${i * 90}ms` }} key={t}>
          <div className="photo">[FOTO]</div>
          <h3>{t}</h3>
          <p>{d}</p>
        </article>
      ))}
    </div>
  );
}

export default function Page() {
  useEffect(() => {
    const io = new IntersectionObserver(
      (es) => es.forEach((e) => e.isIntersecting && e.target.classList.add("in")),
      { threshold: 0.15 }
    );
    document.querySelectorAll(".reveal").forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);

  return (
    <main>
      <header>
        <a className="logo" href="#">TOP<span>CLEAN</span></a>
        <nav>
          <a href="#auto">Automotiva</a>
          <a href="#casa">Estofados</a>
          <a href="#antes">Antes e depois</a>
        </nav>
        <a className="btn small" href={WHATS} target="_blank" rel="noreferrer">Agendar no WhatsApp</a>
      </header>

      <section className="hero">
        <div className="glow" />
        <p className="tag reveal">Estética automotiva e higienização de estofados</p>
        <h1 className="reveal">Seu carro e seu sofá<br />com cara de <em>novo</em>.</h1>
        <p className="sub reveal">
          Lavação detalhada, polimento, cristalização e higienização profunda de estofados,
          com produtos germicidas e bactericidas que combatem maus odores e realçam a cor original do tecido.
        </p>
        <div className="cta reveal">
          <a className="btn" href={WHATS} target="_blank" rel="noreferrer">Pedir orçamento no WhatsApp</a>
          <a className="btn ghost" href={INSTA} target="_blank" rel="noreferrer">Ver trabalhos no Instagram</a>
        </div>
      </section>

      <section id="auto">
        <h2 className="reveal">Estética automotiva</h2>
        <Cards items={auto} />
      </section>

      <section id="casa">
        <h2 className="reveal">Higienização de estofados</h2>
        <Cards items={casa} />
      </section>

      <section id="antes">
        <h2 className="reveal">Antes e depois</h2>
        <div className="grid">
          {[1, 2, 3, 4].map((n, i) => (
            <div className="photo big reveal" style={{ transitionDelay: `${i * 90}ms` }} key={n}>[FOTO]</div>
          ))}
        </div>
      </section>

      <section>
        <h2 className="reveal">Como funciona</h2>
        <div className="grid three">
          {[
            ["1. Chama no WhatsApp", "Conta o que você precisa, carro ou estofado."],
            ["2. Recebe o orçamento", "Valor fechado antes de começar, sem surpresa."],
            ["3. Agenda o serviço", "Combinamos o melhor dia e horário pra você."],
          ].map(([t, d], i) => (
            <article className="card reveal" style={{ transitionDelay: `${i * 90}ms` }} key={t}>
              <h3>{t}</h3>
              <p>{d}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="final reveal">
        <h2>Pronto pra deixar tudo limpo de verdade?</h2>
        <a className="btn" href={WHATS} target="_blank" rel="noreferrer">Chamar no WhatsApp</a>
      </section>

      <footer>
        <strong>Top Clean</strong> · Robson Sousa ·{" "}
        <a href={WHATS} target="_blank" rel="noreferrer">17 99725-4480</a> ·{" "}
        <a href={INSTA} target="_blank" rel="noreferrer">@robsin_sousa</a>
        <div className="muted">Cidade de atendimento: [COMPLETAR]</div>
      </footer>

      <a className="float" href={WHATS} target="_blank" rel="noreferrer" aria-label="WhatsApp">WhatsApp</a>
    </main>
  );
}
