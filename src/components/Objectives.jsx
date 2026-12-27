import { OBJECTIVES } from "@/data/siteData";

export default function Objectives() {
  return (
    <section className="secao objetivos" aria-labelledby="titulo-objetivos">
      <div className="container">
        <p className="rotulo revela">Por onde começar</p>
        <h2 className="titulo-secao revela" id="titulo-objetivos">
          O que seu corpo pede hoje?
        </h2>
        <div className="objetivos-grade">
          {OBJECTIVES.map((obj) => (
            <a className="objetivo revela" href={obj.href} key={obj.nome}>
              <span className="objetivo-nome">{obj.nome}</span>
              <span className="objetivo-desc">{obj.desc}</span>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}