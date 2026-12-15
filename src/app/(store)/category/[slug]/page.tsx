import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { db } from "@/lib/db";
import { getCategories } from "@/lib/catalog";
import { pickParams } from "@/lib/url";
import { Listing } from "@/components/product/listing";
import { TwoTone, Eyebrow } from "@/components/ui/typography";
import { cn } from "@/lib/utils";

export async function generateMetadata({ params }: PageProps<"/category/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const category = await db.category.findUnique({ where: { slug } });
  if (!category) return {};
  return { title: category.name, description: category.description, openGraph: { images: [category.image] } };
}

export default async function CategoryPage({ params, searchParams }: PageProps<"/category/[slug]">) {
  const { slug } = await params;
  const [category, categories] = await Promise.all([db.category.findUnique({ where: { slug } }), getCategories()]);
  if (!category) notFound();
  const sp = pickParams(await searchParams, ["use", "price", "sort", "stock", "limit"]);

  return (
    <>
      <section>
        <div className="relative h-[46svh] min-h-[340px] overflow-hidden bg-stone-deep">
          <Image src={category.image} alt="" fill priority sizes="100vw" className="object-cover" />
          <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(17,17,17,0.1),rgba(17,17,17,0.55))]" />
          <div className="container-x absolute inset-x-0 bottom-0 space-y-4 pb-10 text-white">
            <Eyebrow light>
              <Link href="/shop" className="hover:underline">
                Equipment
              </Link>
            </Eyebrow>
            <TwoTone as="h1" lead={category.name} light size="display" />
            <p className="max-w-md text-white/80">{category.description}</p>
          </div>
        </div>
      </section>

      <nav aria-label="Categories" className="container-x no-scrollbar flex gap-6 overflow-x-auto border-b border-line py-5">
        {categories.map((c) => (
          <Link
            key={c.slug}
            href={`/category/${c.slug}`}
            aria-current={c.slug === slug ? "page" : undefined}
            className={cn(
              "shrink-0 text-[13px] transition-colors",
              c.slug === slug ? "text-ink underline decoration-1 underline-offset-[10px]" : "text-subtle hover:text-ink",
            )}
          >
            {c.name}
          </Link>
        ))}
      </nav>

      <div className="container-x py-10 sm:py-14">
        <Listing
          pathname={`/category/${slug}`}
          params={sp}
          query={{ category: slug, use: sp.use, price: sp.price, sort: sp.sort, inStock: !!sp.stock }}
        />
      </div>
    </>
  );
}
