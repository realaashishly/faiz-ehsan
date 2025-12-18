import { Project } from './types';

export const PROJECTS: Project[] = [
  {
    id: 'ai-videos',
    number: '01',
    title: 'AI Videos',
    client: 'Faiz Studios',
    type: 'video',
    description: '"Motion is not just movement; it is the language of emotion. Let us tell your story frame by frame."',
    // Bright, high contrast, clean
    thumbnail: 'https://images.unsplash.com/photo-1626814026160-2237a95fc5a0?q=80&w=2670&auto=format&fit=crop',
    heroImage: 'https://images.unsplash.com/photo-1626814026160-2237a95fc5a0?q=80&w=2670&auto=format&fit=crop',
    videoUrl: 'https://test-videos.co.uk/vids/bigbuckbunny/mp4/h264/1080/Big_Buck_Bunny_1080_10s_1MB.mp4',
    images: [],
    stats: [
        { label: 'Resolution', value: '4K' },
        { label: 'Framerate', value: '60fps' }
    ]
  },
  {
    id: 'ai-arts',
    number: '02',
    title: 'AI Arts',
    client: 'Exhibition',
    type: 'gallery',
    description: '"Art is the whisper of history heard above the noise of time. Adorn your space with intelligence."',
    thumbnail: 'https://images.unsplash.com/photo-1547891654-e66ed7ebb968?q=80&w=2670&auto=format&fit=crop',
    heroImage: 'https://images.unsplash.com/photo-1547891654-e66ed7ebb968?q=80&w=2670&auto=format&fit=crop',
    images: [
      'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?q=80&w=2564&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1549490349-8643362247b5?q=80&w=2674&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1563089145-599997674d42?q=80&w=2670&auto=format&fit=crop'
    ],
    stats: [
        { label: 'Collection', value: 'Series A' },
        { label: 'Medium', value: 'Digital' }
    ]
  },
  {
    id: 'ai-commercials',
    number: '03',
    title: 'AI Commercials',
    client: 'Agency Work',
    type: 'video',
    description: '"In a world of noise, clarity is the only currency. We craft campaigns that don\'t just speak, but echo."',
    thumbnail: 'https://images.unsplash.com/photo-1550745165-9bc0b252726f?q=80&w=2670&auto=format&fit=crop',
    heroImage: 'https://images.unsplash.com/photo-1550745165-9bc0b252726f?q=80&w=2670&auto=format&fit=crop',
    images: [],
    stats: [
        { label: 'CTR', value: '4.5%' },
        { label: 'Reach', value: '2M+' }
    ]
  },
  {
    id: 'ai-websites',
    number: '04',
    title: 'AI Websites',
    client: 'Tech Corp',
    type: 'website',
    description: '"Your digital presence is your global handshake. Make it firm, memorable, and infinitely intelligent."',
    thumbnail: 'https://images.unsplash.com/photo-1481487484168-9b930d55208d?q=80&w=2598&auto=format&fit=crop',
    heroImage: 'https://images.unsplash.com/photo-1481487484168-9b930d55208d?q=80&w=2598&auto=format&fit=crop',
    websiteUrl: 'https://example.com',
    images: ['https://images.unsplash.com/photo-1507238691740-187a5b1d37b8?q=80&w=2655&auto=format&fit=crop'],
    stats: [
        { label: 'Stack', value: 'Next.js' },
        { label: 'Deploy', value: 'Edge' }
    ]
  },
  {
    id: 'ai-music',
    number: '05',
    title: 'AI Music',
    client: 'Sonic Labs',
    type: 'video', // Using video to visualize audio
    description: '"Sound is the invisible architecture of experience. Build a world your audience never wants to leave."',
    thumbnail: 'https://images.unsplash.com/photo-1506157786151-b8491531f063?q=80&w=2670&auto=format&fit=crop',
    heroImage: 'https://images.unsplash.com/photo-1506157786151-b8491531f063?q=80&w=2670&auto=format&fit=crop',
    images: [],
    stats: [
        { label: 'Genre', value: 'Ambient' },
        { label: 'Duration', value: 'Infinite' }
    ]
  }
];