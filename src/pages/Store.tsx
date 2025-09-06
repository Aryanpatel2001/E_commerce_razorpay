import { MapPin, Clock, Phone, Mail } from "lucide-react";
import Header from "@/components/Layout/Header";
import Footer from "@/components/Layout/Footer";

const Store = () => {
  const storeFeatures = [
    {
      icon: "🌱",
      title: "Sustainable Materials",
      description: "Touch and feel our organic cotton, bamboo, and recycled materials"
    },
    {
      icon: "👗",
      title: "Try Before You Buy",
      description: "Experience the perfect fit with our complete size range"
    },
    {
      icon: "♻️",
      title: "Recycling Program",
      description: "Bring old clothes and get discounts on new sustainable pieces"
    },
    {
      icon: "🎨",
      title: "Style Consultation",
      description: "Get personalized styling advice from our sustainable fashion experts"
    }
  ];

  return (
    <div className="min-h-screen">
      <Header />
      
      {/* Hero Section */}
      <section className="relative h-96 bg-gradient-to-r from-primary/20 to-accent/20 flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-5xl font-bold text-foreground mb-4 fade-in">Our Physical Store</h1>
          <p className="text-xl text-muted-foreground fade-in">
            Experience sustainable fashion in person
          </p>
        </div>
      </section>

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-16">
        {/* Store Information */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-16">
          {/* Store Details */}
          <div className="space-y-8">
            <div>
              <h2 className="text-3xl font-bold text-foreground mb-6">Visit EcoStyle</h2>
              <p className="text-lg text-muted-foreground leading-relaxed">
                Step into our sustainable fashion haven where every piece tells a story of ethical 
                production and environmental consciousness. Our flagship store offers an immersive 
                experience with our complete collection of eco-friendly clothing.
              </p>
            </div>

            <div className="space-y-6">
              <div className="flex items-start space-x-4">
                <div className="w-12 h-12 bg-primary rounded-lg flex items-center justify-center flex-shrink-0">
                  <MapPin className="h-6 w-6 text-primary-foreground" />
                </div>
                <div>
                  <h3 className="font-semibold text-foreground mb-1">Address</h3>
                  <p className="text-muted-foreground">
                    123 Sustainable Street<br />
                    Green District, Eco City 12345<br />
                    United States
                  </p>
                </div>
              </div>

              <div className="flex items-start space-x-4">
                <div className="w-12 h-12 bg-primary rounded-lg flex items-center justify-center flex-shrink-0">
                  <Clock className="h-6 w-6 text-primary-foreground" />
                </div>
                <div>
                  <h3 className="font-semibold text-foreground mb-1">Store Hours</h3>
                  <div className="text-muted-foreground space-y-1">
                    <p>Monday - Friday: 10:00 AM - 8:00 PM</p>
                    <p>Saturday: 10:00 AM - 9:00 PM</p>
                    <p>Sunday: 11:00 AM - 6:00 PM</p>
                  </div>
                </div>
              </div>

              <div className="flex items-start space-x-4">
                <div className="w-12 h-12 bg-primary rounded-lg flex items-center justify-center flex-shrink-0">
                  <Phone className="h-6 w-6 text-primary-foreground" />
                </div>
                <div>
                  <h3 className="font-semibold text-foreground mb-1">Contact</h3>
                  <p className="text-muted-foreground">
                    Phone: (555) 123-4567<br />
                    Email: store@ecostyle.com
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Map Placeholder */}
          <div className="bg-muted rounded-xl h-96 flex items-center justify-center">
            <div className="text-center">
              <MapPin className="h-16 w-16 text-primary mx-auto mb-4" />
              <h3 className="text-xl font-semibold text-foreground mb-2">Interactive Map</h3>
              <p className="text-muted-foreground">
                Find us at the heart of the sustainable fashion district
              </p>
            </div>
          </div>
        </div>

        {/* Store Features */}
        <div className="mb-16">
          <h2 className="text-3xl font-bold text-foreground text-center mb-12">
            What Makes Our Store Special
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {storeFeatures.map((feature, index) => (
              <div 
                key={index}
                className="text-center space-y-4 fade-in"
                style={{ animationDelay: `${index * 0.2}s` }}
              >
                <div className="text-4xl mb-4">{feature.icon}</div>
                <h3 className="text-xl font-semibold text-foreground">{feature.title}</h3>
                <p className="text-muted-foreground">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Services */}
        <div className="bg-card rounded-xl p-8">
          <h2 className="text-3xl font-bold text-foreground text-center mb-8">
            Store Services
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="w-16 h-16 bg-accent rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl">✂️</span>
              </div>
              <h3 className="text-lg font-semibold text-foreground mb-2">Alterations</h3>
              <p className="text-muted-foreground">
                Perfect fit guaranteed with our in-store tailoring service
              </p>
            </div>
            
            <div className="text-center">
              <div className="w-16 h-16 bg-accent rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl">🎁</span>
              </div>
              <h3 className="text-lg font-semibold text-foreground mb-2">Gift Wrapping</h3>
              <p className="text-muted-foreground">
                Beautiful eco-friendly gift wrapping for special occasions
              </p>
            </div>
            
            <div className="text-center">
              <div className="w-16 h-16 bg-accent rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl">🚛</span>
              </div>
              <h3 className="text-lg font-semibold text-foreground mb-2">Local Delivery</h3>
              <p className="text-muted-foreground">
                Same-day delivery within 10 miles using electric vehicles
              </p>
            </div>
          </div>
        </div>

        {/* Contact CTA */}
        <div className="mt-16 text-center bg-primary text-primary-foreground rounded-xl p-8">
          <h2 className="text-3xl font-bold mb-4">Plan Your Visit</h2>
          <p className="text-xl mb-6 opacity-90">
            Questions about our store or want to schedule a personal styling session?
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button className="btn-secondary">
              <Phone className="h-5 w-5 mr-2" />
              Call Us
            </button>
            <button className="btn-secondary">
              <Mail className="h-5 w-5 mr-2" />
              Email Us
            </button>
          </div>
        </div>
      </div>

      <Footer />
    </div>
  );
};

export default Store;