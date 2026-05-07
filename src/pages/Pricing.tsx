import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { CheckCircle2 } from "lucide-react";

const pricingPlans = [
  {
    name: "Regular",
    price: "$499",
    billing: "USD Billed Yearly",
    description: "Basic plan for small businesses that includes one year.",
    features: [
      "5 to 6 Page Website",
      "Hosting for 1 year",
      "Maintenance for 1 year",
      "100% Custom Design",
      "SSL for 1 year",
      "Basic SEO Optimization",
      "Responsive Design",
      "Social Media Integration"
    ]
  },
  {
    name: "Professional",
    price: "$999",
    billing: "USD Billed Yearly",
    description: "Core plan for small businesses that includes one year.",
    features: [
      "10 Page Website",
      "Custom Design",
      "CMS / Admin Panel Support",
      "Hosting and SSL for 1 year",
      "Payment Module Integration",
      "Advanced SEO Optimization",
      "Analytics Integration",
      "Mobile-First Design",
      "Custom Graphics and Animations"
    ],
    popular: true
  },
  {
    name: "E-Commerce",
    price: "$1499",
    billing: "USD Billed Yearly",
    description: "Pro plan for big businesses that includes one year.",
    features: [
      "Conceptual and Dynamic Website",
      "Content Management System (CMS)",
      "Easy Product Search",
      "Full Shopping Cart Integration",
      "Payment Module Integration",
      "Product Gallery and Sliders",
      "Customer Account Management",
      "Live Chat Support Integration",
      "Advanced Analytics and Reporting",
      "Enhanced Security Features"
    ]
  }
];

const Pricing = () => {
  return (
    <div className="min-h-screen bg-background flex flex-col">
      <Navbar />
      <main className="flex-grow pt-32 pb-24 bg-background">
        <div className="container mx-auto px-6">
          <div className="max-w-2xl mx-auto text-center mb-10">
            <span className="text-primary text-sm font-semibold tracking-widest uppercase mb-2 block">Pricing</span>
            <h1 className="text-4xl md:text-5xl font-bold text-foreground font-heading mb-8">Choose Pricing Plans</h1>
            <div className="flex flex-wrap justify-center gap-2">
              <button className="px-5 py-2 bg-white text-black text-sm font-bold rounded shadow">Website Packages</button>
              <button className="px-5 py-2 bg-white text-black text-sm font-bold rounded shadow">SEO Packages</button>
              <button className="px-5 py-2 bg-white text-black text-sm font-bold rounded shadow">PPC Packages</button>
              <button className="px-5 py-2 bg-white text-black text-sm font-bold rounded shadow">SMO Packages</button>
            </div>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-6xl mx-auto mt-12">
            {pricingPlans.map((plan, idx) => (
              <div 
                key={idx} 
                className={`relative flex flex-col p-8 rounded border-none bg-card shadow-lg transition-transform hover:-translate-y-1`}
              >
                <div className="mb-6">
                  <h3 className="text-xl font-bold text-primary mb-2">{plan.name}</h3>
                  <div className="flex items-baseline gap-1 mb-1">
                    <span className="text-5xl font-bold text-primary">{plan.price}</span>
                  </div>
                  <p className="text-xs text-primary mb-6">{plan.billing}</p>
                  <p className="text-sm text-muted-foreground mb-6">{plan.description}</p>
                  
                  <a 
                    href="/contact" 
                    className="inline-flex items-center justify-center gap-2 w-max px-6 py-2.5 rounded bg-primary text-primary-foreground font-bold text-sm tracking-wide transition-colors hover:bg-primary/90"
                  >
                    Purchase Now
                    <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M5 12h14M12 5l7 7-7 7" strokeLinecap="round" strokeLinejoin="round" /></svg>
                  </a>
                </div>
                
                <div className="flex-grow pt-4">
                  <ul className="space-y-4">
                    {plan.features.map((feature, fIdx) => (
                      <li key={fIdx} className="flex items-start justify-between gap-3 border-b border-border/50 pb-3">
                        <span className="text-muted-foreground text-sm">{feature}</span>
                        <svg className="w-4 h-4 text-muted-foreground shrink-0 mt-0.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M20 6L9 17l-5-5" strokeLinecap="round" strokeLinejoin="round"/></svg>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default Pricing;
