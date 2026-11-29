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
    title: 'Data-driven content strategy',
    body: 'Roadmaps built on keyword research, competitor gaps and your own analytics, so every piece has a job in the funnel, from first search to signed deal.',
    tags: ['Content roadmaps', 'Topical authority', 'TOFU · MOFU · BOFU'],
  },
  {
    id: 'seo',
    title: 'SEO that compounds',
    body: 'On-page, technical and link-building work that turns your website into an asset that keeps earning traffic long after the campaign ends.',
    tags: ['On-page & technical SEO', 'SERP analysis', 'Link building'],
  },
  {
    id: 'copy',
    title: 'Sales & conversion copy',
    body: 'Landing pages, product pages, ads and emails written to move a reader to act. Clear promise, real proof, one next step.',
    tags: ['Landing pages', 'Ad copy', 'Email & newsletters'],
  },
  {
    id: 'story',
    title: 'Brand voice & storytelling',
    body: 'A name, a voice and a story people repeat. I have named brands, set their tone, and kept it consistent across digital, print and the shop sign.',
    tags: ['Naming', 'Brand voice', 'Thought leadership'],
  },
  {
    id: 'ux',
    title: 'UX writing & product communication',
    body: 'Interfaces, onboarding and help content that make complex products feel simple, tested with real users before they ship.',
    tags: ['UX writing', 'Whitepapers', 'Case studies'],
  },
  {
    id: 'social',
    title: 'Social media strategy',
    body: 'Platform-native copy and campaign calendars for LinkedIn, Instagram and Facebook that sound like you and give people a reason to stop scrolling.',
    tags: ['Campaigns', 'Editorial calendars', 'Platform copy'],
  },
  {
    id: 'data',
    title: 'Analytics, dashboards & reporting',
    body: 'From raw spreadsheets to a dashboard that shows where your money works and where it is stuck. Data cleaning, visualisation and plain-English reports.',
    tags: ['Data preprocessing', 'Dashboards', 'Performance reporting'],
  },
  {
    id: 'ai',
    title: 'AI-powered content workflows',
    body: 'Custom GPTs, prompt systems and editorial workflows with Claude and ChatGPT that speed up research and production without losing a human voice.',
    tags: ['Prompt engineering', 'Custom GPTs', 'Workflow automation'],
  },
];

// The services page groups the services above and goes deeper on each one.
// Every "result" line is a fact from the resume or a case study. Do not add numbers that aren't there.
type Proof = { label: string; href: string };
export const serviceCategories: {
  id: string; name: string; title: string; intro: string; services: string[];
}[] = [
  {
    id: 'found', name: 'Search & strategy', title: 'Get found',
    intro: 'For a good business with a website that the right people never reach.',
    services: ['strategy', 'seo'],
  },
  {
    id: 'chosen', name: 'Copy & brand', title: 'Get chosen',
    intro: 'For when people do arrive, but leave without acting, or can’t tell you apart from the next tab.',
    services: ['copy', 'story', 'social'],
  },
  {
    id: 'understood', name: 'Product & UX writing', title: 'Get understood',
    intro: 'For software that does more than its screens manage to explain.',
    services: ['ux'],
  },
  {
    id: 'measured', name: 'Analytics & AI', title: 'Know what worked',
    intro: 'For teams that want numbers they can act on, and a faster way to make content that still sounds human.',
    services: ['data', 'ai'],
  },
];

export const serviceDetails: Record<string, {
  problem: string; deliverables: string[]; result: string; proofs: Proof[];
}> = {
  strategy: {
    problem: 'You publish regularly but can’t say which pieces bring in customers. Or you’re starting from nothing and don’t know what to write first.',
    deliverables: ['Keyword, audience and competitor research', 'Topic clusters mapped to each stage of the funnel', 'A content calendar with a brief for every piece', 'Site structure and internal linking plan'],
    result: 'For The Custom Craft, a 3D printing business, I researched the subject, planned the site and wrote the blogs. Website visits rose 46% and customer conversion improved 22%.',
    proofs: [{ label: 'The Custom Craft case study', href: '/work/the-custom-craft/' }, { label: 'Tech & SaaS articles', href: '/samples/#tech' }],
  },
  seo: {
    problem: 'Your pages exist, but they sit on page three, and paid ads are the only traffic that ever shows up.',
    deliverables: ['On-page work: titles, headings, meta and internal links', 'Technical checks: indexing, speed and structured data', 'SERP analysis for every target keyword', 'Links earned with content worth citing'],
    result: 'At Cyntra Techlabs, my SEO-led content roadmap raised domain authority by 20+ points and brought a 30% increase in footfall.',
    proofs: [{ label: 'My Cyntra role', href: '/about/#experience' }, { label: 'Tech & SaaS articles', href: '/samples/#tech' }],
  },
  copy: {
    problem: 'Visitors land, scroll and leave. The page explains what you do, but never gives them a reason to act today.',
    deliverables: ['Homepage, landing and product pages', 'Ad copy for search and social', 'Email sequences and newsletters', 'Headline and call-to-action variants to A/B test'],
    result: 'A newsletter campaign I led at Cyntra Techlabs won 2,000+ subscribers in a single day.',
    proofs: [{ label: 'Website copy samples', href: '/samples/#web' }, { label: 'PR and profile features', href: '/samples/#pr' }],
  },
  story: {
    problem: 'Your brand sounds different on every channel. Or it doesn’t have a name and a voice yet.',
    deliverables: ['Brand naming', 'A tone of voice guide your team can follow', 'Brand story and About page', 'Thought leadership articles and founder profiles'],
    result: 'For Kaeppra, a Delhi retailer, I created the name, the identity and the shop signage, and the business now has 11 more stable leads.',
    proofs: [{ label: 'Kaeppra case study', href: '/work/kaeppra/' }, { label: 'Hospital newsletter case study', href: '/work/hospital-communication/' }],
  },
  social: {
    problem: 'You post because you feel you should, and the posts sound like everybody else’s.',
    deliverables: ['Platform-native copy for LinkedIn, Instagram and Facebook', 'Campaign concepts with a clear goal', 'Monthly editorial calendars'],
    result: 'At Let’s Build Brands Media, I wrote 100+ social posts and ran 30+ campaigns for luxury jewellery, tech, education, furniture and lifestyle brands.',
    proofs: [{ label: 'Social media samples', href: '/samples/#social' }],
  },
  ux: {
    problem: 'Your product is powerful, but users get stuck at sign-up, and your sales team keeps explaining the same feature.',
    deliverables: ['Interface copy, onboarding flows and error messages', 'Help content and product walkthroughs', 'Whitepapers and customer case studies', 'Support for functional and usability testing'],
    result: 'For Business Roam, a B2B travel and expense SaaS platform, I wrote 10+ web pages and worked on UX writing and usability testing for the web app.',
    proofs: [{ label: 'My Business Roam role', href: '/about/#experience' }, { label: 'Website copy samples', href: '/samples/#web' }],
  },
  data: {
    problem: 'Your numbers live in a dozen spreadsheets, and nobody can say which products are paying their way.',
    deliverables: ['Data cleaning and preprocessing', 'Dashboards in Excel or your BI tool', 'Pricing and inventory analysis', 'Monthly reports in plain English'],
    result: 'For Kaeppra, I built an Excel inventory system and a dashboard that shows where capital is stuck. It saves the team about 6 hours across operations.',
    proofs: [{ label: 'Kaeppra case study', href: '/work/kaeppra/' }],
  },
  ai: {
    problem: 'Your team wants to use AI, but the drafts come out generic, and fixing them takes longer than writing from scratch.',
    deliverables: ['Custom GPTs set up with your brand voice', 'Prompt libraries for research, briefs and drafts', 'Editorial workflows with human review built in'],
    result: 'At Cyntra Techlabs, I ran whitepapers, case studies and UX copy through AI-assisted editorial workflows with Claude and ChatGPT. My MBA is in AI and machine learning.',
    proofs: [{ label: 'My Cyntra role', href: '/about/#experience' }],
  },
};

export const experience = [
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
