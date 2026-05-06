import { apiPlugin, storyblokInit } from "@storyblok/react/rsc";
import { storyblokComponents } from "@/components/storyblok";

const accessToken = process.env.NEXT_PUBLIC_STORYBLOK_ACCESS_TOKEN;

export const getStoryblokApi = storyblokInit({
  accessToken,
  use: [apiPlugin],
  components: storyblokComponents,
  bridge: true,
  apiOptions: {
    region: process.env.NEXT_PUBLIC_STORYBLOK_REGION ?? "eu",
  },
});

export type StoryblokVersion = "draft" | "published";

export async function fetchStory(slug: string, version: StoryblokVersion) {
  if (!accessToken) {
    console.warn(
      "[storyblok] NEXT_PUBLIC_STORYBLOK_ACCESS_TOKEN is not set — rendering fallback content.",
    );
    return null;
  }
  const sb = getStoryblokApi();
  const path = slug === "/" || slug === "" ? "home" : slug.replace(/^\/+/, "");
  try {
    const { data } = await sb.get(
      `cdn/stories/${path}`,
      {
        version,
        ...(version === "draft" ? { cv: Date.now() } : {}),
      },
      version === "draft" ? { cache: "no-store" } : { next: { revalidate: 60 } },
    );
    return data.story ?? null;
  } catch (err: unknown) {
    const status =
      (err as { status?: number })?.status ??
      (err as { response?: { status?: number } })?.response?.status;
    if (status === 404 || status === 401 || status === 403) {
      console.warn(
        `[storyblok] Could not load story "${path}" (status ${status}). Rendering fallback.`,
      );
      return null;
    }
    throw err;
  }
}
