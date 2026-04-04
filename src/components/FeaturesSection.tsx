import { Zap, Shield, BarChart3 } from "lucide-react";
import { Card, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";

const features = [
  { icon: Zap, title: "Lightning Fast", description: "Optimized for speed so you can focus on what matters most." },
  { icon: Shield, title: "Secure by Default", description: "Enterprise-grade security built into every layer of the platform." },
  { icon: BarChart3, title: "Powerful Analytics", description: "Gain insights with real-time data and beautiful dashboards." },
];

const FeaturesSection = () => {
  return (
    <section className="py-20 md:py-28" style={{ background: "var(--section-gradient)" }}>
      <div className="container mx-auto px-6">
        <div className="text-center">
          <h2 className="text-3xl font-bold text-foreground md:text-4xl">Why Choose Us</h2>
          <p className="mx-auto mt-4 max-w-xl text-muted-foreground">Everything you need to build and scale your project.</p>
        </div>
        <div className="mt-14 grid gap-8 md:grid-cols-3">
          {features.map((f) => (
            <Card key={f.title} className="border-border/60 bg-card shadow-sm transition-shadow hover:shadow-md">
              <CardHeader>
                <div className="mb-3 flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10">
                  <f.icon className="h-6 w-6 text-primary" />
                </div>
                <CardTitle className="text-foreground">{f.title}</CardTitle>
                <CardDescription className="text-muted-foreground">{f.description}</CardDescription>
              </CardHeader>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FeaturesSection;
