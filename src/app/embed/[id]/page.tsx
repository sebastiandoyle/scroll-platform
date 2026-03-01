import { videos } from "@/lib/videos";

type PageProps = {
  params: Promise<{ id: string }>;
};

export async function generateStaticParams() {
  return videos.map((v) => ({ id: v.id }));
}

export default async function EmbedPage({ params }: PageProps) {
  const { id } = await params;
  const video = videos.find((v) => v.id === id);

  if (!video) {
    return <div className="bg-black w-full h-full" />;
  }

  return (
    <div className="w-full h-full bg-black flex items-center justify-center">
      <video
        src={video.url}
        autoPlay
        loop
        muted
        playsInline
        className="w-full h-full object-cover"
      />
    </div>
  );
}
