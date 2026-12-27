export default function Objectives({ categorias = [] }) {
  if (!categorias.length) return null;
  return (
    <section className="secao objetivos" aria-labelledby="titulo-objetivos">
      <div className="container">
        <p className="rotulo revela">Por onde começar</p>
        <h2 className="titulo-secao revela" id="titulo-objetivos">O que seu corpo pede hoje?</h2>
        <div className="objetivos-grade">
          {categorias.map(({ categoria }, i) => (
            <a className="objetivo revela" href={i === 0 ? "#servicos" : `#${categoria.slug}`} key={categoria.slug}>
              <span className="objetivo-nome">{categoria.nome}</span>
              <span className="objetivo-desc">ver serviços e preços</span>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
