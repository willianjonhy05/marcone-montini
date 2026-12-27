import { STEPS } from "@/data/siteData";

export default function HowItWorks() {
  return (
    <section className="secao como-funciona" aria-labelledby="titulo-como-funciona">
      <div className="container">
        <p className="rotulo revela">Simples assim</p>
        <h2 className="titulo-secao revela" id="titulo-como-funciona">
          Como funciona
        </h2>
        <ol className="passos">
          {STEPS.map((step) => (
            <li className="passo revela" key={step.numero}>
              <span className="passo-numero" aria-hidden="true">
                {step.numero}
              </span>
              <div>
                <h3>{step.titulo}</h3>
                <p>{step.desc}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}