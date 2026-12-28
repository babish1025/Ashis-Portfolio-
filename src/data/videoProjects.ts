/**
 * VIDEO PROJECTS CONFIGURATION
 * ----------------------------
 * HOW TO ADD YOUR OWN VIDEOS:
 * 1. Place your video file (.mp4 / .webm) inside the matching folder under:
 *      public/videos/content-reels/
 *      public/videos/festival-edits/
 *      public/videos/album-songs/
 *      public/videos/motion-graphics/
 *      public/videos/ai-generation/
 * 2. Place a poster/thumbnail image (.jpg / .webp) inside:
 *      public/thumbnails/
 * 3. Add a new object to the `videoProjects` array below.
 *    Example:
 *    {
 *      id: 'reel-01',
 *      title: 'Neon Nights — Brand Reel',
 *      category: 'Content Reel Edits',
 *      videoUrl: '/videos/content-reels/neon-nights.mp4',
 *      thumbnailUrl: '/thumbnails/neon-nights.jpg',
 *      description: 'Fast-paced vertical & widescreen commercial cut.',
 *      featured: true,
 *    }
 *
 * NOTE: The entries below are temporary demo placeholders. Replace them with
 * your own files in `public/videos/` and `public/thumbnails/`.
 */

export type VideoCategory =
  | 'Content Reel Edits'
  | 'Festival Edits'
  | 'Album Song Edits'
  | 'Motion Graphic Edits'
  | 'AI Video Generation';

export interface VideoCategoryMeta {
  id: string;
  index: string;
  name: VideoCategory;
  folder: string;
  tagline: string;
  previewColor: string;
  storyTitle: string;
  storyText: string;
}

export const VIDEO_CATEGORIES: VideoCategoryMeta[] = [
  {
    id: 'content-reels',
    index: '01',
    name: 'Content Reel Edits',
    folder: 'content-reels',
    tagline: 'High-retention pacing, sound design & rhythmic cuts',
    previewColor: '#D4AF37',
    storyTitle: 'From Concept to Final Cut',
    storyText:
      'Every project begins with understanding the concept. I carefully analyse the idea, develop an engaging script, and research visual references to shape the creative direction. From planning the shots and preparing a clear storyboard to deciding how each scene should be presented, every detail is thoughtfully planned. Once the vision is clear, I bring it to life through cinematography and refine the footage with precise editing, transitions, sound design, and colour grading — delivering a polished final video that matches the original vision.',
  },
  {
    id: 'festival-edits',
    index: '02',
    name: 'Festival Edits',
    folder: 'festival-edits',
    tagline: 'Atmospheric event recaps & cultural storytelling',
    previewColor: '#E5B84B',
    storyTitle: 'From Event Planning to Cinematic Highlights',
    storyText:
      'Every event has its own atmosphere and story. I begin by understanding the event type, venue, theme, and overall setup, including decorations and key visual elements. I plan the essential shots, coordinate with the team, and ensure clear communication so everyone works towards the same vision. With a well-organized shooting plan, I capture the important moments, candid reactions, stage highlights, and details that define the event. Finally, I carefully edit the footage with clean cuts, smooth transitions, engaging pacing, sound design, and cinematic colour grading to deliver a polished event film.',
  },
  {
    id: 'album-songs',
    index: '03',
    name: 'Album Song Edits',
    folder: 'album-songs',
    tagline: 'Music-driven narratives, color grading & visual flow',
    previewColor: '#C59B27',
    storyTitle: 'Turning Music into Visual Stories',
    storyText:
      "Every music video starts with understanding the sound. I analyse the track's genre, lyrics, mood, rhythm, and emotional flow to develop a visual concept that complements the music. Based on the lyrics and musical progression, I create a script and plan the visual sequences. I then research and select suitable footage, cinematic references, and visual elements that bring each lyric to life. During editing, I carefully synchronize visuals with the beats, lyrics, and musical transitions, combining creative storytelling, dynamic pacing, sound design, and cinematic colour grading to deliver an engaging music video that connects with the audience.",
  },
  {
    id: 'motion-graphics',
    index: '04',
    name: 'Motion Graphic Edits',
    folder: 'motion-graphics',
    tagline: 'Kinetic typography, 3D compositing & title sequences',
    previewColor: '#F3D06B',
    storyTitle: 'Bringing Ideas to Life Through Motion & Visual Effects',
    storyText:
      "Every visual begins with an idea. I first understand the concept, purpose, and message to create a suitable visual direction. I explore design references, typography, colours, and graphic elements to build a consistent look. Using tools like After Effects and Blender, I transform static designs into dynamic animations with smooth transitions, 3D elements, visual effects, and creative compositing. Every movement and detail is carefully crafted to maintain visual clarity, add depth, and make the final presentation more engaging and impactful.",
  },
  {
    id: 'ai-generation',
    index: '05',
    name: 'AI Video Generation',
    folder: 'ai-generation',
    tagline: 'Generative cinema, hybrid VFX & experimental visuals',
    previewColor: '#B8922A',
    storyTitle: 'Creating Cinematic Visuals with AI',
    storyText:
      'I turn creative ideas into cinematic visuals using AI-powered video generation. I begin by understanding the concept, product, or creative brief, then develop visual references and detailed prompts to achieve the desired look and storytelling style. Using Google Flow and other AI creative tools, I generate scenes, product visuals, and cinematic sequences that bring ideas to life. I carefully refine the generated footage through shot selection, compositing, editing, sound design, and colour grading to create polished visuals that feel cohesive, engaging, and professionally crafted.',
  },
];

export interface VideoProject {
  id: string;
  title: string;
  category: VideoCategory;
  videoUrl: string;
  thumbnailUrl: string;
  description?: string;
  featured?: boolean;
  duration?: string;
  isDemoPlaceholder?: boolean;
}

/**
 * Add your uploaded video projects here.
 * Leave a category empty to display the built-in professional empty state.
 */
export const videoProjects: VideoProject[] = [
  // 01 — Content Reel Edits
  {
    id: 'reel-face-age',
    title: 'Face Age',
    category: 'Content Reel Edits',
    videoUrl: '/videos/content-reels/face%20age.mp4',
    thumbnailUrl: '',
    description: 'Creative content reel edit.',
    featured: true,
  },
  {
    id: 'reel-space-elevator',
    title: 'Space Elevator',
    category: 'Content Reel Edits',
    videoUrl: '/videos/content-reels/SPACE%20ELEVATOR%20FINAL%20V1.mp4',
    thumbnailUrl: '',
    description: 'VFX & cinematic content reel.',
    featured: true,
  },
  {
    id: 'reel-space-selfie',
    title: 'Space Selfie',
    category: 'Content Reel Edits',
    videoUrl: '/videos/content-reels/space%20selfie.mp4',
    thumbnailUrl: '',
    description: 'Creative visual storytelling reel.',
    featured: false,
  },
  {
    id: 'reel-surface-tracker',
    title: 'Surface Tracker',
    category: 'Content Reel Edits',
    videoUrl: '/videos/content-reels/surface%20tracker.mp4',
    thumbnailUrl: '',
    description: 'Motion tracking & compositing reel.',
    featured: false,
  },
  {
    id: 'reel-05',
    title: 'Content Reel — Cut 05',
    category: 'Content Reel Edits',
    videoUrl: '/videos/content-reels/lv_0_20260630081409.mp4',
    thumbnailUrl: '',
    description: 'Rhythmic vertical reel edit.',
    featured: false,
  },
  {
    id: 'reel-06',
    title: 'Content Reel — Cut 06',
    category: 'Content Reel Edits',
    videoUrl: '/videos/content-reels/lv_0_20260929221330.mp4',
    thumbnailUrl: '',
    description: 'High-retention vertical reel edit.',
    featured: false,
  },

  // 02 — Festival Edits
  {
    id: 'festival-01',
    title: 'Festival Edit 01',
    category: 'Festival Edits',
    videoUrl: '/videos/festival-edits/video_260806_175939.mp4',
    thumbnailUrl: '',
    description: 'Atmospheric festival recap & cultural storytelling.',
    featured: true,
  },
  {
    id: 'festival-02',
    title: 'Festival Edit 02',
    category: 'Festival Edits',
    videoUrl: '/videos/festival-edits/video_261003_102430.mp4',
    thumbnailUrl: '',
    description: 'Festival highlights & cinematic color grade.',
    featured: false,
  },

  // 03 — Album Song Edits
  {
    id: 'album-01',
    title: 'BPS — Album Song Edit',
    category: 'Album Song Edits',
    videoUrl: '/videos/album-songs/bps%20final%20v1.mp4',
    thumbnailUrl: '',
    description: 'Music-driven narrative & visual flow.',
    featured: true,
  },

  // 04 — Motion Graphic Edits
  {
    id: 'motion-01',
    title: 'Motion Graphic Edit 01',
    category: 'Motion Graphic Edits',
    videoUrl: '/videos/motion-graphics/lv_0_20260807182743.mp4',
    thumbnailUrl: '',
    description: 'Kinetic typography & compositing.',
    featured: true,
  },

  // 05 — AI Video Generation
  {
    id: 'ai-01',
    title: 'AI Hybrid Visual 01',
    category: 'AI Video Generation',
    videoUrl: '/videos/ai-generation/video_260827_105813.mp4',
    thumbnailUrl: '',
    description: 'Generative cinema & experimental visuals.',
    featured: true,
  },
];

/**
 * FEATURED SHOWREEL CONFIGURATION
 * Place your main showreel video at `public/videos/showreel.mp4`
 * and poster at `public/thumbnails/showreel-poster.jpg`.
 */
export const showreelConfig = {
  title: 'ASHIS — 2026 Director & Editor Showreel',
  subtitle: 'A curated montage of cinematography, rhythm, VFX, and color.',
  videoUrl: '/videos/showreel.mp4',
  posterUrl: '/thumbnails/showreel-poster.jpg',
};
