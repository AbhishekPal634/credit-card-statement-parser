import { CreditCard } from "lucide-react";

const Navbar = () => {
  return (
    <nav className="fixed top-0 left-0 right-0 z-50 glass-card">
      <div className="container mx-auto px-6 py-4">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-primary rounded-xl flex items-center justify-center">
            <CreditCard className="w-6 h-6 text-white" />
          </div>
          <div>
            <h1 className="text-xl font-bold tracking-tight">
              Statement Parser
            </h1>
            <p className="text-xs text-base-content/60">
              Extract • Analyze • Organize
            </p>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
