import { Header } from "@/components/Header";
import { Hero } from "@/components/Hero";
import { Effects } from "@/components/Effects";
import { Benefits, Services, About, Process, FAQ, Footer } from "@/components/Sections";
import { Projects } from "@/components/Projects";
import { Contacts } from "@/components/Contacts";
export default function Home() {
  return (
    <>
      <Header />
      <main id="content">
        <Hero />
        <Benefits />
        <Services />
        <Projects />
        <About />
        <Process />
        <FAQ />
        <Contacts />
      </main>
      <Footer />
      <Effects />
    </>
  );
}
