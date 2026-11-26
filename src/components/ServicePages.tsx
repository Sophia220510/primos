import { business, productGroups, waLink } from "../final-data";
import { servicePages, productAdvice } from "../service-content";
import { Action, Arrow, Eyebrow, PageIntro, ProductImage, RouteLink } from "./FinalShared";

export function ServiceLinks() {
  return <section className="s-services f-container">
    <Eyebrow>SERVIÇOS EM SÃO PAULO</Eyebrow>
    <h2>Cromação e niquelação.<br /><em>Entenda o acabamento da sua peça.</em></h2>
    <div className="s-service-grid">{Object.entries(servicePages).map(([slug, page]) => <RouteLink className="s-service-card" key={slug} to={slug}>
      <h3>{page.name}</h3><p>{page.description}</p><span>Saiba mais <Arrow /></span>
    </RouteLink>)}</div>
  </section>;
}

export function ProductAdvice({ slug }: { slug: string }) {
  const advice = productAdvice[slug];
  if (!advice) return null;
  return <section className="s-product-advice f-container">
    <Eyebrow>PREPARE SUA CONSULTA</Eyebrow><h2>{advice[0]}</h2><p>{advice[1]}</p>
    <div className="s-inline-links"><RouteLink to="cromacao-em-sao-paulo">Conheça a cromação <Arrow /></RouteLink><RouteLink to="niquelacao-em-sao-paulo">Conheça a niquelação <Arrow /></RouteLink><RouteLink to="orcamento-de-cromacao">O que enviar para o orçamento <Arrow /></RouteLink></div>
  </section>;
}

export function ServicePage({ slug }: { slug: string }) {
  const page = servicePages[slug];
  return <>
    <PageIntro label="Serviços e orientação" parent={{to:"banhos",label:"Banhos & acabamentos"}} title={<>{page.name}.<br /><em>Da unidade ao lote.</em></>} text={page.intro} />
    <section className="s-detail f-container">
      <div className="s-copy">{page.sections.map((section) => <section key={section.title}><h2>{section.title}</h2><p>{section.text}</p></section>)}
        <section><h2>Peças atendidas pela Primos</h2><p>Veja fotografias dos trabalhos e informações para consultar cada aplicação.</p><div className="s-piece-links">{productGroups.map(g => <RouteLink key={g.slug} to={`pecas/${g.slug}`}>{g.name} <Arrow /></RouteLink>)}</div></section>
      </div>
      <aside className="s-service-aside"><ProductImage id={page.photo} priority sizes="(max-width: 800px) 90vw, 32vw" /><p className="s-photo-caption">Peças da Cromeação Primos.</p>
        <h2>Vamos avaliar sua peça?</h2><p>Fotos, material, medidas e quantidade ajudam a começar.</p>
        <a className="f-button" href={waLink(`Olá, Cromeação Primos! Gostaria de um orçamento de ${page.bath === "niquelacao" ? "niquelação" : page.bath === "cromacao" ? "cromação" : "acabamento"}. Posso enviar fotos, medidas e quantidade das peças?`)} target="_blank" rel="noopener noreferrer">Enviar fotos no WhatsApp <Arrow /></a>
        <Action to={page.bath ? `contato?banho=${page.bath}` : "contato"} secondary>Preparar meu orçamento</Action>
        <p><strong>Atendimento em São Paulo</strong><br />Rua Frei Inocêncio, 46 — Jardim São Gabriel<br />CEP 03940-050<br />{business.hours}</p>
        <p><a href="tel:+5511914935874">{business.phone}</a><br /><a href={`mailto:${business.email}`}>{business.email}</a></p>
        <RouteLink className="f-text-link" to="mario-reis">Conheça Mario Reis, no ramo desde 1983 <Arrow /></RouteLink>
      </aside>
    </section>
    <section className="s-questions f-container"><Eyebrow>PERGUNTAS FREQUENTES</Eyebrow><h2>Antes de solicitar o serviço.</h2>{page.questions.map(([q,a]) => <details key={q}><summary>{q}</summary><p>{a}</p></details>)}</section>
    <ServiceLinks />
  </>;
}
