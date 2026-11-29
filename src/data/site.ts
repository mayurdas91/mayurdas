// Everything factual on the site lives here, so it can be checked against the resume in one place.

export const profile = {
  name: 'Mayur Das',
  role: 'SEO Content Strategist & Conversion Copywriter',
  location: 'New Delhi, India',
  email: 'mayur.das91@gmail.com',
  linkedin: 'https://www.linkedin.com/in/touchofmedas/',
  studio: { name: 'Studio Ra Hu', url: 'https://studio-ra-hu.vercel.app/' },
  description:
    'Content strategist and conversion copywriter with 10+ years of experience in SEO, SaaS content, website copywriting and content marketing. Explore my work and case studies.',
  url: 'https://mayurdas.vercel.app',
  // Other places that publish Mayur's work under his name (used for schema sameAs)
  profiles: ['https://www.linkedin.com/in/touchofmedas/', 'https://www.ilovefreesoftware.com/author/mayur_ilfs'],
};

export const mailto = `mailto:${profile.email}?subject=${encodeURIComponent('Project enquiry')}`;

// Every "Start a project" / "Let's talk" button goes to the contact form on the home page.
export const contactHref = '/#contact';
export const contactForm = { accessKey: '06fa9171-f2aa-4032-a78f-e2858fab7919' };

export const stats = [
  { value: 10, suffix: '+', label: 'Years writing for brands' },
  { value: 120, suffix: '+', label: 'Projects delivered' },
  { value: 20, suffix: '+', label: 'Points of domain authority gained for one tech brand' },
  { value: 2000, suffix: '+', label: 'Newsletter subscribers won in a single day' },
];

export const services = [
  {
    id: 'strategy',
    proof: { label: 'The Custom Craft case study', href: '/work/the-custom-craft/' },
    title: 'Data-driven content strategy',
    body: 'Roadmaps built on keyword research, competitor gaps and your own analytics, so every piece has a job in the funnel, from first search to signed deal.',
    tags: ['Content roadmaps', 'Topical authority', 'TOFU · MOFU · BOFU'],
  },
  {
    id: 'seo',
    proof: { label: 'SEO results at Cyntra: +20 domain authority', href: '/about/#experience' },
    title: 'SEO that compounds',
    body: 'On-page, technical and link-building work that turns your website into an asset that keeps earning traffic long after the campaign ends.',
    tags: ['On-page & technical SEO', 'SERP analysis', 'Link building'],
  },
  {
    id: 'copy',
    proof: { label: 'Website copy samples', href: '/samples/#web' },
    title: 'Sales & conversion copy',
    body: 'Landing pages, product pages, ads and emails written to move a reader to act. Clear promise, real proof, one next step.',
    tags: ['Landing pages', 'Ad copy', 'Email & newsletters'],
  },
  {
    id: 'story',
    proof: { label: 'Kaeppra case study', href: '/work/kaeppra/' },
    title: 'Brand voice & storytelling',
    body: 'A name, a voice and a story people repeat. I have named brands, set their tone, and kept it consistent across digital, print and the shop sign.',
    tags: ['Naming', 'Brand voice', 'Thought leadership'],
  },
  {
    id: 'ux',
    proof: { label: 'UX writing for Business Roam', href: '/about/#experience' },
    title: 'UX writing & product communication',
    body: 'Interfaces, onboarding and help content that make complex products feel simple, tested with real users before they ship.',
    tags: ['UX writing', 'Whitepapers', 'Case studies'],
  },
  {
    id: 'social',
    proof: { label: 'Social media samples', href: '/samples/#social' },
    title: 'Social media strategy',
    body: 'Platform-native copy and campaign calendars for LinkedIn, Instagram and Facebook that sound like you and give people a reason to stop scrolling.',
    tags: ['Campaigns', 'Editorial calendars', 'Platform copy'],
  },
  {
    id: 'data',
    proof: { label: 'Kaeppra inventory dashboard', href: '/work/kaeppra/' },
    title: 'Analytics, dashboards & reporting',
    body: 'From raw spreadsheets to a dashboard that shows where your money works and where it is stuck. Data cleaning, visualisation and plain-English reports.',
    tags: ['Data preprocessing', 'Dashboards', 'Performance reporting'],
  },
  {
    id: 'ai',
    proof: { label: 'AI-assisted workflows at Cyntra', href: '/about/#experience' },
    title: 'AI-powered content workflows',
    body: 'Custom GPTs, prompt systems and editorial workflows with Claude and ChatGPT that speed up research and production without losing a human voice.',
    tags: ['Prompt engineering', 'Custom GPTs', 'Workflow automation'],
  },
];

export const experience = [
  {
    role: 'Founder',
    org: 'Studio Ra Hu',
    place: 'New Delhi',
    period: 'Now',
    points: [
      'Building a digital marketing studio that brings strategy, creative and technology under one roof for growing brands.',
    ],
    link: 'https://studio-ra-hu.vercel.app/',
  },
  {
    role: 'Freelance Content Strategist & Analytics Consultant',
    org: 'Self-employed',
    place: 'Delhi',
    period: 'May 2024 – Present',
    points: [
      'Produced SEO-optimised technical blogs and content strategy for a 3D printing business, enabling its website launch within one week.',
      'Managed inventory reporting and pricing analysis for 500+ B2B garment products, alongside brand identity and print marketing for offline campaigns.',
      'Created internal print newsletters for a healthcare organisation, improving communication across its stakeholders and medical personnel.',
    ],
  },
  {
    role: 'Senior Content Writer',
    org: 'Cyntra Techlabs',
    place: 'Noida',
    period: 'Jun 2023 – May 2024',
    points: [
      'Raised domain authority by 20+ points with an SEO-led content roadmap, which brought a 30% increase in footfall.',
      'Led an email newsletter campaign that acquired 2,000+ subscribers in a single day.',
      'Directed whitepapers, case studies, UX writing and product communication, using AI-assisted editorial workflows with Claude and ChatGPT.',
      'Nurtured top-of-funnel audiences into mid-funnel prospects with targeted campaigns.',
    ],
  },
  {
    role: 'Freelance Content Strategist',
    org: 'Self-employed',
    place: 'Delhi',
    period: 'Nov 2022 – Jun 2023',
    points: [
      'Wrote SEO content on technical and niche topics that helped a 3D printing business meet Google AdSense quality standards and win approval.',
      'Created graphic design assets for content and promotions across client projects.',
    ],
  },
  {
    role: 'Senior Copywriter',
    org: "Let's Build Brands Media",
    place: 'Delhi',
    period: 'Aug 2022 – Nov 2022',
    points: [
      'Crafted 100+ platform-specific social copies and executed 30+ campaigns across luxury jewellery, tech, education, furniture and lifestyle brands.',
    ],
  },
  {
    role: 'Senior Content Writer',
    org: 'Business Roam Inc.',
    place: 'Toronto (remote)',
    period: 'Jul 2020 – Mar 2022',
    points: [
      'Wrote SEO and conversion content for 10+ web pages and marketing assets of a B2B travel and expense SaaS platform.',
      'Supported UX writing, functional testing and usability validation for the web application.',
    ],
  },
  {
    role: 'Senior Content Writer',
    org: 'Softwill Infotech',
    place: 'Delhi',
    period: 'Mar 2019 – Mar 2020',
    points: [
      'Drove SEO content strategy for tech and edtech platforms, from keyword research to competitor analysis.',
    ],
  },
  {
    role: 'Content Writer',
    org: 'aReputation Inc. & Inklik Inc. (ILoveFreeSoftware)',
    place: 'Delhi',
    period: 'Dec 2015 – Jan 2019',
    points: [
      'Wrote online reputation content for 20+ clients and published across CMSs for tech, healthcare and consumer brands.',
    ],
  },
];

export const sectors = ['SaaS', 'Fintech', 'Edtech', 'Healthcare', '3D printing', 'Travel tech', 'Retail', 'Luxury jewellery', 'Furniture', 'Lifestyle', 'Consumer tech'];

export const skills = [
  'Content Strategy', 'SEO', 'Sales Copywriting', 'Thought Leadership', 'Full-Funnel Marketing', 'AI Prompt Engineering',
  'UX Writing', 'Brand Storytelling', 'Ad Copywriting', 'Email Marketing', 'Social Media Strategy', 'A/B Testing',
  'Audience Research', 'Editorial Calendars', 'Performance Analytics', 'Content Operations', 'Creative Writing', 'Editing & Proofreading',
];

export const tools = [
  { group: 'SEO & analytics', items: ['SEMrush', 'Ahrefs', 'Google Analytics 4', 'Search Console'] },
  { group: 'AI & automation', items: ['Claude', 'ChatGPT', 'Gemini', 'DeepSeek', 'Midjourney', 'Leonardo AI', 'Custom GPTs'] },
  { group: 'CMS & publishing', items: ['WordPress', 'HubSpot', 'Mailchimp', 'Hootsuite', 'Odoo', 'Hostinger'] },
  { group: 'Create & analyse', items: ['Photoshop', 'Lightroom', 'Premiere Pro', 'Canva', 'Advanced Excel', 'HTML/CSS'] },
];

export const education = [
  { title: 'MBA, Artificial Intelligence & Machine Learning', place: 'Dr. D.Y. Patil Vidyapeeth, Pune', note: 'A+ grade' },
  { title: 'B.Tech, Computer Science & Engineering', place: 'HMR Institute / GGSIPU, Delhi', note: 'First division' },
];

export const certifications = ['The Complete SEO Training (Udemy)', 'Microsoft Excel: Beginner to Advanced (Udemy)', 'Agile Fundamentals (Udemy)'];

// Free photos from Unsplash (Unsplash License), loaded from Unsplash's CDN with credit.
const u = (id: string, w = 1600) => `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${w}&q=75`;
export const photos = {
  desk: { src: u('photo-1743385779534-f53c018c21f5'), alt: 'Notebook, pen, headphones and coffee on a wooden desk', by: 'Kelly Sikkema', link: 'https://unsplash.com/photos/wl2qQ2JHMXA' },
  typewriter: { src: u('photo-1587016077673-ce14de72ec31'), alt: 'Close-up of a vintage typewriter', by: 'Markus Spiske', link: 'https://unsplash.com/photos/3j0asuIdULY' },
  analytics: { src: u('photo-1686061594183-8c864f508b00'), alt: 'An analytics dashboard on a computer screen', by: '1981 Digital', link: 'https://unsplash.com/photos/oMe_FjZnHGU' },
  delhi: { src: u('photo-1596601133894-f5acb46b3732'), alt: 'India Gate in New Delhi at night', by: 'Rachit Chaudhary', link: 'https://unsplash.com/photos/4TPjD2ic3qI' },
  coffee: { src: u('photo-1643148636637-58b3eb95cdad'), alt: 'A cup of coffee beside an open notebook', by: 'Priscilla Du Preez', link: 'https://unsplash.com/photos/CeW--PHwpGc' },
};
