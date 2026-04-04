import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";

const HeroSection = () => {
  return (
    <section className="relative overflow-hidden py-24 md:py-32" style={{ background: "var(--hero-gradient)" }}>
      <div className="container mx-auto px-6 text-center">
        <h1 className="animate-fade-in-up text-4xl font-bold tracking-tight text-primary-foreground md:text-6xl lg:text-7xl">
          Build Something
          <span className="block text-accent">Amazing Today</span>
        </h1>
        <p className="mx-auto mt-6 max-w-2xl text-lg text-primary-foreground/80 md:text-xl" style={{ animationDelay: "0.15s", opacity: 0, animation: "fade-in-up 0.6s ease-out 0.15s forwards" }}>
          A modern platform to help you create, launch, and grow your next big idea with confidence and speed.
        </p>
        <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row" style={{ animationDelay: "0.3s", opacity: 0, animation: "fade-in-up 0.6s ease-out 0.3s forwards" }}>
          <Button size="lg" variant="secondary" className="text-base font-semibold px-8">
            Get Started <ArrowRight className="ml-2 h-4 w-4" />
          </Button>
          <Button size="lg" variant="outline" className="border-primary-foreground/30 text-primary-foreground hover:bg-primary-foreground/10 text-base px-8">
            Learn More
          </Button>
        </div>
      </div>
      <div className="absolute -bottom-1 left-0 right-0 h-16 bg-background" style={{ borderRadius: "100% 100% 0 0" }} />
    </section>
  );
};

export default HeroSection;
