import type { Metadata } from "next";
import { videos, CREATOR_NAME, SITE_URL } from "@/lib/videos";
import VideoPageClient from "./client";

type PageProps = {
  params: Promise<{ id: string }>;
};

export async function generateMetadata({
  params,
}: PageProps): Promise<Metadata> {
  const { id } = await params;
  const video = videos.find((v) => v.id === id);

  if (!video) {
    return { title: "Not Found" };
  }

  const title = `${video.title} — ${CREATOR_NAME}`;
  const description = video.description;
  const videoUrl = video.url;
  const thumbnailUrl = video.thumbnail || `${SITE_URL}/og-image.png`;

  return {
    title,
    description,
    openGraph: {
      title,
      description,
      type: "video.other",
      url: `${SITE_URL}/v/${id}`,
      videos: [
        {
          url: videoUrl,
          width: 480,
          height: 854,
          type: "video/mp4",
        },
      ],
      images: [thumbnailUrl],
    },
    twitter: {
      card: "player",
      title,
      description,
      images: [thumbnailUrl],
    },
    other: {
      "twitter:player": `${SITE_URL}/embed/${id}`,
      "twitter:player:width": "480",
      "twitter:player:height": "854",
    },
  };
}

export async function generateStaticParams() {
  return videos.map((v) => ({ id: v.id }));
}

export default async function VideoPage({ params }: PageProps) {
  const { id } = await params;
  const startIndex = videos.findIndex((v) => v.id === id);

  return <VideoPageClient startIndex={startIndex >= 0 ? startIndex : 0} />;
}
