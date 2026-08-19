import Link from "next/link";
import Image from "next/image";
import { blogPosts } from "@/lib/data";
import { PlaceHolderImages } from "@/lib/placeholder-images";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { ArrowRight } from "lucide-react";

export const metadata = {
  title: "Blog | Reigny Graphics",
  description: "Graphic design tips, industry news, and thoughts from Reinhard Were.",
};

export default function BlogPage() {
  return (
    <>
      <section className="w-full py-12 md:py-24 lg:py-32">
        <div className="container px-4 md:px-6">
          <div className="flex flex-col items-center justify-center space-y-4 text-center">
            <div className="space-y-2">
              <h1 className="text-4xl font-bold tracking-tighter sm:text-5xl font-headline">From the Studio</h1>
              <p className="max-w-[900px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed font-body">
                Sharing graphic design tips, industry news, and creative musings.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="w-full pb-12 md:pb-24 lg:pb-32">
        <div className="container px-4 md:px-6">
          {blogPosts.length > 0 ? (
            <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
              {blogPosts.map((post) => {
                const postImage = PlaceHolderImages.find(img => img.id === post.imageId);
                return (
                  <Link href={`/blog/${post.slug}`} key={post.id} className="group">
                    <Card className="h-full overflow-hidden flex flex-col bg-card border-border">
                      {postImage && (
                        <CardHeader className="p-0">
                          <Image
                            src={postImage.imageUrl}
                            alt={post.title}
                            width={800}
                            height={600}
                            className="w-full h-56 object-cover transition-transform duration-300 group-hover:scale-105"
                            data-ai-hint={postImage.imageHint}
                          />
                        </CardHeader>
                      )}
                      <CardContent className="p-6 flex-grow">
                        <CardTitle className="font-headline text-xl mb-2 group-hover:text-primary transition-colors">{post.title}</CardTitle>
                        <CardDescription className="font-body text-base">{post.excerpt}</CardDescription>
                      </CardContent>
                      <CardFooter className="p-6 pt-0 flex justify-between items-center text-sm text-muted-foreground font-body">
                        <span>{post.date}</span>
                        <div className="flex items-center group-hover:text-primary transition-colors">
                          Read More
                          <ArrowRight className="ml-2 h-4 w-4 transform transition-transform duration-300 group-hover:translate-x-1" />
                        </div>
                      </CardFooter>
                    </Card>
                  </Link>
                );
              })}
            </div>
          ) : (
             <div className="text-center text-muted-foreground">
                <p>No blog posts yet. Check back soon!</p>
             </div>
          )}
        </div>
      </section>
    </>
  );
}
