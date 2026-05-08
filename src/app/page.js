import Hero from "@/components/Hero";
import About from "@/components/About";
import Builds from "@/components/Builds";
import RideExperiences from "@/components/RideExperiences";
import Community from "@/components/Community";

export default function Home() {
  return (
    <main className="flex flex-col min-h-screen">
      <Hero />
      <About />
      <Builds />
      <RideExperiences />
      <Community />
    </main>
  );
}
