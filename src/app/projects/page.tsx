import Image from "next/image";
import { projects } from "@/lib/data";
import { PlaceHolderImages } from "@/lib/placeholder-images";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

export const metadata = {
  title: "Portfolio | Reigny Graphics",
  description: "Browse the collection of creative design projects by Reinhard Were.",
};

export default function ProjectsPage() {
  return (
    <>
      <section className="w-full py-20 md:py-32">
        <div className="container px-4 md:px-6">
          <div className="flex flex-col items-center justify-center space-y-4 text-center">
            <div className="space-y-2">
              <h1 className="text-4xl font-bold tracking-tighter sm:text-5xl font-headline">My Work</h1>
              <p className="max-w-[900px] text-muted-foreground md:text-xl/relaxed">
                A collection of projects that showcase a passion for design and commitment to quality.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="w-full pb-20 md:pb-32">
        <div className="container px-4 md:px-6">
          <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {projects.map((project) => {
              const projectImage = PlaceHolderImages.find(img => img.id === project.imageId);
              return (
                <Card key={project.id} className="overflow-hidden flex flex-col group bg-card border-border transition-all duration-300 ease-in-out hover:shadow-2xl hover:shadow-primary/20 hover:-translate-y-2">
                  <CardHeader className="p-0 relative">
                    {projectImage && (
                      <Image
                        src={projectImage.imageUrl}
                        alt={project.title}
                        width={600}
                        height={400}
                        className="w-full h-60 object-cover transition-transform duration-300 group-hover:scale-105"
                        data-ai-hint={projectImage.imageHint}
                      />
                    )}
                  </CardHeader>
                  <CardContent className="p-6 flex-grow flex flex-col">
                    <div className="flex-grow">
                      <Badge variant="secondary" className="mb-2 bg-accent text-accent-foreground">{project.category}</Badge>
                      <CardTitle className="font-headline text-2xl mb-2 group-hover:text-primary">{project.title}</CardTitle>
                      <CardDescription className="text-muted-foreground font-body text-sm mb-4">{project.description}</CardDescription>
                      <p className="font-body text-sm text-muted-foreground line-clamp-3">{project.longDescription}</p>
                    </div>
                    <div className="mt-4">
                       <p className="font-body text-sm"><strong className="font-semibold text-foreground">Client:</strong> {project.client}</p>
                    </div>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>
      </section>
    </>
  );
}
