import About from "@/components/About";
import Contact from "@/components/Contact";
import Domains from "@/components/Domains";
import Experience from "@/components/Experience";
import GitHubProvider from "@/components/GitHubProvider";
import GitHubSection from "@/components/GitHubSection";
import Hero from "@/components/Hero";
import MeetMe from "@/components/MeetMe";
import Nav from "@/components/Nav";
import Playground from "@/components/Playground";
import Projects from "@/components/Projects";
import Research from "@/components/Research";
import Scene from "@/components/Scene";

export default function Page() {
  return (
    <GitHubProvider>
      <a
        href="#about"
        className="sr-only z-[100] rounded bg-white px-3 py-2 text-black focus:not-sr-only focus:fixed focus:left-3 focus:top-3"
      >
        Skip to content
      </a>
      <Scene />
      <Nav />
      <main>
        <Hero />
        <MeetMe />
        <About />
        <Domains />
        <Projects />
        <Research />
        <Experience />
        <Playground />
        <GitHubSection />
        <Contact />
      </main>
    </GitHubProvider>
  );
}
