// Published work, from Mayur's three public link lists (Pastebin).
// Each item: a readable title, the publication, and the live URL.

export type Sample = { title: string; source: string; url: string };
export type SampleGroup = {
  id: string;
  label: string;
  intro: string;
  groups: { name: string; note?: string; items: Sample[] }[];
};

const ig = (code: string) => `https://www.instagram.com/p/${code}/`;
const igCodes = [
  'CjUhVowsOGK', 'Ckud6b8tQyF', 'Ckudr_bPH4W', 'CkKd_B5r_1D', 'CkCvmviMpgx', 'CkPkJkKMB2U', 'CkccHh3u8my',
  'CkfQAKFLQh0', 'CkhqGDbLoTW', 'CkkeAaBLVrl', 'CjzPZXap_Cq', 'CjuFz-ejwR9', 'CjrhA-KOMFN', 'Cjo8N8DPCgk',
  'CjmXeFyv3Na', 'CjE5GvIs-EI', 'Ci_viKVrVPj', 'CgMYv8tL44f', 'ClFo1iWj_5t',
];
const fbUP = ['1319874591413510', '1315552881845681', '1314199235314379', '1304573239610312'];
const fbSR = ['1323028797735482', '1321160354588993', '1320218901349805', '1319190304785998', '1313839311987764', '1309310389107323', '1300362183335477'];

export const sampleGroups: SampleGroup[] = [
  {
    id: 'tech',
    label: 'Tech & SaaS articles',
    intro: 'Long-form articles that explain technology to the people who buy it: business software, edtech, 3D printing and smartphones.',
    groups: [
      {
        name: 'Nandini Infosys',
        note: 'Business software for SMEs',
        items: [
          { title: 'Use CredFlow to manage your receivables', source: 'nandiniinfosys.com', url: 'https://nandiniinfosys.com/use-credflow-to-manage/' },
          { title: 'Sales and stock visibility solutions', source: 'nandiniinfosys.com', url: 'https://nandiniinfosys.com/sales-and-stock-visibility-solutions/' },
          { title: 'Manage staff attendance and salaries', source: 'nandiniinfosys.com', url: 'https://nandiniinfosys.com/manage-staff-attendance-and-salaries/' },
          { title: 'Tally on Cloud', source: 'nandiniinfosys.com', url: 'https://nandiniinfosys.com/tally-on-cloud/' },
        ],
      },
      {
        name: 'CodingZen',
        note: 'Edtech',
        items: [
          { title: 'Why you should consider a digital marketing course', source: 'codingzen.in', url: 'https://codingzen.in/consider-a-digital-marketing-course/' },
          { title: 'Upgrade your skillset with advanced Excel', source: 'codingzen.in', url: 'https://codingzen.in/skillset-with-advanced-excel/' },
          { title: 'Improve your planning and organisation skills', source: 'codingzen.in', url: 'https://codingzen.in/improve-planning-and-organisation-skills/' },
          { title: 'Should a 6-year-old learn coding?', source: 'codingzen.in', url: 'https://codingzen.in/6-year-old-learn-coding/' },
        ],
      },
      {
        name: 'Filamojo',
        note: '3D printing',
        items: [
          { title: 'The evolution of 3D bioprinting', source: 'filamojo.com', url: 'https://www.filamojo.com/learn/evolution-of-3d-bioprinting/' },
          { title: '3D printing for cosplayers', source: 'filamojo.com', url: 'https://www.filamojo.com/learn/3d-printing-for-cosplayers/' },
          { title: '3D-printed prosthetics: enabling the disabled', source: 'filamojo.com', url: 'https://www.filamojo.com/learn/3d-printed-prosthetics-enabling-the-disabled/' },
          { title: '3D printing in the jewellery industry', source: 'filamojo.com', url: 'https://www.filamojo.com/learn/3d-printing-jewelry-industry/' },
        ],
      },
      {
        name: 'GoEasyRepair',
        note: 'Smartphone blog',
        items: [
          { title: 'Brand new in the market: Samsung Galaxy M31', source: 'goeasyrepair.net', url: 'https://www.goeasyrepair.net/blog/brand-new-in-the-market-samsung-galaxy-m31/' },
          { title: 'Tough, fast, sleek: the Doogee S68 Pro', source: 'goeasyrepair.net', url: 'https://www.goeasyrepair.net/blog/tough-fast-sleek-the-doogee-s68-pro/' },
          { title: 'Smartphones ramming computers away to win the fastest-device race', source: 'goeasyrepair.net', url: 'https://www.goeasyrepair.net/blog/smartphones-ramming-computers-away-to-win-the-fastest-device-race/' },
          { title: 'Looking for the fastest Android? Stop your quest at iQOO 3', source: 'goeasyrepair.net', url: 'https://www.goeasyrepair.net/blog/looking-for-the-fastest-android-you-can-stop-your-quest-at-iqoo3/' },
          { title: 'Mi 10 Pro could be your next gaming console with 16 GB RAM', source: 'goeasyrepair.net', url: 'https://www.goeasyrepair.net/blog/mi-10-pro-could-be-your-next-gaming-console-with-16-gb-ram/' },
          { title: 'Desi navigation system to be a standard feature in Indian smartphones', source: 'goeasyrepair.net', url: 'https://www.goeasyrepair.net/blog/desi-navigation-system-to-be-a-standard-feature-in-indian-smartphones-soon/' },
          { title: 'Finer than frog hair: Snapdragon 865 supports 200 MP cameras', source: 'goeasyrepair.net', url: 'https://www.goeasyrepair.net/blog/finer-than-frog-hair-qualcomm-snapdragon-865-supports-200-mp-cameras/' },
          { title: 'Rugged yet sophisticated: the new CAT S52', source: 'goeasyrepair.net', url: 'https://www.goeasyrepair.net/blog/rugged-yet-sophisticated-the-new-cat-s52/' },
          { title: 'The GoEasyRepair blog', source: 'goeasyrepair.net', url: 'https://www.goeasyrepair.net/blog/' },
        ],
      },
      {
        name: 'Tech news & reviews',
        items: [
          { title: 'Google Bard takes on ChatGPT with personalisation and AR', source: 'mayurdas.com', url: 'https://www.mayurdas.com/google-bard-the-new-ai-chatbot-on-the-block-taking-on-chatgpt-with-personalization-and-augmented-reality-capabilities' },
          { title: 'iPhone 15 Pro and Pro Max prices may jump for the first time since 2017', source: 'mayurdas.com', url: 'https://www.mayurdas.com/iphone-15-pro-and-pro-max-prices-may-jump-for-the-first-time-since-2017-says-macrumors-report' },
          { title: 'Travel management companies bolstered by the HelloGbye and Sabre integration', source: 'mayurdas.com', url: 'https://www.mayurdas.com/travel-management-companies-will-soon-be-bolstered-by-hellogbye-and-sabre-integration' },
          { title: 'Author page: software reviews and how-tos', source: 'ilovefreesoftware.com', url: 'https://www.ilovefreesoftware.com/author/mayur_ilfs' },
        ],
      },
    ],
  },
  {
    id: 'web',
    label: 'Websites & brand copy',
    intro: 'Website copy, product pages and sales collateral for SaaS, travel-tech, repair and edtech brands.',
    groups: [
      {
        name: 'Websites',
        items: [
          { title: 'Cyntra: AI products website', source: 'cyntra.ai', url: 'https://cyntra.ai/' },
          { title: 'Cyntra Labs: company website', source: 'cyntralabs.com', url: 'https://cyntralabs.com/' },
          { title: 'Cyntra Labs: Salesforce services page', source: 'cyntralabs.com', url: 'https://cyntralabs.com/salesforce' },
          { title: 'Business Roam: travel & expense SaaS website', source: 'businessroam.com', url: 'http://businessroam.com' },
          { title: 'Business Roam: technology overview', source: 'businessroam.com', url: 'https://businessroam.com/index.php/technology-view-all-page/' },
          { title: 'GoEasyRepair: device repair website', source: 'goeasyrepair.co.in', url: 'https://www.goeasyrepair.co.in/' },
          { title: 'eUpskill: online learning website', source: 'eupskill.com', url: 'https://www.eupskill.com/index.php' },
        ],
      },
      {
        name: 'Sales collateral',
        items: [
          { title: 'Business Roam e-brochure (PDF)', source: 'businessroam.com', url: 'http://businessroam.com/wp-content/uploads/2021/08/BR_T_EBrochure3108.pdf' },
        ],
      },
    ],
  },
  {
    id: 'pr',
    label: 'PR, profiles & editorial',
    intro: 'Founder profiles, press features and editorial stories that build a public reputation, placed across news, blog and community sites.',
    groups: [
      {
        name: 'Founder & leader profiles',
        items: [
          { title: 'From MNCs to his own startup: all about travel blogger Alok Bhartia', source: 'medium.com', url: 'https://medium.com/@alokbhartia/from-mncs-to-his-own-startup-heres-all-about-the-famous-travel-blogger-alok-bhartia-cba83f17d7a5' },
          { title: 'Alok Bhartia: the true spirit of a traveller', source: 'pressroom.today', url: 'https://pressroom.today/2018/07/14/alok-bhartia-the-true-spirit-of-a-traveler/amp/' },
          { title: 'Alok Bhartia, Chairman, Voyage', source: 'thevoiceofnation.com', url: 'https://blog.thevoiceofnation.com/top-stories/alok-bhartia-chairman-voyage/?amp' },
          { title: 'Alok Bhartia shares the top cities for New Year celebrations', source: 'tripoto.com', url: 'https://www.tripoto.com/trip/alok-bhartia-shares-top-cities-where-new-years-celebrations-are-awesome-5a670178656d9' },
          { title: 'Investor Gennady Barsky has high hopes for Saudi Vision 2030', source: 'medium.com', url: 'https://medium.com/@gennadybarsky/investor-gennady-barsky-has-high-hopes-for-saudis-vision-2030-ec63c4a16efa' },
          { title: "Educomp's Shantanu Prakash: education trends need expansion in India", source: 'pressroom.today', url: 'https://pressroom.today/2018/10/09/educomp-shantanu-prakash-education-trends-need-expansion-in-india/' },
          { title: 'Alpana Bhartia: a voice for Indian animal welfare', source: 'newshour.press', url: 'https://www.newshour.press/ngo/alpana-bhartia-voice-indian-animal-welfare/' },
          { title: 'Alpana Bhartia on the rehabilitation of circus elephants', source: 'thriveglobal.com', url: 'https://thriveglobal.com/stories/alpana-bhartia-says-rehabilitation-of-circus-elephants-is-a-long-process/' },
        ],
      },
      {
        name: 'Features & community',
        items: [
          { title: 'Comesum, led by Rajeev Mittal, serves train food on the go', source: 'hungryforever.com', url: 'https://www.hungryforever.com/comesum-led-by-rajeev-mittal-rk-associates-serves-wide-variety-train-food-on-the-go/' },
          { title: 'Delhi celebrates the festival of lights', source: 'thevoiceofnation.com', url: 'https://blog.thevoiceofnation.com/top-news/delhi-celebrates-festival-of-lights/' },
          { title: 'Top 8 places to visit in Bangalore', source: 'indiatravelblog.com', url: 'https://www.indiatravelblog.com/resources/5065-top-8-places-to-visit-in-Bangalore.aspx' },
          { title: 'Alok Bhartia: are you scared of travelling alone?', source: 'tripadvisor.co.nz', url: 'https://www.tripadvisor.co.nz/ShowTopic-g293860-i511-k10489358-o20-Alok_Bhartia_Are_You_Scared_Of_Travelling_Alone-India.html' },
          { title: 'Story on Wattpad', source: 'wattpad.com', url: 'https://www.wattpad.com/410591334' },
          { title: 'Alok Bhartia on X (Twitter)', source: 'twitter.com', url: 'https://twitter.com/alok_bhartia' },
        ],
      },
    ],
  },
  {
    id: 'social',
    label: 'Social media copy',
    intro: 'Platform-native posts for a SaaS brand and two sports teams, written to stop the scroll and sound like the brand.',
    groups: [
      {
        name: 'Cyntra',
        note: 'AI & SaaS brand: Instagram and LinkedIn',
        items: [
          { title: 'Cyntra on Instagram', source: 'instagram.com', url: 'https://www.instagram.com/cyntra.ai/' },
          { title: 'Cyntra on LinkedIn', source: 'linkedin.com', url: 'https://www.linkedin.com/company/cyntra/posts/?feedView=all' },
          ...igCodes.map((c, i) => ({ title: `Instagram post ${i + 1}`, source: 'instagram.com', url: ig(c) })),
        ],
      },
      {
        name: 'UP Wizards',
        note: 'Sports team: Facebook',
        items: [
          { title: 'UP Wizards Facebook page', source: 'facebook.com', url: 'https://www.facebook.com/UttarPradeshWizards/' },
          ...fbUP.map((id, i) => ({ title: `Facebook post ${i + 1}`, source: 'facebook.com', url: `https://www.facebook.com/UttarPradeshWizards/photos/a.442456232488688/${id}/` })),
        ],
      },
      {
        name: 'Sahara Ranchi Rays',
        note: 'Sports team: Facebook',
        items: [
          { title: 'Ranchi Rays Facebook page', source: 'facebook.com', url: 'https://www.facebook.com/sahararanchirays/' },
          ...fbSR.map((id, i) => ({ title: `Facebook post ${i + 1}`, source: 'facebook.com', url: `https://www.facebook.com/sahararanchirays/photos/a.169281923110181/${id}/` })),
        ],
      },
    ],
  },
];

export const sampleTotal = sampleGroups.reduce((n, g) => n + g.groups.reduce((m, s) => m + s.items.length, 0), 0);
export const sampleCount = Math.floor(sampleTotal / 10) * 10;
