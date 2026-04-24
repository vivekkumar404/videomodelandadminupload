export interface Video {
  id: number;
  title: string;
  category: 'Wedding' | 'YouTube' | 'Ads' | 'Cinematic';
  duration: string;
  description: string;
  thumbnail: string;
  videoUrl: string;
  tools: string[];
  client?: string;
  date: string;
}

export const videos: Video[] = [
  {
    id: 1,
    title: "Elegant Wedding Highlight",
    category: "Wedding",
    duration: "4:32",
    description: "A beautiful wedding highlight reel capturing the most precious moments of their special day, edited with a romantic and timeless aesthetic.",
    thumbnail: "https://images.unsplash.com/photo-1519741497674-611481863552?w=600&h=400&fit=crop",
    videoUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ",
    tools: ["Premiere Pro", "After Effects"],
    client: "John & Sarah",
    date: "2024"
  },
  {
    id: 2,
    title: "Tech Review: Latest Gadgets",
    category: "YouTube",
    duration: "12:45",
    description: "In-depth tech review covering the newest gadgets in the market with smooth transitions and engaging visual effects.",
    thumbnail: "https://images.unsplash.com/photo-1592899677977-9c10ca588bbd?w=600&h=400&fit=crop",
    videoUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ",
    tools: ["Premiere Pro", "DaVinci Resolve"],
    client: "TechChannel",
    date: "2024"
  },
  {
    id: 3,
    title: "Premium Watch Commercial",
    category: "Ads",
    duration: "0:30",
    description: "Luxury watch commercial with cinematic visuals and elegant motion graphics that capture the essence of timeless craftsmanship.",
    thumbnail: "https://images.unsplash.com/photo-1523275335684-37898b6baf47?w=600&h=400&fit=crop",
    videoUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ",
    tools: ["After Effects", " Cinema 4D"],
    client: "LuxWatch Co.",
    date: "2024"
  },
  {
    id: 4,
    title: "Ocean Sunrise Cinematic",
    category: "Cinematic",
    duration: "3:15",
    description: "A breathtaking cinematic piece showcasing the beauty of nature with stunning color grading and smooth camera movements.",
    thumbnail: "https://images.unsplash.com/photo-1505118380757-91f5f5632de0?w=600&h=400&fit=crop",
    videoUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ",
    tools: ["Premiere Pro", "DaVinci Resolve"],
    client: "Nature Films",
    date: "2024"
  },
  {
    id: 5,
    title: "Rustic Wedding Story",
    category: "Wedding",
    duration: "8:20",
    description: "Complete wedding documentary telling their love story from proposal to reception with emotional pacing.",
    thumbnail: "https://images.unsplash.com/photo-1511285560982-1356c11d4606?w=600&h=400&fit=crop",
    videoUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ",
    tools: ["Premiere Pro", "After Effects"],
    client: "Mike & Emily",
    date: "2024"
  },
  {
    id: 6,
    title: "Fitness Brand Campaign",
    category: "Ads",
    duration: "0:45",
    description: "High-energy fitness brand commercial featuring dynamic editing and motivating visual节奏.",
    thumbnail: "https://images.unsplash.com/photo-1571019614242-c5c5dee9f50b?w=600&h=400&fit=crop",
    videoUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ",
    tools: ["After Effects", "Premiere Pro"],
    client: "FitLife Apparel",
    date: "2024"
  },
  {
    id: 7,
    title: "Travel Vlog: Japan",
    category: "YouTube",
    duration: "18:30",
    description: "Immersive travel vlog through Japan with custom transitions, location graphics, and engaging storytelling.",
    thumbnail: "https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?w=600&h=400&fit=crop",
    videoUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ",
    tools: ["Premiere Pro", "After Effects"],
    client: "Wanderlust TV",
    date: "2024"
  },
  {
    id: 8,
    title: "Urban Nights City Film",
    category: "Cinematic",
    duration: "2:45",
    description: "Stylized city film capturing the vibrant energy of urban nightlife with neon color grading.",
    thumbnail: "https://images.unsplash.com/photo-1519501025264-65ba15a82390?w=600&h=400&fit=crop",
    videoUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ",
    tools: ["DaVinci Resolve", "After Effects"],
    client: "City Productions",
    date: "2024"
  }
];

export const categories = ['All', 'Wedding', 'YouTube', 'Ads', 'Cinematic'] as const;

export type Category = typeof categories[number];