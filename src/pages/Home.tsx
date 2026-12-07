import { IMAGE_BASE, PROD_IMAGE_BASE, imgUrl } from "@/api";
import { ClientData, CompanyData, GalleryData, getClients, getCompanies, getGalleries, getProducts, getReviews, getServices, getSliders, ProductData, ReviewData, ServiceData, SliderData } from "@/api";
import Footer from "@/components/Footer";
import Navigation from "@/components/Navigation";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Carousel, CarouselContent, CarouselItem } from "@/components/ui/carousel";
import { Dialog, DialogContent, DialogTrigger } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { useToast } from "@/hooks/use-toast";
import { useFetch } from "@/hooks/useFetch";
import axios from "axios";
import Autoplay from "embla-carousel-autoplay";
import { ArrowRight, ChevronRight, Clock, Code, Cpu, Mail, MapPin, Package, Phone, Send, Shield, ShoppingCart, Star, Users, Zap } from "lucide-react";
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

const Home = () => {
  const { toast } = useToast();
  const [loading, setLoading] = useState(false);

  const { data: services, loading: servicesLoading, error: servicesError } =
    useFetch<ServiceData>(getServices);

  const { data: products, loading: productsLoading, error: productsError } =
    useFetch<ProductData>(getProducts);

  const { data: reviews, loading: reviewsLoading, error: reviewsError } =
    useFetch<ReviewData>(getReviews);

  const { data: companies, loading: companiesLoading, error: companiesError } =
    useFetch<CompanyData>(getCompanies);

  const { data: clients, loading: clientsLoading, error: clientsError } =
    useFetch<ClientData>(getClients);

  const [selectedImage, setSelectedImage] = useState<string | null>(null);

  const { data: galleries, loading: galleriesLoading, error: galleriesError } =
    useFetch<GalleryData>(getGalleries);

  const { data: sliders } = useFetch<SliderData>(getSliders);

  const [bgUrl, setBgUrl] = useState("/placeholder-bg.webp");
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    if (sliders?.length > 0 && sliders[0]?.slider_image) {
      const imageUrl = imgUrl(sliders[0].slider_image);

      const img = new Image();
      img.src = imageUrl;

      img.onload = () => {
        setBgUrl(imageUrl);
        setIsLoaded(true);
      };
      img.onerror = () => {
        // missing on local backend -> try production storage
        const fallback = imageUrl.replace(IMAGE_BASE, location.protocol + PROD_IMAGE_BASE);
        if (fallback === imageUrl) return;
        const img2 = new Image();
        img2.src = fallback;
        img2.onload = () => {
          setBgUrl(fallback);
          setIsLoaded(true);
        };
      };
    }
  }, [sliders]);

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    company: "",
    service: "",
    budget: "",
    message: "",
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    try {
      const API_BASE = import.meta.env.VITE_API_BASE;

      await axios.post(`${API_BASE}/contact`, formData);

      toast({
        title: "Message Sent!",
        description: "Thank you for contacting us. We'll get back to you within 24 hours.",
        variant: "default",
      });

      setFormData({
        name: "",
        email: "",
        company: "",
        service: "",
        budget: "",
        message: "",
      });
    } catch (error) {
      console.error("Error submitting contact form:", error);
      toast({
        title: "Submission Failed",
        description: "Something went wrong. Please try again later.",
        variant: "destructive",
      });
    } finally {
      setLoading(false);
    }
  };

  const handleInputChange = (field: string, value: string) => {
    setFormData((prev) => ({
      ...prev,
      [field]: value,
    }));
  };

  const contactInfo = [
    {
      icon: Mail,
      title: "Email Us",
      details: "nrbsoftwareit@gmail.com",
      description: "Send us an email anytime",
    },
    {
      icon: Phone,
      title: "Call Us",
      details: "+880 1511500080",
      description: "Sun - Thu from 10am to 6pm",
    },
    {
      icon: MapPin,
      title: "Visit Us",
      details: "House #43/A (3rd floor), Road #24, Gulshan-1, Dhaka-1212",
      description: "Our headquarters",
    },
    {
      icon: Clock,
      title: "Business Hours",
      details: "Sun - Thu: 10AM - 6PM",
      description: "Weekend support available",
    },
  ];

  const budgetRanges = [
    "Under 50,000",
    "$1,000 - $5,000",
    "$15,000 - $50,000",
    "$50,000 - $100,000",
    "Over $100,000",
  ];

  const features = [
    {
      icon: Code,
      title: "Custom Development",
      description:
        "Tailored software solutions built to meet your specific business requirements.",
      features: ["React & Vue.js", "Cloud Integration", "API Development"],
    },
    {
      icon: Zap,
      title: "Fast Performance",
      description:
        "Optimized applications that deliver exceptional speed and user experience.",
    },
    {
      icon: Shield,
      title: "Secure & Reliable",
      description:
        "Enterprise-grade security with 99.9% uptime guarantee for your peace of mind.",
    },
    {
      icon: Users,
      title: "Expert Team",
      description:
        "Experienced developers and designers dedicated to your project's success.",
    },
  ];

  return (
    <div className="min-h-screen">
      <Navigation />

      {/* Hero Section */}
      <section
        className={`
    text-primary-foreground 
    min-h-[70vh] md:min-h-screen 
    flex items-center justify-center 
    bg-cover bg-center bg-no-repeat 
    transition-opacity duration-700 
    ${isLoaded ? "opacity-100" : "opacity-70"}
  `}
        style={{ backgroundImage: `url(${bgUrl})` }}
      >
        <div className="container mx-auto px-4 text-center relative">

          {/* 🔵 Responsive Floating Blobs */}
          <div className="hidden md:block absolute top-20 left-10 w-20 h-20 rounded-full bg-brand-red/20 animate-pulse" />
          <div className="hidden md:block absolute top-40 right-20 w-16 h-16 rounded-full bg-brand-black/20 animate-pulse" style={{ animationDelay: "2s" }} />
          <div className="hidden md:block absolute bottom-20 left-1/4 w-12 h-12 rounded-full bg-brand-red/30 animate-pulse" style={{ animationDelay: "4s" }} />

          <div className="max-w-4xl mx-auto pt-20 pb-10 md:pt-0">

            {/* Heading */}
            <h1 className="text-3xl sm:text-4xl md:text-6xl font-bold leading-snug mb-4 md:mb-6">
              {sliders?.length > 0 ? sliders[0].title : "Loading..."}
            </h1>

            {/* Subtitle */}
            <p className="text-base sm:text-lg md:text-2xl mb-6 md:mb-8 text-primary-foreground/90 px-2">
              {sliders?.length > 0 ? sliders[0].description : "Loading..."}
            </p>

            {/* Feature Highlights */}
            <div className="flex flex-wrap justify-center gap-3 md:gap-6 mb-8 md:mb-12">

              <div className="flex items-center gap-2 bg-white px-3 py-1.5 md:px-4 md:py-2 rounded-full shadow-soft text-xs md:text-sm">
                <Code className="w-4 h-4 md:w-5 md:h-5 text-brand-red" />
                <span className="font-medium text-foreground">Custom Development</span>
              </div>

              <div className="flex items-center gap-2 bg-white px-3 py-1.5 md:px-4 md:py-2 rounded-full shadow-soft text-xs md:text-sm">
                <Cpu className="w-4 h-4 md:w-5 md:h-5 text-brand-red" />
                <span className="font-medium text-foreground">Software Products</span>
              </div>

              <div className="flex items-center gap-2 bg-white px-3 py-1.5 md:px-4 md:py-2 rounded-full shadow-soft text-xs md:text-sm">
                <Users className="w-4 h-4 md:w-5 md:h-5 text-brand-red" />
                <span className="font-medium text-foreground">Multi-Industry</span>
              </div>

            </div>

            {/* Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 justify-center">

              <Button size="lg" variant="secondary" asChild className="w-full sm:w-auto">
                <Link to="/contact">
                  Get Started Today <ArrowRight className="ml-2 h-5 w-5" />
                </Link>
              </Button>

              <Link to="/portfolio" className="w-full sm:w-auto">
                <Button size="lg" variant="secondary" className="bg-primary w-full">
                  View Our Work
                </Button>
              </Link>

            </div>

          </div>
        </div>
      </section>


      {/* Features Section */}
      <section className="py-20 bg-background">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-6">
              Why Choose NRB Software?
            </h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              We combine cutting-edge technology with proven methodologies to deliver exceptional results
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {features.map((feature, index) => (
              <Card key={index} className="text-center transition-shadow shadow-soft">
                <CardHeader>
                  <div
                    className="w-12 h-12 bg-primary rounded-lg flex items-center justify-center mx-auto mb-4"
                    style={{ backgroundColor: "#DCEDF3" }}
                  >
                    <feature.icon className="h-6 w-6 text-primary" />
                  </div>
                  <CardTitle className="text-xl">{feature.title}</CardTitle>
                </CardHeader>

                <CardContent>
                  <CardDescription className="text-base">
                    {feature.description}
                  </CardDescription>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Products Section */}
      <section className="py-20 bg-brand-light/30">
        <div className="container mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-6 text-foreground">
              Our Software Products
            </h2>
            <p className="text-xl text-brand-gray max-w-3xl mx-auto">
              Ready-to-deploy software solutions designed to accelerate your business growth.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8 mb-12">
            {products
              .filter((product) => product.status == 1)
              .map((product) => {
                const imageArray = product.images ? product.images.split(",") : [];
                const firstImage = imageArray.length > 0 ? imageArray[0] : null;

                const featureLimit = 5;
                const hasMoreFeatures = product.features.length > featureLimit;

                return (
                  <Card
                    key={product.id}
                    className="group bg-background border border-gray-100 transition-all duration-300 overflow-hidden h-full flex flex-col relative shadow-soft rounded-lg"
                  >
                    {/* Header */}
                    <CardHeader className="text-center px-6 pt-8 pb-4">
                      <div className="w-28 h-28 mx-auto mb-5 flex items-center justify-center overflow-hidden">
                        <div
                          className="w-16 h-16 rounded-lg flex items-center justify-center mb-4 group-hover:scale-110 transition-transform"
                          style={{ backgroundColor: "#DCEDF3" }}
                        >
                          <ShoppingCart className="h-8 w-8 text-primary" />
                        </div>
                      </div>

                      <CardTitle className="text-lg font-semibold group-hover:text-primary transition-colors mb-2">
                        {product.name}
                      </CardTitle>

                      <CardDescription className="text-sm text-gray-600 leading-relaxed">
                        {product.description}
                      </CardDescription>
                    </CardHeader>

                    {/* Content */}
                    <CardContent className="flex-grow flex flex-col justify-between px-6 pb-6">
                      <div>
                        <h4 className="font-semibold text-sm uppercase mb-3">
                          Key Features
                        </h4>

                        <ul className="space-y-2 mb-4 text-left">
                          {product.features.slice(0, featureLimit).map((feature, i) => {
                            const words = feature.feature.split(" ");
                            const shortText = words.slice(0, 8).join(" ");
                            const hasMore = words.length > 8;

                            return (
                              <li key={i} className="flex items-start gap-2 text-sm text-gray-700">
                                <Package className="h-4 w-4 text-primary flex-shrink-0 mt-[2px]" />
                                {shortText}
                                {hasMore && "..."}
                              </li>
                            );
                          })}
                        </ul>

                        {hasMoreFeatures && (
                          <Dialog>
                            <DialogTrigger asChild>
                              <button className="text-primary text-sm mt-2 hover:underline">
                                + View all features
                              </button>
                            </DialogTrigger>

                            <DialogContent className="max-w-lg">
                              <h3 className="text-lg font-semibold mb-4 text-left">
                                All Features of {product.name}
                              </h3>

                              <ul className="space-y-2 max-h-[300px] overflow-y-auto text-left">
                                {product.features.map((feature, i) => (
                                  <li
                                    key={i}
                                    className="flex items-start text-muted-foreground text-sm"
                                  >
                                    <Package className="w-4 h-4 text-brand-black mr-2 mt-1 flex-shrink-0" />
                                    {feature.feature}
                                  </li>
                                ))}
                              </ul>
                            </DialogContent>
                          </Dialog>
                        )}
                      </div>

                      <Button
                       
                        className="bg-primary w-full text-white mt-4 py-2 rounded-md shadow-sm hover:shadow-md transition-all"
                      >
                        <Link to="/contact" className="block w-full text-center">
                          Get Started
                        </Link>
                      </Button>
                    </CardContent>
                  </Card>
                );
              })}
          </div>

          <div className="text-center">
            <Button className="text-white bg-primary" size="lg" asChild>
              <Link to="/products">
                Explore All Solutions <ArrowRight className="ml-2 h-5 w-5" />
              </Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Clients Section */}
      <section className="py-16 bg-background">
        <div className="container mx-auto px-6">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
              Trusted by Industry Leaders
            </h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              We're proud to work with innovative companies across various industries
            </p>
          </div>

          <Carousel
            opts={{ align: "start", loop: true }}
            plugins={[Autoplay({ delay: 2000 })]}
            className="w-full max-w-6xl mx-auto shadow-soft"
          >
            <CarouselContent className="-ml-2 md:-ml-4">
              {clients.map((client, index) => (
                <CarouselItem
                  key={index}
                  className="pl-2 md:pl-4 basis-1/2 md:basis-1/3 lg:basis-1/4 xl:basis-1/5"
                >
                  <Card className="flex flex-col items-center justify-between p-4 hover:shadow-medium transition-all duration-300 bg-card border-border group">
                    <div className="flex items-center justify-center h-20 w-full">
                      <img
                        src={imgUrl(client.image)}
                        alt={client.company_name}
                        className="max-h-20 max-w-[80%] object-contain"
                        loading="lazy"
                      />
                    </div>
                  </Card>
                </CarouselItem>
              ))}
            </CarouselContent>
          </Carousel>
        </div>
      </section>

      {/* Gallery Section */}
      <section className="py-20 bg-brand-light">
        <div className="container mx-auto px-6">
          <div className="max-w-6xl mx-auto">

            {/* Header */}
            <div className="text-center mb-16">
              <h2 className="text-4xl md:text-5xl font-bold mb-6 text-foreground">
                Our Gallery
              </h2>
              <p className="text-xl text-brand-gray max-w-3xl mx-auto leading-relaxed">
                Take a glimpse into our world - from our modern workspace to team
                collaboration and the innovative projects we're passionate about.
              </p>
            </div>

            {/* Gallery Grid */}
            {galleriesLoading && <p className="text-center">Loading gallery...</p>}
            {galleriesError && (
              <p className="text-center text-red-500">Failed to load gallery</p>
            )}

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {galleries?.map((image) => (
                <Dialog key={image.id}>
                  <DialogTrigger asChild>
                    <Card className="group cursor-pointer overflow-hidden border-0 shadow-soft bg-background">
                      <div className="relative overflow-hidden">
                        <img
                          src={imgUrl(image.image)}
                          alt={image.title}
                          loading="lazy"
                          className="w-full h-64 object-cover transition-transform duration-500 group-hover:scale-110"
                        />

                        <div className="absolute inset-0 bg-gradient-to-t from-brand-black/70 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                          <div className="absolute bottom-4 left-4 right-4"></div>
                        </div>
                      </div>

                      <CardContent className="p-6">
                        <h3 className="text-xl font-semibold mb-2 text-foreground group-hover:text-brand-red transition-colors">
                          {image.title}
                        </h3>
                        <p className="text-brand-gray leading-relaxed">
                          {image.description}
                        </p>
                      </CardContent>
                    </Card>
                  </DialogTrigger>

                  <DialogContent className="max-w-4xl p-0 border-0">
                    <div className="relative">
                      <img
                        src={imgUrl(image.image)}
                        alt={image.title}
                        loading="lazy"
                        className="w-full h-auto rounded-lg"
                      />

                      <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-brand-black/90 to-transparent p-8 rounded-b-lg">
                        <h3 className="text-2xl font-bold text-primary-foreground mb-2">
                          {image.title}
                        </h3>
                        <p className="text-primary-foreground/90 text-lg">
                          {image.description}
                        </p>
                      </div>
                    </div>
                  </DialogContent>
                </Dialog>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-20 bg-background">
        <div className="container mx-auto px-4">

          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-6">
              What Our Clients Say
            </h2>
            <p className="text-xl text-muted-foreground">
              Don't just take our word for it - hear from our satisfied clients
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {reviews.map((review, index) => (
              <Card key={index} className="shadow-soft">
                <CardContent className="pt-6">
                  <div className="flex mb-4">
                    {[...Array(Number(review.rating))].map((_, i) => (
                      <Star key={i} className="h-5 w-5 text-primary fill-current" />
                    ))}
                  </div>

                  <p className="text-muted-foreground mb-4">
                    "{review.description}"
                  </p>

                  <div>
                    <p className="font-semibold">{review.client_name}</p>
                    <p className="text-sm text-muted-foreground">
                      {review.company_name}
                    </p>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

        </div>
      </section>

      {/* Contact Section */}
      <section className="py-20 bg-brand-light/30">
        <div className="container mx-auto px-6">
          <div className="max-w-6xl mx-auto">

            {/* Header */}
            <div className="text-center mb-16">
              <h2 className="text-4xl md:text-5xl font-bold mb-6 text-foreground">
                Let's Build Something Amazing Together
              </h2>
              <p className="text-xl text-brand-gray max-w-3xl mx-auto">
                Ready to start your project? We'd love to hear about your ideas
                and discuss how we can help bring them to life.
              </p>
            </div>

            <div className="grid lg:grid-cols-2 gap-16">

              {/* Contact Form */}
              <Card className="shadow-soft h-full flex flex-col">
                <CardContent className="p-6 flex flex-col h-full">
                  <form onSubmit={handleSubmit} className="flex flex-col h-full">

                    {/* Form Fields */}
                    <div className="flex-grow space-y-6 overflow-y-auto">
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">

                        <div className="space-y-2">
                          <Label htmlFor="name">Full Name *</Label>
                          <Input
                            id="name"
                            placeholder="Your Name"
                            value={formData.name}
                            onChange={(e) => handleInputChange("name", e.target.value)}
                            required
                          />
                        </div>

                        <div className="space-y-2">
                          <Label htmlFor="email">Email Address *</Label>
                          <Input
                            id="email"
                            type="email"
                            placeholder="info@example.com"
                            value={formData.email}
                            onChange={(e) => handleInputChange("email", e.target.value)}
                            required
                          />
                        </div>

                      </div>

                      <div className="space-y-2">
                        <Label htmlFor="company">Company Name</Label>
                        <Input
                          id="company"
                          placeholder="Your Company"
                          value={formData.company}
                          onChange={(e) =>
                            handleInputChange("company", e.target.value)
                          }
                        />
                      </div>

                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div className="space-y-2">
                          <Label>Service Needed</Label>
                          <Select
                            onValueChange={(value) =>
                              handleInputChange("service", value)
                            }
                          >
                            <SelectTrigger>
                              <SelectValue placeholder="Select a service" />
                            </SelectTrigger>

                            <SelectContent>
                              {services.map((service, index) => (
                                <SelectItem key={index} value={service.title}>
                                  {service.title}
                                </SelectItem>
                              ))}
                            </SelectContent>
                          </Select>
                        </div>

                        <div className="space-y-2">
                          <Label>Project Budget</Label>
                          <Select
                            onValueChange={(value) =>
                              handleInputChange("budget", value)
                            }
                          >
                            <SelectTrigger>
                              <SelectValue placeholder="Select budget range" />
                            </SelectTrigger>

                            <SelectContent>
                              {budgetRanges.map((range, index) => (
                                <SelectItem key={index} value={range}>
                                  {range}
                                </SelectItem>
                              ))}
                            </SelectContent>
                          </Select>
                        </div>
                      </div>

                      <div className="space-y-2">
                        <Label htmlFor="message">Project Details *</Label>
                        <Textarea
                          id="message"
                          placeholder="Tell us about your project, requirements, timeline, and specific features..."
                          rows={5}
                          value={formData.message}
                          onChange={(e) =>
                            handleInputChange("message", e.target.value)
                          }
                          required
                        />
                      </div>
                    </div>

                    {/* Submit Button */}
                    <div className="pt-6 mt-auto">
                      <Button
                        type="submit"
                        size="lg"
                        className="w-full text-white bg-primary"
                        disabled={loading}
                      >
                        <Send className="h-5 w-5 mr-2" />
                        {loading ? "Sending..." : "Send Message"}
                      </Button>
                    </div>

                  </form>
                </CardContent>
              </Card>

              {/* Contact Information */}
              <div className="space-y-8">
                <div>
                  <h3 className="text-2xl font-bold mb-6 text-foreground">
                    Get In Touch
                  </h3>
                  <p className="text-lg text-brand-gray leading-relaxed mb-8">
                    We're here to answer your questions and discuss your project needs.
                    Choose the method that works best for you.
                  </p>
                </div>

                {!companiesLoading &&
                  !companiesError &&
                  companies &&
                  companies.length > 0 &&
                  companies.map((company, index) => (
                    <Card
                      key={index}
                      className="border-0 shadow-soft bg-gradient-card transition-smooth"
                    >
                      <CardContent className="p-6">
                        <div className="flex items-start gap-4">
                          <div className="w-12 h-12 rounded-full bg-brand-red/10 flex items-center justify-center flex-shrink-0">
                            <Mail className="w-6 h-6 text-brand-red" />
                          </div>

                          <div>
                            <h4 className="font-semibold text-foreground mb-1">
                              Email
                            </h4>
                            <p className="text-foreground font-medium">
                              {company.email}
                            </p>
                          </div>
                        </div>
                      </CardContent>

                      <CardContent className="p-6">
                        <div className="flex items-start gap-4">
                          <div className="w-12 h-12 rounded-full bg-brand-red/10 flex items-center justify-center flex-shrink-0">
                            <Phone className="w-6 h-6 text-brand-red" />
                          </div>

                          <div>
                            <h4 className="font-semibold text-foreground mb-1">
                              Call Us
                            </h4>
                            <p className="text-foreground font-medium">
                              {company.phone_number}
                            </p>
                          </div>
                        </div>
                      </CardContent>

                      <CardContent className="p-6">
                        <div className="flex items-start gap-4">
                          <div className="w-12 h-12 rounded-full bg-brand-red/10 flex items-center justify-center flex-shrink-0">
                            <Phone className="w-6 h-6 text-brand-red" />
                          </div>

                          <div>
                            <h4 className="font-semibold text-foreground mb-1">
                              VISIT US
                            </h4>
                            <p className="text-brand-gray text-sm">
                              {company.company_address}
                            </p>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  ))}

                {/* Quick Actions */}
                <div className="space-y-4">
                  <h4 className="text-xl font-semibold text-foreground">
                    Quick Actions
                  </h4>

                  <div className="flex flex-col gap-3">
                    <Button
                      variant="default"
                      className="bg-primary justify-start text-white"
                      size="lg"
                    >
                      <Phone className="w-5 h-5 mr-3" />
                      Schedule a Call
                    </Button>

                    <Button
                      variant="default"
                      className="justify-start text-white bg-primary"
                      size="lg"
                    >
                      <Mail className="w-5 h-5 mr-3" />
                      Email Us Directly
                    </Button>
                  </div>
                </div>

              </div>
            </div>

          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-accent text-accent-foreground">
        <div className="container mx-auto px-4 text-center">
          <div className="max-w-3xl mx-auto">
            <h2 className="text-3xl md:text-4xl font-bold mb-6">
              Ready to Transform Your Business?
            </h2>
            <p className="text-xl mb-8 text-accent-foreground/90">
              Let's discuss your project and create something amazing together
            </p>

            <Button className="text-white bg-primary" size="lg" asChild>
              <Link to="/contact">
                Start Your Project <ChevronRight className="ml-2 h-5 w-5" />
              </Link>
            </Button>
          </div>
        </div>
      </section>

      <Footer />


    </div>
  );
};

export default Home;
