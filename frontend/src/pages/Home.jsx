import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Award, GraduationCap, TrendingUp, Users } from "lucide-react";
import { Link } from "react-router-dom";

const Home = () => {
  const features = [
    { icon: GraduationCap, title: "Top Universities", description: "Access to India's premier institutions" },
    { icon: TrendingUp, title: "Career Growth", description: "Programs designed for industry success" },
    { icon: Users, title: "Expert Guidance", description: "Personalized admission counseling" },
    { icon: Award, title: "Scholarship Support", description: "Financial aid and scholarship assistance" }
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-blue-500 to-black text-white py-20 md:py-32">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto text-center">
            <h1 className="text-5xl md:text-6xl font-bold mb-6">
              Your Gateway to Premier Engineering Education
            </h1>
            <p className="text-lg md:text-2xl mb-8 text-blue-100">
              Find your perfect university match. We help you navigate admissions to VIT, Thapar, and other top institutions.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button size="lg" variant="outline" className="bg-white/10 border-white text-white hover:bg-white hover:text-primary">
                <Link to="/contact">Start Your Journey</Link>
              </Button>
              <Button size="lg" variant="outline" className="bg-white/10 border-white text-white hover:bg-white hover:text-primary" asChild>
                <Link to="/vit">Explore Universities</Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="py-16 md:py-24 bg-background">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Why Choose Us</h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              We simplify the college admission process and help you make informed decisions
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {features.map((feature, i) => (
              <Card key={i} className="p-6 text-center hover:shadow-lg transition-shadow">
                <div className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-primary/10 mb-4">
                  <feature.icon className="w-6 h-6 text-primary" />
                </div>
                <h3 className="font-semibold mb-2">{feature.title}</h3>
                <p className="text-sm text-muted-foreground">{feature.description}</p>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Universities */}
      <section className="py-16 md:py-24 bg-muted">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Featured Universities</h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Explore detailed information about top engineering colleges in India
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            <Card className="overflow-hidden hover:shadow-xl transition-shadow">
              <div className="h-48 bg-gradient-to-br from-blue-600 to-blue-800" />
              <div className="p-6">
                <h3 className="text-2xl font-bold mb-2">VIT University</h3>
                <p className="text-muted-foreground mb-4">Vellore, Tamil Nadu</p>
                <p className="text-sm mb-4">Ranked among top 15 engineering colleges with excellent infrastructure and placements.</p>
                <div className="flex gap-2">
                  <Button asChild className="flex-1"><Link to="/vit">Learn More</Link></Button>
                  <Button variant="outline" asChild className="flex-1"><Link to="/contact">Apply Now</Link></Button>
                </div>
              </div>
            </Card>

            <Card className="overflow-hidden hover:shadow-xl transition-shadow">
              <div className="h-48 bg-gradient-to-br from-orange-600 to-red-700" />
              <div className="p-6">
                <h3 className="text-2xl font-bold mb-2">Thapar University</h3>
                <p className="text-muted-foreground mb-4">Patiala, Punjab</p>
                <p className="text-sm mb-4">65+ years of excellence in engineering education with strong industry connections.</p>
                <div className="flex gap-2">
                  <Button asChild className="flex-1"><Link to="/thapar">Learn More</Link></Button>
                  <Button variant="outline" asChild className="flex-1"><Link to="/contact">Apply Now</Link></Button>
                </div>
              </div>
            </Card>
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="bg-gradient-to-br from-blue-500 to-black py-16 md:py-24  text-primary-foreground">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Ready to Start Your Journey?</h2>
          <p className="text-lg mb-8 max-w-2xl mx-auto opacity-90">
            Get personalized guidance and support throughout your admission process
          </p>
          <Button size="lg" variant="secondary" asChild className="border border-black">
            <Link to="/contact">Contact Our Experts</Link>
          </Button>
        </div>
      </section>
    </div>
  );
};

export default Home;