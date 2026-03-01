export interface Video {
  id: string;
  url: string;
  thumbnail?: string;
  title: string;
  description: string;
  isFree: boolean;
}

// Demo content — replace URLs with your Cloudflare R2 links
// Format: https://<account>.r2.dev/<bucket>/<file>.mp4
export const videos: Video[] = [
  {
    id: "1",
    url: "https://storage.googleapis.com/gtv-videos-bucket/sample/ForBiggerBlazes.mp4",
    title: "Welcome",
    description: "First look 👀",
    isFree: true,
  },
  {
    id: "2",
    url: "https://storage.googleapis.com/gtv-videos-bucket/sample/ForBiggerEscapes.mp4",
    title: "Preview",
    description: "Just a taste 🔥",
    isFree: true,
  },
  {
    id: "3",
    url: "https://storage.googleapis.com/gtv-videos-bucket/sample/ForBiggerFun.mp4",
    title: "Exclusive",
    description: "Subscribers only 🔒",
    isFree: true,
  },
  {
    id: "4",
    url: "https://storage.googleapis.com/gtv-videos-bucket/sample/ForBiggerJoyrides.mp4",
    title: "Behind the scenes",
    description: "You won't see this anywhere else",
    isFree: false,
  },
  {
    id: "5",
    url: "https://storage.googleapis.com/gtv-videos-bucket/sample/ForBiggerMeltdowns.mp4",
    title: "Late night",
    description: "After hours content 🌙",
    isFree: false,
  },
  {
    id: "6",
    url: "https://storage.googleapis.com/gtv-videos-bucket/sample/Sintel.mp4",
    title: "Private",
    description: "Just for you",
    isFree: false,
  },
  {
    id: "7",
    url: "https://storage.googleapis.com/gtv-videos-bucket/sample/SubaruOutbackOnStreetAndDirt.mp4",
    title: "Special",
    description: "Premium content 💎",
    isFree: false,
  },
  {
    id: "8",
    url: "https://storage.googleapis.com/gtv-videos-bucket/sample/TearsOfSteel.mp4",
    title: "Unreleased",
    description: "Fresh drop 🎬",
    isFree: false,
  },
];

export const FREE_VIDEO_LIMIT = 3;
export const CREATOR_NAME = "Sebastian";
export const CREATOR_HANDLE = "@sebastian";
export const SITE_URL = "https://yoursite.com"; // Update after deploy
