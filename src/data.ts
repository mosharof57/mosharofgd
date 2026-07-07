import designerProfile from './assets/images/Mosharof.png';
import project1Img from './assets/images/Logo 1.jpg';
import project2Img from './assets/images/b8d179b52162a07ea8c62b2b5a68fb6f.jpg';
import project3Img from './assets/images/Chitrochaya.jpg';
import project4Img from './assets/images/19f72279d60b5ea404f8d30969419cd0.jpg';
import project5Img from './assets/images/d6854c0ec563d62847f9b610c.jpg';
import project6Img from './assets/images/packaging_project_1783097173435.jpg';
import project7Img from './assets/images/425dfa8de10fc7a4f7313938b9891ee1.jpg';
import project8Img from './assets/images/93c1df7cfacf513acf61b1b95cb9.jpg';
import project9Img from './assets/images/b38c38aa7fd43ed15e47141ad8d08256.jpg';

import { Project, Service, Skill, TimelineItem, Testimonial, Certification } from './types';

export const PERSONAL_INFO = {
  name: "Mosharof Hossain",
  role: "Creative Graphic Designer",
  typingRoles: [
    "Logo Designer",
    "Brand Identity Expert",
    "Social Media Designer",
    "Print Design Specialist"
  ],
  description: "I create clean, modern, and impactful visual designs that help businesses build strong brands and connect with their audiences.",
  profileImage: designerProfile,
  cvUrl: "/cv.pdf", // Local PDF path in the public directory
  socials: {
    behance: "https://behance.net",
    dribbble: "https://dribbble.com",
    linkedin: "https://www.linkedin.com/in/mr-mosharof-hossain",
    facebook: "https://www.facebook.com/mister.mosharof.hossain",
    instagram: "https://www.instagram.com/mr.mosharof.hossain",
    x: "https://x.com/me.mosharof.hossain",
    whatsapp: "https://wa.me/8801925076358",
    email: "mailto:mosharofhossain121523@gmail.com"
  },
  stats: [
    { value: "13+", label: "Projects Completed" },
    { value: "11+", label: "Happy Clients" },
    { value: "4+", label: "Years Experience" },
    { value: "100%", label: "Client Satisfaction" }
  ],
  contact: {
    phone: "(+880) 1925076358",
    email: "mosharofhossain121523@gmail.com",
    location: "Uttara, Sector #10, Dhaka-1230, Bangladesh",
    mapQuery: "Uttara, Sector #10, Dhaka-1230, Bangladesh"
  }
};

export const SERVICES: Service[] = [
  {
    id: "s1",
    title: "Logo Design",
    description: "Crafting unique, memorable, and professional logos that reflect your brand identity and leave a lasting impression.",
    features: ["Custom Logo Concepts", "Vector Source Files", "Logo Variations", "High-Resolution Files"]
  },
  {
    id: "s2",
    title: "Brand Identity",
    description: "Building cohesive visual identities that ensure consistency across every touchpoint of your brand.",
    features: ["Brand Style Guide", "Color Palette", "Typography Selection", "Brand Assets"]
  },
  {
    id: "s3",
    title: "Social Media Design",
    description: "Creating eye-catching social media graphics that increase engagement and strengthen your online presence.",
    features: ["Instagram Posts & Stories", "Facebook & LinkedIn Banners", "Promotional Graphics", "Editable Templates"]
  },
  {
    id: "s4",
    title: "Print Design",
    description: "Designing professional print materials that effectively communicate your message and enhance your brand image.",
    features: ["Business Stationery", "Posters & Flyers", "Brochures", "Print-Ready Files"]
  },
  {
    id: "s5",
    title: "Banner Design",
    description: "Designing impactful digital and print banners that capture attention and promote your business effectively.",
    features: ["Web Banners", "Event Banners", "Roll-Up Banners", "High-Resolution Output"]
  },
  {
    id: "s6",
    title: "Flyer & Brochure Design",
    description: "Creating clean and informative flyers and brochures that present your business with clarity and professionalism.",
    features: ["Bi-Fold & Tri-Fold Brochures", "Corporate Flyers", "Product Catalogs", "Print-Ready Layouts"]
  },
  {
    id: "s7",
    title: "Packaging Design",
    description: "Designing attractive and functional product packaging that enhances brand recognition and customer experience.",
    features: ["Product Labels", "Box Packaging", "Bottle & Pouch Designs", "Mockup Presentation"]
  },
  {
    id: "s8",
    title: "YouTube Thumbnail Design",
    description: "Designing high-converting thumbnails that grab attention and improve click-through rates.",
    features: ["Bold Typography", "Eye-Catching Layouts", "Custom Image Editing", "YouTube-Optimized Size"]
  },
  {
    id: "s9",
    title: "Photo Editing",
    description: "Providing professional photo editing and retouching services to enhance image quality and visual appeal.",
    features: ["Background Removal", "Color Correction", "Skin Retouching", "Image Enhancement"]
  }
];

export const SKILLS: Skill[] = [
  // Creative Software Suite
  { name: "Adobe Illustrator", percentage: 95, level: "Expert", category: "software" },
  { name: "Adobe Photoshop", percentage: 94, level: "Expert", category: "software" },
  { name: "AutoCAD", percentage: 95, level: "Expert", category: "software" },
  { name: "Canva", percentage: 85, level: "Advanced", category: "software" },
  { name: "Figma", percentage: 75, level: "Intermediate", category: "software" },
  { name: "Adobe InDesign", percentage: 80, level: "Advanced", category: "software" },
  { name: "Microsoft Word", percentage: 95, level: "Expert", category: "software" },
  { name: "Microsoft Excel", percentage: 93, level: "Expert", category: "software" },
  { name: "Microsoft PowerPoint", percentage: 95, level: "Expert", category: "software" },

  // Design Craft & Strategy
  { name: "Brand Identity Design", percentage: 95, level: "Expert", category: "conceptual" },
  { name: "Logo Design", percentage: 95, level: "Expert", category: "conceptual" },
  { name: "Typography", percentage: 93, level: "Expert", category: "conceptual" },
  { name: "Color Theory", percentage: 92, level: "Expert", category: "conceptual" },
  { name: "Layout & Composition", percentage: 94, level: "Expert", category: "conceptual" },
  { name: "Visual Communication", percentage: 93, level: "Expert", category: "conceptual" },
  { name: "Design Thinking", percentage: 90, level: "Expert", category: "conceptual" },
  { name: "Creative Strategy", percentage: 91, level: "Expert", category: "conceptual" }
];

export const TIMELINE: TimelineItem[] = [
  {
    id: "t1",
    period: "2024 – Present",
    title: "Freelance Graphic Designer",
    organization: "Hossain Creative Studio",
    description: "Crafting modern branding systems, packaging blueprints, and social visual suites for 30+ international clients. Led the rebranding of three tech startups and delivered custom visual kits with a 100% satisfaction rating.",
    type: "experience"
  },
  {
    id: "t2",
    period: "2022 – 2024",
    title: "Creative Designer",
    organization: "Vanguard Media Lab",
    description: "Collaborated with marketing and copywriting teams to create high-performing advertising concepts, printed guides, event posters, and interactive web layouts. Oversaw print production quality and asset optimization.",
    type: "experience"
  },
  {
    id: "t3",
    period: "2019 – 2022",
    title: "Bachelor Degree in Graphic Design",
    organization: "Academy of Fine Arts",
    description: "Deep academic dive into core layout grids, history of typography, color psychology, package structures, art history, and print technologies. Graduated with honors.",
    type: "education"
  },
  {
    id: "t4",
    period: "2017 – 2019",
    title: "Diploma in Visual Arts & Typography",
    organization: "Design Academy of San Francisco",
    description: "Studied foundational graphic arts, layouts, color psychology, hand lettering, and essential publication design.",
    type: "education"
  }
];

export const CERTIFICATIONS: Certification[] = [
  {
    id: "c1",
    title: "Advanced Graphic Design Certification",
    issuer: "Global Design Alliance",
    period: "2022",
    description: "Rigorous industry-accredited program focusing on commercial branding strategy, sustainable packaging design, and advanced Adobe Creative Suite operations."
  },
  {
    id: "c2",
    title: "UI/UX Design Specialist Certification",
    issuer: "Interaction Design Foundation",
    period: "2023",
    description: "Advanced certification covering modern user research, wireframing, high-fidelity UI design prototyping, and usability testing."
  },
  {
    id: "c3",
    title: "Adobe Certified Professional in Visual Design",
    issuer: "Adobe Systems",
    period: "2021",
    description: "Official industry certification validating advanced mastery of Photoshop, Illustrator, and digital layout best practices."
  },
  {
    id: "c4",
    title: "Brand Strategy & Identity Specialist",
    issuer: "Design Business Association",
    period: "2024",
    description: "Professional training program centered on design management, brand positioning, audience profiling, and competitive visual strategy."
  }
];

export const PROJECTS: Project[] = [
  {
    id: "p1",
    title: "Logo Design",
    category: "Logo",
    projectType: "Personal Project",
    tools: "Adobe Illustrator",
    description: "Designed clean, modern, and memorable logo concepts focused on brand identity, simplicity, and versatility.",
    imageUrl: project1Img,
    liveUrl: "https://drive.google.com/drive/folders/1d5qc-b8zMJvlmasuK4OQfcka1ybnpK4n?usp=sharing",
    behanceUrl: "https://behance.net"
  },
  {
    id: "p2",
    title: "Brand Identity Design",
    category: "Branding",
    projectType: "Concept Project",
    tools: "Adobe Illustrator, Photoshop",
    description: "Developed a complete visual identity for a fictional brand, including logo, color palette, typography, and branded marketing assets to ensure a consistent and professional brand presence.",
    imageUrl: project2Img,
    liveUrl: "https://drive.google.com/drive/folders/1d5qc-b8zMJvlmasuK4OQfcka1ybnpK4n?usp=sharing",
    behanceUrl: "https://behance.net"
  },
  {
    id: "p3",
    title: "Vector Tracing (Path Tracing)",
    category: "Vector Tracing",
    projectType: "Practice Project",
    tools: "Adobe Illustrator",
    description: "Converted raster images into clean, scalable vector artwork using precise path tracing techniques.",
    imageUrl: project3Img,
    liveUrl: "https://drive.google.com/drive/folders/1d5qc-b8zMJvlmasuK4OQfcka1ybnpK4n?usp=sharing",
    behanceUrl: "https://behance.net"
  },
  {
    id: "p4",
    title: "Print Design",
    category: "Print",
    projectType: "Personal Project",
    tools: "Adobe Photoshop, Illustrator",
    description: "Created professional print materials including flyers, brochures, business cards, and posters with print-ready layouts.",
    imageUrl: project4Img,
    liveUrl: "https://drive.google.com/drive/folders/1d5qc-b8zMJvlmasuK4OQfcka1ybnpK4n?usp=sharing",
    behanceUrl: "https://behance.net"
  },
  {
    id: "p5",
    title: "Banner Design",
    category: "Banner",
    projectType: "Concept Project",
    tools: "Adobe Photoshop",
    description: "Designed promotional web and social media banners with strong visual hierarchy and brand consistency.",
    imageUrl: project5Img,
    liveUrl: "https://drive.google.com/drive/folders/1d5qc-b8zMJvlmasuK4OQfcka1ybnpK4n?usp=sharing",
    behanceUrl: "https://behance.net"
  },
  {
    id: "p6",
    title: "Packaging Design",
    category: "Packaging",
    projectType: "Concept Project",
    tools: "Adobe Illustrator, Photoshop",
    description: "Designed creative product packaging concepts with a focus on branding, functionality, and visual appeal.",
    imageUrl: project6Img,
    liveUrl: "https://drive.google.com/drive/folders/1d5qc-b8zMJvlmasuK4OQfcka1ybnpK4n?usp=sharing",
    behanceUrl: "https://behance.net"
  },
  {
    id: "p7",
    title: "YouTube Thumbnail Design",
    category: "Thumbnail",
    projectType: "Personal Project",
    tools: "Adobe Photoshop",
    description: "Created eye-catching thumbnails with bold typography and engaging compositions to improve click-through rates.",
    imageUrl: project7Img,
    liveUrl: "https://drive.google.com/drive/folders/1d5qc-b8zMJvlmasuK4OQfcka1ybnpK4n?usp=sharing",
    behanceUrl: "https://behance.net"
  },
  {
    id: "p8",
    title: "T-Shirt Design",
    category: "T-Shirt",
    projectType: "Personal Project",
    tools: "Adobe Illustrator, Photoshop",
    description: "Designed custom t-shirt graphics combining typography, illustrations, and modern apparel design trends.",
    imageUrl: project8Img,
    liveUrl: "https://drive.google.com/drive/folders/1d5qc-b8zMJvlmasuK4OQfcka1ybnpK4n?usp=sharing",
    behanceUrl: "https://behance.net"
  },
  {
    id: "p9",
    title: "Photo Editing",
    category: "Photo Editing",
    projectType: "Practice Project",
    tools: "Adobe Photoshop",
    description: "Performed professional photo editing, retouching, background removal, color correction, and image enhancement.",
    imageUrl: project9Img,
    liveUrl: "https://drive.google.com/drive/folders/1d5qc-b8zMJvlmasuK4OQfcka1ybnpK4n?usp=sharing",
    behanceUrl: "https://behance.net"
  }
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: "t1",
    name: "Eleanor Vance",
    role: "CEO, Aurora Tech Labs",
    avatarUrl: "https://picsum.photos/seed/eleanor/100/100",
    quote: "Mosharof is an absolute visionary. He completely overhauled our brand identity, translating our complex tech stack into a clean, geometric visual universe. The response from investors and customers has been outstanding!",
    rating: 5
  },
  {
    id: "t2",
    name: "Marcus Thorne",
    role: "Marketing Director, Thera Botanicals",
    avatarUrl: "https://picsum.photos/seed/marcus/100/100",
    quote: "Working with Mosharof was seamless. His sustainable skincare packaging designs look extremely luxurious and premium on retail shelves. His attention to detail on the print die-lines saved us tons of production time.",
    rating: 5
  },
  {
    id: "t3",
    name: "Sienna Miller",
    role: "Creative Director, Altus Fashion",
    avatarUrl: "https://picsum.photos/seed/sienna/100/100",
    quote: "Mosharof has a stellar command of Swiss grids and typography contrast. He crafted digital carousels and print flyers that elevated our campaign aesthetics. Fast communication, professional deliveries, and impeccable craft.",
    rating: 5
  }
];
