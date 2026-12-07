import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

import { ExternalLink, Star } from "lucide-react";

import Footer from "@/components/Footer";
import Navigation from "@/components/Navigation";

import {
  Carousel,
  CarouselContent,
  CarouselItem,
} from "@/components/ui/carousel";
import Autoplay from "embla-carousel-autoplay";

import {
  ClientData,
  getClients,
  getProjects,
  getReviews,
  ProjectData,
  ReviewData,
} from "@/api";

import { useFetch } from "@/hooks/useFetch";

/* -------------------------------------------------------------------------- */
/*                                PORTFOLIO PAGE                               */
/* -------------------------------------------------------------------------- */

const Portfolio = () => {
  const { data: projects = [], loading: projectsLoading } =
    useFetch<ProjectData>(getProjects);

  const { data: reviews = [], loading: reviewsLoading } =
    useFetch<ReviewData>(getReviews);

  const { data: clients = [], loading: clientsLoading } =
    useFetch<ClientData>(getClients);

  return (
    <div className="min-h-screen">
      <Navigation />

      {/* ------------------------------------------------------------------ */}
      {/*                              HERO SECTION                           */}
      {/* ------------------------------------------------------------------ */}

      <section className="pt-24 pb-16 bg-gradient-to-r from-primary to-accent text-primary-foreground">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <Badge variant="secondary" className="mb-6">
              💼 Our Work
            </Badge>

            <h1 className="text-4xl md:text-6xl font-bold mb-6">OUR PORTFOLIO</h1>

            <p className="text-xl md:text-2xl text-primary-foreground/90">
              Showcasing innovative solutions we've built for clients across
              various industries
            </p>
          </div>
        </div>
      </section>

      {/* ------------------------------------------------------------------ */}
      {/*                           FEATURED PROJECTS                         */}
      {/* ------------------------------------------------------------------ */}

      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-4">

          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold mb-4">Our Projects</h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Explore some of our top projects that helped businesses grow and
              innovate.
            </p>
          </div>

          {projectsLoading ? (
            <p className="text-center text-gray-500">Loading projects...</p>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {projects.map((project) => (
                <ProjectCard key={project.id} project={project} />
              ))}
            </div>
          )}
        </div>
      </section>

      {/* ------------------------------------------------------------------ */}
      {/*                           CLIENTS CAROUSEL                          */}
      {/* ------------------------------------------------------------------ */}

      <section className="py-16 bg-background">
        <div className="container mx-auto px-6">

          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
              Trusted by Industry Leaders
            </h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              We're proud to work with innovative companies across various
              industries
            </p>
          </div>

          {clientsLoading ? (
            <p className="text-center text-gray-500">Loading clients...</p>
          ) : (
            <Carousel
              opts={{ align: "start", loop: true }}
              plugins={[Autoplay({ delay: 2000 })]}
              className="w-full max-w-6xl mx-auto"
            >
              <CarouselContent className="-ml-2 md:-ml-4">
                {clients.map((client, index) => (
                  <CarouselItem
                    key={index}
                    className="pl-2 md:pl-4 basis-1/2 md:basis-1/3 lg:basis-1/4 xl:basis-1/5"
                  >
                    <Card className="flex flex-col items-center justify-between p-4 hover:shadow-medium transition-all duration-300 bg-card border-border">
                      <div className="flex items-center justify-center h-20 w-full">
                        <img
                          src={`https://nrbsoftware.com/setting/public/storage/${client.image}`}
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
          )}
        </div>
      </section>

      {/* ------------------------------------------------------------------ */}
      {/*                             TESTIMONIALS                             */}
      {/* ------------------------------------------------------------------ */}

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

          {reviewsLoading ? (
            <p className="text-center text-gray-500">Loading reviews...</p>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {reviews.map((review, index) => (
                <Card key={index} className="shadow-soft">
                  <CardContent className="pt-6">

                    <div className="flex mb-4">
                      {[...Array(Number(review.rating))].map((_, i) => (
                        <Star
                          key={i}
                          className="h-5 w-5 text-primary fill-current"
                        />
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
          )}
        </div>
      </section>

      {/* ------------------------------------------------------------------ */}
      {/*                               CTA SECTION                           */}
      {/* ------------------------------------------------------------------ */}

      <section className="py-20 bg-accent text-accent-foreground">
        <div className="container mx-auto px-4 text-center">

          <div className="max-w-3xl mx-auto">

            <h2 className="text-3xl md:text-4xl font-bold mb-6">
              Ready to Start Your Project?
            </h2>

            <p className="text-xl mb-8 text-accent-foreground/90">
              Let's discuss your ideas and create something amazing together
            </p>

            <Button className="bg-primary text-white" size="lg" asChild>
              <a href="/contact">Get In Touch</a>
            </Button>

          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

/* -------------------------------------------------------------------------- */
/*                              PROJECT CARD COMPONENT                         */
/* -------------------------------------------------------------------------- */

const ProjectCard = ({ project }: { project: ProjectData }) => {
  return (
    <Card className="group shadow-soft transition-all duration-300 overflow-hidden">

      <div className="relative overflow-hidden">
        <img
          src={`https://nrbsoftware.com/setting/public/storage/${project.image}`}
          alt={project.title}
          className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-300"
          loading="lazy"
        />

        {project.status === 1 && (
          <Badge className="absolute top-3 left-3" variant="default">
            Featured
          </Badge>
        )}
      </div>

      <CardHeader>
        <CardTitle className="text-xl group-hover:text-primary transition-colors">
          {project.title}
        </CardTitle>
      </CardHeader>

      <CardContent className="space-y-4">

        <CardDescription className="text-base">
          {project.description}
        </CardDescription>

        <div className="flex space-x-2 pt-4">
          <Button size="sm" className="flex-1 bg-primary text-white" asChild>
            <a href="#" target="_blank" rel="noopener noreferrer">
              <ExternalLink className="h-4 w-4 mr-2" />
              Live Demo
            </a>
          </Button>
        </div>

      </CardContent>
    </Card>
  );
};

export default Portfolio;
