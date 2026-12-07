import { CompanyData, getCompanies, getServices, ServiceData } from "@/api";
import Footer from "@/components/Footer";
import Navigation from "@/components/Navigation";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";

import { useToast } from "@/hooks/use-toast";
import { useFetch } from "@/hooks/useFetch";

import axios from "axios";
import { Clock, Mail, MapPin, MessageSquare, Phone, Send } from "lucide-react";

import { useState } from "react";

/* -------------------------------------------------------------------------- */
/*                                CONTACT PAGE                                 */
/* -------------------------------------------------------------------------- */

const Contact = () => {

  const {
    data: companies,
    loading: companiesLoading,
    error: companiesError,
  } = useFetch<CompanyData>(getCompanies);

  const company = companies && companies.length > 0 ? companies[0] : null;
  const { toast } = useToast();

  const [loading, setLoading] = useState(false);

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    company: "",
    service: "",
    budget: "",
    message: "",
  });

  // Fetch Services
  const {
    data: services,
    loading: servicesLoading,
    error: servicesError,
  } = useFetch<ServiceData>(getServices);

  /* -------------------------------------------------------------------------- */
  /*                             FORM SUBMISSION                                 */
  /* -------------------------------------------------------------------------- */

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    try {
      const API_BASE = import.meta.env.VITE_API_BASE;

      await axios.post(`${API_BASE}/contact`, formData);

      toast({
        title: "Message Sent!",
        description:
          "Thank you for contacting us. We'll get back to you within 24 hours.",
      });

      // Reset form
      setFormData({
        name: "",
        email: "",
        company: "",
        service: "",
        budget: "",
        message: "",
      });
    } catch (error) {
      console.error("Contact Form Error:", error);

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
    setFormData((prev) => ({ ...prev, [field]: value }));
  };

  /* -------------------------------------------------------------------------- */
  /*                              CONTACT INFO CARDS                             */
  /* -------------------------------------------------------------------------- */

  const contactInfo = [
    {
      icon: Mail,
      title: "Email Us",
      details: "info@nrbsoftware.com",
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
      description: "Corporate Office",
    },
    {
      icon: Clock,
      title: "Business Hours",
      details: "Sun - Thu: 10AM - 6PM",
      description: "Weekend support available",
    },
  ];

  const budgetRanges = [
    "Under $1,000",
    "$1,000 - $5,000",
    "$15,000 - $50,000",
    "$50,000 - $100,000",
    "Over $100,000",
  ];

  /* -------------------------------------------------------------------------- */
  /*                                PAGE RENDER                                  */
  /* -------------------------------------------------------------------------- */

  return (
    <div className="min-h-screen">
      <Navigation />

      {/* HERO SECTION */}
      <section className="pt-24 pb-16 bg-gradient-to-r from-primary to-accent text-primary-foreground">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <Badge variant="secondary" className="mb-6">
              📞 Get In Touch
            </Badge>

            <h1 className="text-4xl md:text-6xl font-bold mb-6">CONTACT US</h1>

            <p className="text-xl md:text-2xl text-primary-foreground/90">
              Ready to transform your business? Let's discuss your project and
              make it happen.
            </p>
          </div>
        </div>
      </section>

      {/* CONTACT INFO CARDS */}
      <section className="py-20 bg-background">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-16">
            {contactInfo.map((info, index) => (
              <Card key={index} className="text-center shadow-soft">
                <CardHeader>
                  <div
                    className="w-12 h-12 rounded-lg flex items-center justify-center mx-auto mb-4"
                    style={{ backgroundColor: "#DCEDF3" }}
                  >
                    <info.icon className="h-6 w-6 text-primary" />
                  </div>

                  <CardTitle className="text-lg">{info.title}</CardTitle>
                </CardHeader>

                <CardContent>
                  <p className="font-semibold text-foreground mb-2">
                    {info.details}
                  </p>
                  <CardDescription>{info.description}</CardDescription>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CONTACT FORM */}
      <section className="py-20 bg-muted">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {/* LEFT: FORM */}
            <div>
              <div className="mb-8">
                <h2 className="text-3xl font-bold mb-4">Start Your Project</h2>
                <p className="text-muted-foreground text-lg">
                  Fill out the form below and we'll get back to you with a
                  detailed proposal.
                </p>
              </div>

              <Card className="shadow-soft">
                <CardContent className="p-6">
                  <form onSubmit={handleSubmit} className="space-y-6">
                    {/* NAME + EMAIL */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <Label htmlFor="name">Full Name *</Label>
                        <Input
                          id="name"
                          placeholder="Your Name"
                          value={formData.name}
                          onChange={(e) =>
                            handleInputChange("name", e.target.value)
                          }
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
                          onChange={(e) =>
                            handleInputChange("email", e.target.value)
                          }
                          required
                        />
                      </div>
                    </div>

                    {/* COMPANY */}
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

                    {/* SERVICE + BUDGET */}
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
                            {services?.map((service, index) => (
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

                    {/* MESSAGE */}
                    <div className="space-y-2">
                      <Label htmlFor="message">Project Details *</Label>
                      <Textarea
                        id="message"
                        rows={5}
                        placeholder="Describe your project, requirements, timeline, and features..."
                        value={formData.message}
                        onChange={(e) =>
                          handleInputChange("message", e.target.value)
                        }
                        required
                      />
                    </div>

                    {/* SUBMIT BUTTON */}
                    <Button
                      type="submit"
                      size="lg"
                      className="w-full bg-primary text-white"
                      disabled={loading}
                    >
                      <Send className="h-5 w-5 mr-2" />
                      {loading ? "Sending..." : "Send Message"}
                    </Button>
                  </form>
                </CardContent>
              </Card>
            </div>

            {/* RIGHT: INFO CARDS */}
            <div className="space-y-8">
              {/* QUICK RESPONSE */}
              <Card className="shadow-soft">
                <CardHeader>
                  <div className="flex items-center space-x-3">
                    <div
                      className="w-10 h-10 rounded-lg flex items-center justify-center"
                      style={{ backgroundColor: "#DCEDF3" }}
                    >
                      <MessageSquare className="h-5 w-5 text-primary" />
                    </div>

                    <div>
                      <CardTitle>Quick Response</CardTitle>
                      <CardDescription>
                        We respond to all inquiries within 24 hours
                      </CardDescription>
                    </div>
                  </div>
                </CardHeader>

                <CardContent>
                  <p className="text-muted-foreground">
                    Our team is committed to providing prompt, detailed
                    responses and professional guidance.
                  </p>
                </CardContent>
              </Card>

              {/* FREE CONSULTATION */}
              <Card className="shadow-soft">
                <CardHeader>
                  <CardTitle>Free Consultation</CardTitle>
                  <CardDescription>
                    30-minute strategy session at no cost
                  </CardDescription>
                </CardHeader>

                <CardContent>
                  <ul className="space-y-2 text-muted-foreground">
                    <li>• Project scope analysis</li>
                    <li>• Technology recommendations</li>
                    <li>• Timeline planning</li>
                    <li>• Budget estimation</li>
                  </ul>

                  <Button className="w-full mt-4 bg-primary text-white">
                    Schedule Consultation
                  </Button>
                </CardContent>
              </Card>

              {/* LOCATION */}
              <Card className="shadow-soft">
                <CardHeader>
                  <CardTitle>Our Location</CardTitle>
                  <CardDescription>
                    Visit our modern office space
                  </CardDescription>
                </CardHeader>

                <CardContent>
                  <div className="aspect-video rounded-lg overflow-hidden mb-4">
                    {company?.maps ? (
                      <iframe
                        src={company.maps}
                        width="100%"
                        height="100%"
                        style={{ border: 0 }}
                        allowFullScreen
                        loading="lazy"
                        referrerPolicy="no-referrer-when-downgrade"
                      ></iframe>
                    ) : (
                      <div className="w-full h-full flex items-center justify-center bg-muted text-muted-foreground">
                        Map not available
                      </div>
                    )}
                  </div>




                  <p className="text-muted-foreground mb-4">
                    Located in the heart of the tech district. Visit us for
                    meetings, demos, and strategy discussions.
                  </p>

                  <a
                    href="https://maps.app.goo.gl/exBnsLPjv1rK2x5L7"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <Button className="w-full bg-primary text-white">
                      Get Directions
                    </Button>
                  </a>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Contact;
