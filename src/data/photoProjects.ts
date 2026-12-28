/**
 * PHOTO PROJECTS CONFIGURATION
 * ----------------------------
 * HOW TO ADD YOUR OWN PHOTOGRAPHS:
 * 1. Place your image file (.jpg / .webp / .png) inside the matching folder under:
 *      public/photos/events/
 *      public/photos/portraits/
 *      public/photos/maternity/
 *      public/photos/wildlife/
 *      public/photos/architecture/
 * 2. Add a new object to the `photoProjects` array below.
 *    Example:
 *    {
 *      id: 'portrait-01',
 *      title: 'Studio Chiaroscuro',
 *      category: 'Portrait Photography',
 *      imageUrl: '/photos/portraits/studio-chiaroscuro.webp',
 *      description: 'Shot on Sony ZV-E10, 50mm f/1.8.',
 *      featured: true,
 *    }
 *
 * NOTE: The entries below are temporary demo placeholders. Replace them with
 * your own photographs in `public/photos/`.
 */

export type PhotoCategory =
  | 'Event Photography'
  | 'Portrait Photography'
  | 'Maternity Photography'
  | 'Wildlife Photography'
  | 'Architecture Photography';

export interface PhotoCategoryMeta {
  id: string;
  index: string;
  name: PhotoCategory;
  folder: string;
  tagline: string;
  storyTitle: string;
  storyText: string;
}

export const PHOTO_CATEGORIES: PhotoCategoryMeta[] = [
  {
    id: 'events',
    index: '01',
    name: 'Event Photography',
    folder: 'events',
    tagline: 'Candid energy, stage lighting & decisive moments',
    storyTitle: 'How I Shoot & Edit Event Photography',
    storyText:
      'I work unobtrusively with fast shutter speeds and natural available light on the Sony ZV-E10 to freeze genuine expressions, then balance highlights and skin tones in Lightroom for a clean, editorial finish.',
  },
  {
    id: 'portraits',
    index: '02',
    name: 'Portrait Photography',
    folder: 'portraits',
    tagline: 'Editorial character studies & sculptural light',
    storyTitle: 'How I Shoot & Edit Portraits',
    storyText:
      'Great portraits are built on trust and directional light. I shape shadows to bring out character, shoot with shallow depth of field, and retouch subtly in Photoshop & Lightroom while preserving natural skin texture.',
  },
  {
    id: 'maternity',
    index: '03',
    name: 'Maternity Photography',
    folder: 'maternity',
    tagline: 'Intimate, warm & timeless family storytelling',
    storyTitle: 'How I Shoot & Edit Maternity Sessions',
    storyText:
      'I favor golden-hour warmth, gentle posing, and soft framing to create timeless, emotional photographs—finished with warm, organic color grading.',
  },
  {
    id: 'wildlife',
    index: '04',
    name: 'Wildlife Photography',
    folder: 'wildlife',
    tagline: 'Patience, natural habitats & raw detail',
    storyTitle: 'How I Shoot & Edit Wildlife',
    storyText:
      'Wildlife demands patience and respect for the subject’s space. I focus on eye-level framing, crisp feather/fur detail, and natural contrast that keeps the environment authentic.',
  },
  {
    id: 'architecture',
    index: '05',
    name: 'Architecture Photography',
    folder: 'architecture',
    tagline: 'Geometry, shadow play & spatial perspective',
    storyTitle: 'How I Shoot & Edit Architecture',
    storyText:
      'I look for strong leading lines, symmetry, and dramatic shadow play, correcting vertical perspective and refining tonal contrast so the structure feels monumental.',
  },
];

export interface PhotoProject {
  id: string;
  title: string;
  category: PhotoCategory;
  imageUrl: string;
  description?: string;
  featured?: boolean;
  aspectRatio?: 'portrait' | 'landscape' | 'square';
  isDemoPlaceholder?: boolean;
}

export const photoProjects: PhotoProject[] = [
  // 01 — Event Photography
  { id: 'event-01', title: 'Event Frame 01', category: 'Event Photography', imageUrl: '/photos/events/DSC00415%20(1).jpg', featured: true },
  { id: 'event-02', title: 'Event Frame 02', category: 'Event Photography', imageUrl: '/photos/events/DSC00919.jpg' },
  { id: 'event-03', title: 'Event Frame 03', category: 'Event Photography', imageUrl: '/photos/events/file_00000000d4087208a919945165355b1c.jpg' },

  // 02 — Portrait Photography
  { id: 'portrait-01', title: 'Portrait Study 01', category: 'Portrait Photography', imageUrl: '/photos/portraits/DSC00826.jpg', featured: true },
  { id: 'portrait-02', title: 'Portrait Study 02', category: 'Portrait Photography', imageUrl: '/photos/portraits/DSC00828%20(1).jpg' },
  { id: 'portrait-03', title: 'Portrait Study 03', category: 'Portrait Photography', imageUrl: '/photos/portraits/DSC00831.jpg' },
  { id: 'portrait-04', title: 'Portrait Study 04', category: 'Portrait Photography', imageUrl: '/photos/portraits/DSC00832.jpg' },
  { id: 'portrait-05', title: 'Portrait Study 05', category: 'Portrait Photography', imageUrl: '/photos/portraits/DSC00833.jpg' },
  { id: 'portrait-06', title: 'Portrait Study 06', category: 'Portrait Photography', imageUrl: '/photos/portraits/DSC01084%20(1).jpg' },
  { id: 'portrait-07', title: 'Portrait Study 07', category: 'Portrait Photography', imageUrl: '/photos/portraits/DSC01090%20(1).jpg' },
  { id: 'portrait-08', title: 'Portrait Study 08', category: 'Portrait Photography', imageUrl: '/photos/portraits/DSC01093.jpg' },
  { id: 'portrait-09', title: 'Portrait Study 09', category: 'Portrait Photography', imageUrl: '/photos/portraits/DSC01270.jpg' },
  { id: 'portrait-10', title: 'Portrait Study 10', category: 'Portrait Photography', imageUrl: '/photos/portraits/DSC01274.jpg' },
  { id: 'portrait-11', title: 'Portrait Study 11', category: 'Portrait Photography', imageUrl: '/photos/portraits/DSC01656.jpg' },
  { id: 'portrait-12', title: 'Portrait Study 12', category: 'Portrait Photography', imageUrl: '/photos/portraits/DSC01926.jpg' },
  { id: 'portrait-13', title: 'Portrait Study 13', category: 'Portrait Photography', imageUrl: '/photos/portraits/DSC01943.jpg' },

  // 03 — Maternity Photography
  { id: 'maternity-01', title: 'Maternity 01', category: 'Maternity Photography', imageUrl: '/photos/maternity/DSC01610.jpg', featured: true },
  { id: 'maternity-02', title: 'Maternity 02', category: 'Maternity Photography', imageUrl: '/photos/maternity/DSC01618.jpg' },
  { id: 'maternity-03', title: 'Maternity 03', category: 'Maternity Photography', imageUrl: '/photos/maternity/DSC01622.jpg' },
  { id: 'maternity-04', title: 'Maternity 04', category: 'Maternity Photography', imageUrl: '/photos/maternity/DSC01629.jpg' },
  { id: 'maternity-05', title: 'Maternity 05', category: 'Maternity Photography', imageUrl: '/photos/maternity/DSC01630%20(1).jpg' },
  { id: 'maternity-06', title: 'Maternity 06', category: 'Maternity Photography', imageUrl: '/photos/maternity/DSC01638.jpg' },
  { id: 'maternity-07', title: 'Maternity 07', category: 'Maternity Photography', imageUrl: '/photos/maternity/retouch_2026080406070528.jpg' },

  // 04 — Wildlife Photography
  { id: 'wildlife-01', title: 'Wildlife 01', category: 'Wildlife Photography', imageUrl: '/photos/wildlife/DSC00804.jpg', featured: true },
  { id: 'wildlife-02', title: 'Wildlife 02', category: 'Wildlife Photography', imageUrl: '/photos/wildlife/DSC00815.jpg' },
  { id: 'wildlife-03', title: 'Wildlife 03', category: 'Wildlife Photography', imageUrl: '/photos/wildlife/DSC01299.jpg' },
  { id: 'wildlife-04', title: 'Wildlife 04', category: 'Wildlife Photography', imageUrl: '/photos/wildlife/DSC01643%20(1).jpg' },
  { id: 'wildlife-05', title: 'Wildlife 05', category: 'Wildlife Photography', imageUrl: '/photos/wildlife/file_00000000443481faa3ded7e13c92a760.jpg' },
  { id: 'wildlife-06', title: 'Wildlife 06', category: 'Wildlife Photography', imageUrl: '/photos/wildlife/DSC02079%20(1).jpg.jpeg' },

  // 05 — Architecture Photography
  { id: 'arch-01', title: 'Architecture 01', category: 'Architecture Photography', imageUrl: '/photos/architecture/DSC00903.jpg', featured: true },
  { id: 'arch-02', title: 'Architecture 02', category: 'Architecture Photography', imageUrl: '/photos/architecture/DSC00918.jpg' },
  { id: 'arch-03', title: 'Architecture 03', category: 'Architecture Photography', imageUrl: '/photos/architecture/DSC00971.jpg' },
  { id: 'arch-04', title: 'Architecture 04', category: 'Architecture Photography', imageUrl: '/photos/architecture/DSC00972.jpg' },
  { id: 'arch-05', title: 'Architecture 05', category: 'Architecture Photography', imageUrl: '/photos/architecture/DSC00973%20(1).jpg' },
  { id: 'arch-06', title: 'Architecture 06', category: 'Architecture Photography', imageUrl: '/photos/architecture/DSC00975%20(1).jpg' },
  { id: 'arch-07', title: 'Architecture 07', category: 'Architecture Photography', imageUrl: '/photos/architecture/DSC00977.jpg' },
  { id: 'arch-08', title: 'Architecture 08', category: 'Architecture Photography', imageUrl: '/photos/architecture/DSC00979.jpg' },
  { id: 'arch-09', title: 'Architecture 09', category: 'Architecture Photography', imageUrl: '/photos/architecture/DSC00980.jpg' },
];
