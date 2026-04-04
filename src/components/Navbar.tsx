import { Button } from "@/components/ui/button";

const Navbar = () => (
  <nav className="sticky top-0 z-50 border-b border-border/50 bg-background/80 backdrop-blur-md">
    <div className="container mx-auto flex h-16 items-center justify-between px-6">
      <span className="text-xl font-bold text-foreground">YourBrand</span>
      <div className="hidden gap-6 md:flex">
        <a href="#" className="text-sm text-muted-foreground transition-colors hover:text-foreground">Features</a>
        <a href="#" className="text-sm text-muted-foreground transition-colors hover:text-foreground">Pricing</a>
        <a href="#" className="text-sm text-muted-foreground transition-colors hover:text-foreground">About</a>
      </div>
      <Button size="sm">Get Started</Button>
    </div>
  </nav>
);

export default Navbar;
