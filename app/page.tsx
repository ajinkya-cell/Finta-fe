import { Container } from "@/components/container";
import { Hero } from "@/components/hero";
import { Navbar } from "@/components/navbar";
import Image from "next/image";

export default function Home() {
  return (
    <div
      className="min-h-screen  w-full  items-center"
      style={{
      background: "radial-gradient(circle at center, #bfdbfe 20%, #fff 100%, transparent 100%)",
      }}
    >
      <div className="max-w-6xl mx-auto inset-0 h-full w-full">
        <div className="absolute inset-y-0 left-0 h-full w-px bg-gradient-to-b from-neutral-300/50 via-neutral-200 to-transparent"/>
 <div className="absolute inset-y-0 left-0 h-full w-px bg-gradient-to-b from-neutral-300/50 via-neutral-200 to-transparent"/>
        
      </div>
      <Container>
      <Navbar />
      <Hero/>
      </Container>
    </div>
  );
}
