import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

const faqs = [
  {
    question: "What digital services do you provide?",
    answer: "We offer a comprehensive range of digital services including Website Development, Mobile App Development, UI/UX Design, SEO Services, Social Media Marketing, and Pay Per Click Services."
  },
  {
    question: "How long does it take to build a website?",
    answer: "The timeline depends on the complexity of the project. A basic website might take 2-4 weeks, while a complex enterprise web application could take several months. We'll provide a detailed timeline during our initial consultation."
  },
  {
    question: "Do you offer ongoing support after launch?",
    answer: "Yes! We believe in building long-term relationships. We offer various maintenance and support packages to ensure your digital products remain secure, up-to-date, and perform optimally."
  },
  {
    question: "Can you help improve my current website's SEO?",
    answer: "Absolutely. Our SEO experts can audit your existing website, identify areas for improvement, and implement strategies to boost your search engine rankings and drive organic traffic."
  },
  {
    question: "What is your pricing structure?",
    answer: "We offer transparent, tier-based pricing for standard services, and custom quotes for enterprise or complex projects. You can check our Pricing page for more details or contact us for a custom quote."
  }
];

const Faq = () => {
  return (
    <div className="min-h-screen bg-background flex flex-col">
      <Navbar />
      <main className="flex-grow pt-32 pb-24">
        <div className="container mx-auto px-6 max-w-3xl">
          <div className="text-center mb-16">
            <h1 className="text-4xl md:text-5xl font-bold mb-6 text-foreground font-heading">Frequently Asked Questions</h1>
            <p className="text-lg text-muted-foreground">
              Find answers to common questions about our services and processes.
            </p>
          </div>
          
          <div className="bg-secondary/50 rounded-2xl p-8 border border-border">
            <Accordion type="single" collapsible className="w-full">
              {faqs.map((faq, index) => (
                <AccordionItem key={index} value={`item-${index}`}>
                  <AccordionTrigger className="text-left text-lg font-medium">
                    {faq.question}
                  </AccordionTrigger>
                  <AccordionContent className="text-muted-foreground leading-relaxed text-base">
                    {faq.answer}
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default Faq;
