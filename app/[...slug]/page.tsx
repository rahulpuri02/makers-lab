import { draftMode } from "next/headers";
import { notFound } from "next/navigation";
import { StoryblokStory } from "@storyblok/react/rsc";
import { Footer } from "@/components/sections/Footer";
import { NavBar } from "@/components/sections/NavBar";
import { fetchStory, getStoryblokApi } from "@/lib/storyblok";

export const dynamicParams = true;

export async function generateStaticParams() {
  const sb = getStoryblokApi();
  try {
    const { data } = await sb.get("cdn/links", { version: "published" });
    const links: Record<string, { slug?: string; is_folder?: boolean }> =
      data?.links ?? {};
    return Object.values(links)
      .filter(
        (l): l is { slug: string; is_folder?: boolean } =>
          !l.is_folder && !!l.slug && l.slug !== "home",
      )
      .map((l) => ({ slug: l.slug.split("/") }));
  } catch {
    return [];
  }
}

export default async function CatchAllPage({
  params,
}: {
  params: { slug: string[] };
}) {
  const { isEnabled } = draftMode();
  const slug = params.slug.join("/");
  const story = await fetchStory(slug, isEnabled ? "draft" : "published");

  if (!story) notFound();

  return (
    <>
      <NavBar />
      <StoryblokStory story={story} />
      <Footer />
    </>
  );
}
