import HeroName from "./HeroName";
import s from "./Hero.module.css";

export default function Hero() {
  return (
    <header id="bill" className={s.hero}>
      <div className={s.frame}>
        <div className={s.inner}>
          <span className={`${s.corner} ${s.tl}`} aria-hidden="true">❦</span>
          <span className={`${s.corner} ${s.tr}`} aria-hidden="true">❦</span>
          <span className={`${s.corner} ${s.bl}`} aria-hidden="true">❦</span>
          <span className={`${s.corner} ${s.br}`} aria-hidden="true">❦</span>

          <div className={s.est}>
            <span>Est. MMXXV</span>
            <span className={s.red}>✦</span>
            <span>Portfolio</span>
            <span className={s.red}>✦</span>
            <span>MMXXVI</span>
          </div>
          <div className={`${s.rule} ${s.ruleTop}`} />

          <HeroName />

          <div className={`${s.rule} ${s.ruleBottom}`} />
          <div className={s.roles}>
            <span>Full-Stack Engineer</span>
            <span className={s.red}>·</span>
            <span>AI Builder</span>
            <span className={s.red}>·</span>
            <span>Hackathon Finalist</span>
          </div>
          <p className={s.intro}>
            I build full-stack web applications and AI systems — from Mars-rover route planning to semantic search
            and voice assistants.
          </p>

          <div className={s.ctas}>
            <a href="#exhibitions" className={`${s.ticket} ${s.ticketRed}`}>
              <span className={s.ticketInner}>
                <span className={s.ticketSmall}>Admit One · Nº IV</span>
                <span className={s.ticketBig}>View the Exhibitions</span>
              </span>
            </a>
            <a href="#calling-card" className={`${s.ticket} ${s.ticketInk}`}>
              <span className={s.ticketInner}>
                <span className={s.ticketSmall}>Correspondence · Nº VI</span>
                <span className={s.ticketBig}>Get in Touch</span>
              </span>
            </a>
          </div>
        </div>
      </div>
    </header>
  );
}
