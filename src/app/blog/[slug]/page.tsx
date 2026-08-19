import { notFound } from "next/navigation";
import Image from "next/image";
import { blogPosts } from "@/lib/data";
import { PlaceHolderImages } from "@/lib/placeholder-images";
import { Separator } from "@/components/ui/separator";

type BlogPostPageProps = {
  params: {
    slug: string;
  };
};

export async function generateStaticParams() {
  return blogPosts.map((post) => ({
    slug: post.slug,
  }));
}

export async function generateMetadata({ params }: BlogPostPageProps) {
  const post = blogPosts.find((p) => p.slug === params.slug);

  if (!post) {
    return {
      title: "Post Not Found",
    };
  }

  return {
    title: `${post.title} | Reigny Graphics`,
    description: post.excerpt,
  };
}

export default function BlogPostPage({ params }: BlogPostPageProps) {
  const post = blogPosts.find((p) => p.slug === params.slug);

  if (!post) {
    notFound();
  }

  const postImage = PlaceHolderImages.find(img => img.id === post.imageId);

  return (
    <article className="container max-w-4xl mx-auto py-12 md:py-24">
      <div className="space-y-4 text-center">
        <h1 className="text-4xl lg:text-5xl font-bold tracking-tighter font-headline">{post.title}</h1>
        <p className="text-muted-foreground font-body">
          Posted by {post.author} on {post.date}
        </p>
      </div>
      
      {postImage && (
        <div className="my-8 rounded-lg overflow-hidden shadow-lg">
          <Image
            src={postImage.imageUrl}
            alt={post.title}
            width={1200}
            height={800}
            className="w-full h-auto object-cover"
            data-ai-hint={postImage.imageHint}
          />
        </div>
      )}

      <Separator className="my-8 bg-border" />
      
      <div 
        className="prose prose-lg dark:prose-invert max-w-none font-body prose-headings:font-headline prose-headings:text-primary prose-a:text-primary hover:prose-a:text-primary/80"
        dangerouslySetInnerHTML={{ __html: post.content }}
      />
    </article>
  );
}
