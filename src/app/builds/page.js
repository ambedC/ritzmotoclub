import Builds from "@/components/Builds";
import Gallery from "@/components/Gallery";

export default function BuildsPage() {
  return (
    <main className="flex flex-col min-h-screen pt-24">
      <Builds />
      <Gallery />
    </main>
  );
}
