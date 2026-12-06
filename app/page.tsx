import About from "@/components/About";
import CallingCard from "@/components/CallingCard";
import Exhibitions from "@/components/Exhibitions";
import Footer from "@/components/Footer";
import Hero from "@/components/Hero";
import Nav from "@/components/Nav";
import Skills from "@/components/Skills";

export default function Home() {
  return (
    <>
      <TornEdgeFilter />
      <Nav />
      <main>
        <Hero />
        <About />
        <Exhibitions />
        <Skills />
        <CallingCard />
      </main>
      <Footer />
    </>
  );
}

/** SVG filter used by the hero name's torn-newspaper hover state. */
function TornEdgeFilter() {
  return (
    <svg width="0" height="0" aria-hidden="true" style={{ position: "absolute", width: 0, height: 0 }}>
      <defs>
        <filter id="torn-edge" x="-10%" y="-10%" width="120%" height="120%">
          <feTurbulence type="fractalNoise" baseFrequency="0.11" numOctaves={5} seed={5} result="n" />
          <feDisplacementMap in="SourceAlpha" in2="n" scale={9} xChannelSelector="R" yChannelSelector="G" result="da" />
          <feComposite in="SourceGraphic" in2="da" operator="in" result="d" />
          <feMorphology in="d" operator="dilate" radius={1.6} result="dil" />
          <feFlood floodColor="#2b2017" result="ink" />
          <feComposite in="ink" in2="dil" operator="in" result="rim" />
          <feGaussianBlur in="dil" stdDeviation={2.5} result="bl" />
          <feOffset in="bl" dx={2} dy={4} result="ob" />
          <feFlood floodColor="#1c1611" floodOpacity={0.55} result="sc" />
          <feComposite in="sc" in2="ob" operator="in" result="sh" />
          <feMerge>
            <feMergeNode in="sh" />
            <feMergeNode in="d" />
          </feMerge>
        </filter>
      </defs>
    </svg>
  );
}
