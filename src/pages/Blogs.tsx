import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const blogs = [
  {
    title: "10 SEO Strategies to Boost Your Traffic in 2026",
    category: "SEO",
    date: "May 1, 2026",
    image: "https://images.unsplash.com/photo-1432821596592-e2c18b78144f?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
    excerpt: "Discover the latest search engine optimization techniques that are driving results for top companies..."
  },
  {
    title: "Why Mobile App Development is Crucial for E-commerce",
    category: "App Development",
    date: "April 28, 2026",
    image: "https://images.unsplash.com/photo-1512428559087-560fa5ceab42?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
    excerpt: "With over 70% of online shopping happening on mobile devices, having a dedicated app is no longer optional..."
  },
  {
    title: "The Future of UI/UX: Design Trends to Watch",
    category: "Design",
    date: "April 20, 2026",
    image: "https://images.unsplash.com/photo-1561070791-2526d30994b5?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
    excerpt: "From neumorphism to glassmorphism and beyond, explore the visual styles that will define the next decade of web design..."
  }
];

const Blogs = () => {
  return (
    <div className="min-h-screen bg-background flex flex-col">
      <Navbar />
      <main className="flex-grow pt-32 pb-24">
        <div className="container mx-auto px-6">
          <div className="max-w-2xl mx-auto text-center mb-16">
            <h1 className="text-4xl md:text-5xl font-bold mb-6 text-foreground font-heading">Latest Blogs</h1>
            <p className="text-lg text-muted-foreground">
              Insights, news, and expert tips from the team at D Tech Solutions.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {blogs.map((blog, idx) => (
              <div key={idx} className="group rounded-2xl bg-secondary border border-border overflow-hidden transition-all hover:-translate-y-1 hover:border-primary/50">
                <div className="aspect-video overflow-hidden">
                  <img src={blog.image} alt={blog.title} className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105" />
                </div>
                <div className="p-6">
                  <div className="flex items-center justify-between mb-4">
                    <span className="text-xs font-semibold text-primary uppercase tracking-wider">{blog.category}</span>
                    <span className="text-xs text-muted-foreground">{blog.date}</span>
                  </div>
                  <h3 className="text-xl font-bold text-foreground mb-3 leading-snug group-hover:text-primary transition-colors">
                    <a href="#">{blog.title}</a>
                  </h3>
                  <p className="text-sm text-muted-foreground line-clamp-3 mb-4">{blog.excerpt}</p>
                  <a href="#" className="text-sm font-medium text-foreground hover:text-primary transition-colors">Read More &rarr;</a>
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

export default Blogs;
