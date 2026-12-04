/**
 * Case study content for each project page (/project/:slug).
 *
 * The text here was transcribed from the original one-image case studies in
 * src/assets/projectdetail/ (kept on disk, no longer shown on the site), and the
 * visuals were cropped from them into src/assets/casestudy/.
 *
 * The "Outcome" sections map each researched pain point to the part of the final
 * design that answers it, plus what I'd test next. They deliberately don't claim
 * user feedback or metrics: add real ones here if you have them.
 *
 * PLACEHOLDERS
 * - Any text starting with "TODO:" shows as a dashed yellow box in `npm run dev`
 *   and is hidden in the production build.
 */

// Edguru
import edguruPersona from '../assets/casestudy/edguru-persona.webp';
import edguruMidfi from '../assets/casestudy/edguru-midfi.webp';
import edguruHifi from '../assets/casestudy/edguru-hifi.webp';
// Rummy
import rummyPersona from '../assets/casestudy/rummy-persona.webp';
import rummyMidfi from '../assets/casestudy/rummy-midfi.webp';
import rummyHifi from '../assets/casestudy/rummy-hifi.webp';
// Stream ARA
import streamPersona from '../assets/casestudy/stream-persona.webp';
import streamUserflow from '../assets/casestudy/stream-userflow.webp';
import streamLofi from '../assets/casestudy/stream-lofi.webp';
import streamMidfi from '../assets/casestudy/stream-midfi.webp';
import streamHifi from '../assets/casestudy/stream-hifi.webp';
import streamScreens from '../assets/casestudy/stream-screens.webp';
// Weather
import weatherPersona1 from '../assets/casestudy/weather-persona1.webp';
import weatherPersona2 from '../assets/casestudy/weather-persona2.webp';
import weatherUserflow from '../assets/casestudy/weather-userflow.webp';
import weatherLofi from '../assets/casestudy/weather-lofi.webp';
import weatherMidfi from '../assets/casestudy/weather-midfi.webp';
import weatherHifi from '../assets/casestudy/weather-hifi.webp';
import weatherScreens from '../assets/casestudy/weather-screens.webp';
// Stylye AI
import aiPersona from '../assets/casestudy/ai-persona.webp';
import aiUserflow from '../assets/casestudy/ai-userflow.webp';
import aiLofi from '../assets/casestudy/ai-lofi.webp';
import aiMidfi from '../assets/casestudy/ai-midfi.webp';
import aiHifi from '../assets/casestudy/ai-hifi.webp';
import aiScreens from '../assets/casestudy/ai-screens.webp';

export interface Point {
    title?: string;
    detail: string;
}

export interface Persona {
    name: string;
    role: string;
    image?: string;
    quote?: string;
    /** One or two sentences on who they are */
    bio?: string;
    facts: { label: string; value: string }[];
    /** 1 to 5: how comfortable they are with apps and new tech */
    techComfort?: number;
    devices?: string[];
    /** Apps they already use, so the design meets their habits */
    apps?: string[];
    motivation?: string;
    goals: string[];
    painPoints: string[];
    behaviours?: string[];
    /** A typical day, as short time-stamped moments */
    day?: { time: string; moment: string }[];
}

export interface Visual {
    title: string;
    image: string;
    /** 'narrow' for tall single-page shots so they don't blow up to full width */
    size?: 'narrow' | 'wide';
    background?: string;
}

export interface CaseStudy {
    type: string;
    platform: string;
    tools: string;
    overview: string;
    discover: { summary: string; problems: Point[]; purpose: Point[] };
    define: { summary: string; painPoints: string[]; personaIntro: string; personas: Persona[] };
    ideate: { summary: string; ideas: Point[]; userFlow?: string };
    design: { summary: string; visuals: Visual[]; colors: string[]; fonts: string[] };
    outcome: {
        /** each pain point from research, and the part of the final design that answers it */
        solutions: { problem: string; solution: string }[];
        /** what I'd test or design next */
        next: string[];
    };
    learnings: string[];
}

export const TODO_PREFIX = 'TODO:';
export const isTodo = (s: string | undefined) => !s || s.trim().startsWith(TODO_PREFIX);

// Shared placeholders for things the original case studies didn't include.
const TOOLS = 'Balsamiq, Figma, Pen & paper';

const caseStudies: Record<string, CaseStudy> = {
    edguru: {
        type: 'Personal Project',
        platform: 'Website',
        tools: TOOLS,
        overview:
            'EdGuru is a single-page educational website offering various online courses with easy navigation through categories and popular course highlights. The platform provides quick enrollment options, ensuring a seamless and user-friendly learning experience.',
        discover: {
            summary:
                "I reached out to friends and conducted qualitative research to uncover users' biggest frustrations. Through these conversations, I identified key pain points and gained valuable insights that played a crucial role in refining my design and enhancing the overall user experience.",
            problems: [
                {
                    title: 'Navigation challenges',
                    detail: 'Users may struggle to navigate through all sections since the entire content is on a single page, leading to a confusing experience.',
                },
            ],
            purpose: [
                {
                    title: 'Streamline user interaction',
                    detail: 'Provide a simple, one-page experience where users can view course details, contact the platform, and enroll quickly without navigating multiple pages.',
                },
                {
                    title: 'Showcase courses effectively',
                    detail: 'Present available courses and categories in a clear and engaging way, helping users easily explore their options.',
                },
            ],
        },
        define: {
            summary:
                'The Define stage is where I took the information collected during research and clarified the main issues that needed solving. It helped me focus on the problem and set clear goals for the design process.',
            painPoints: [
                'Navigation confusion',
                'Overwhelming course selection',
                'Complicated enrollment process',
                'Lack of immediate support',
            ],
            personaIntro:
                "I developed a user persona from my research to represent the target audience. This persona helped guide my design decisions, ensuring the final product met the users' needs and preferences.",
            personas: [
                {
                    name: "Emma",
                    role: "Design Student & Freelancer",
                    image: edguruPersona,
                    quote: "I learn best in short bursts between client work. Give me a 20-minute lesson I can use the same evening.",
                    bio: "Final-year communication design student in Pune who already takes small web projects. She treats online courses as a way to keep up with tools her college syllabus hasn't caught up with.",
                    facts: [{"label": "Age", "value": "21"}, {"label": "Location", "value": "Pune"}, {"label": "Studies", "value": "B.Des, final year"}, {"label": "Works", "value": "~15 hrs/week freelance"}, {"label": "Budget", "value": "₹1,500 a month on learning"}],
                    techComfort: 5,
                    devices: ["MacBook Air", "iPad with Pencil", "Android phone"],
                    apps: ["Figma", "Notion", "YouTube", "Behance"],
                    motivation: "Building a portfolio strong enough to land a product design job before graduation, without dropping her paying clients.",
                    goals: ["Pick up UX research and prototyping skills her degree only touches on.", "Finish courses in small chunks that fit around unpredictable client deadlines.", "Earn certificates she can show on LinkedIn and in her portfolio."],
                    painPoints: ["Course catalogues with hundreds of near-identical titles and no way to compare them.", "Enrolment flows that ask for too much before she can even preview a lesson.", "Getting stuck at 1 a.m. with nobody to ask."],
                    behaviours: ["Saves courses to a wishlist and compares them over a few days before paying.", "Watches lessons at 1.5x speed and skips anything she already knows.", "Reads reviews from other students before trusting an instructor."],
                    day: [{"time": "08:30", "moment": "Lectures and studio work at college."}, {"time": "14:00", "moment": "Client calls and quick design fixes."}, {"time": "19:30", "moment": "One short lesson on her iPad after dinner."}, {"time": "23:00", "moment": "Practises the new skill on a portfolio piece."}],
                },
            ],
        },
        ideate: {
            summary:
                'In the ideation phase, I applied various brainstorming techniques to spark creative solutions, enhance existing concepts, and design features that address user needs effectively.',
            ideas: [
                {
                    title: 'Efficiency enhances experience',
                    detail: 'An intuitive website with simple navigation and effective search filters can prevent users from feeling overwhelmed by too many options.',
                },
                {
                    title: 'Clarity drives action',
                    detail: 'Clear course descriptions, outcomes, and popular course highlights help users quickly decide which courses to enroll in.',
                },
            ],
        },
        design: {
            summary:
                'I started with a mid-fidelity wireframe to lock down the order of the single page: hero, course categories, popular courses, about and contact. Then I took it to high fidelity with Edguru\'s warm yellow, Lato and real course imagery.',
            visuals: [
                { title: 'Mid-fidelity wireframe', image: edguruMidfi, size: 'narrow' },
                { title: 'High-fidelity design', image: edguruHifi, size: 'narrow' },
            ],
            colors: ['#ECAA38', '#A99595', '#D9D9D9', '#FFFFFF'],
            fonts: ['Lato'],
        },
        outcome: {
            solutions: [
                { problem: 'Navigation confusion', solution: 'A fixed top menu (Home, Courses, About us, Contact) jumps straight to each part of the single page.' },
                { problem: 'Overwhelming course selection', solution: 'Courses are grouped behind scrollable category chips, with a separate Popular Courses strip for people who don\'t know where to start.' },
                { problem: 'Complicated enrollment process', solution: 'Every course card has its own Enroll button, so signing up is one click from where you find the course.' },
                { problem: 'Lack of immediate support', solution: 'A contact form, phone number and email sit at the end of the page, always one menu click away.' },
            ],
            next: [
                'Ask five learners to find and enroll in a specific course, and time how long it takes.',
                'Check whether people actually use the category chips or scroll straight past them.',
            ],
        },
        learnings: [
            'A single page only feels simple when wayfinding is strong. The menu and clear section headings did more work than any visual polish.',
            'Next time I\'d test the wireframe with users before moving to high fidelity, while layout problems are still cheap to fix.',
        ],
    },

    rummy: {
        type: 'Personal Project',
        platform: 'Website',
        tools: TOOLS,
        overview:
            'A single-page website for an online Rummy platform. It offers easy navigation, quick access to game controls, similar games, FAQs, and a contact form — providing users with a smooth and engaging gaming experience.',
        discover: {
            summary:
                'I talked to my friends and asked them about their main frustrations. Their feedback helped me understand key issues, which I used to improve my design and make the user experience better.',
            problems: [
                {
                    title: 'Overwhelming user interface',
                    detail: 'A cluttered or overly complicated interface could overwhelm users, especially those who are not familiar with card games. Simplifying the design would help make it more approachable.',
                },
            ],
            purpose: [
                {
                    title: 'Entertainment and leisure',
                    detail: 'Offer an enjoyable, engaging experience for people who love Rummy and other card games — a way to relax and unwind while playing their favourite games online.',
                },
            ],
        },
        define: {
            summary:
                'The Define stage involved analysing research data to identify key issues and clarify the problems that needed solving. This set clear design goals and focused the project on user needs.',
            painPoints: [
                'Cluttered user interface',
                'Slow or unreliable game performance',
                'Unbalanced or inconsistent gameplay',
            ],
            personaIntro:
                "Based on my research, I created a user persona to represent the target audience. She served as a reference throughout the design process, guiding my decisions so the final product aligned with users' needs and preferences.",
            personas: [
                {
                    name: "Rikitha",
                    role: "MBA Student & Weekend Gamer",
                    image: rummyPersona,
                    quote: "If I can't figure out a table in the first minute, I close the app. I play to unwind, not to read a manual.",
                    bio: "Second-year MBA student in Bengaluru who grew up playing rummy at family gatherings and now plays online with her cousins in other cities on weekends.",
                    facts: [{"label": "Age", "value": "25"}, {"label": "Location", "value": "Bengaluru"}, {"label": "Studies", "value": "MBA, marketing"}, {"label": "Plays", "value": "3–4 evenings a week"}, {"label": "Session", "value": "20–40 minutes"}],
                    techComfort: 4,
                    devices: ["iPhone 13", "Windows laptop"],
                    apps: ["WhatsApp", "Instagram", "Ludo King", "Spotify"],
                    motivation: "Keeping in touch with family through a game they all share, and the small thrill of beating her cousins.",
                    goals: ["Start a private table with relatives in a couple of taps.", "Learn the rule variants (Points, Pool, Deals) without leaving the game.", "Track her wins so she has bragging rights in the family group chat."],
                    painPoints: ["Cluttered lobbies full of banners and pop-ups before she reaches a table.", "Laggy matches that freeze mid-turn on mobile data.", "No clear explanation when a declaration is marked invalid."],
                    behaviours: ["Plays mostly at night after classes, usually on her phone in bed.", "Invites the same small group of people every time.", "Mutes sounds and plays with the screen brightness low."],
                    day: [{"time": "09:00", "moment": "Classes and group projects on campus."}, {"time": "17:30", "moment": "Internship work for a D2C brand."}, {"time": "21:30", "moment": "A few rounds with cousins in Chennai and Delhi."}, {"time": "23:15", "moment": "Shares her best hand as a screenshot on WhatsApp."}],
                },
            ],
        },
        ideate: {
            summary:
                'During ideation, I used different brainstorming methods to generate ideas, improve existing concepts, and create features that effectively meet user needs.',
            ideas: [
                {
                    title: 'Clean beats clever',
                    detail: 'A clean, intuitive interface is crucial for satisfaction. If the layout is too cluttered, users struggle to find what they need and get frustrated.',
                },
                {
                    title: 'Keep it fresh',
                    detail: 'Users get bored when they see the same gameplay and promotions repeatedly. Regular updates keep the platform engaging.',
                },
            ],
        },
        design: {
            summary:
                'The mid-fidelity wireframe set the page rhythm: hero, how to play, about, more games, FAQs and contact. In high fidelity I went with a dark casino-style theme, gold for primary actions and green as the accent, so the Play buttons always stand out.',
            visuals: [
                { title: 'Mid-fidelity wireframe', image: rummyMidfi, size: 'narrow' },
                { title: 'High-fidelity design', image: rummyHifi, size: 'narrow' },
            ],
            colors: ['#010811', '#EDD64A', '#C28F3E', '#FFFFFF', '#57FD03'],
            fonts: ['Open Sans'],
        },
        outcome: {
            solutions: [
                { problem: 'Cluttered user interface', solution: 'One clear action per section. Play Now buttons are gold, and everything else stays quiet on a dark background.' },
                { problem: 'No clear tutorials for new players', solution: 'A three-step Play · Complete · Win explainer and an About Rummy section teach the basics before anyone starts a game.' },
                { problem: 'Unanswered questions', solution: 'An FAQ accordion covers the common questions, like redeeming earnings and finding a match, without leaving the page.' },
            ],
            next: [
                'Watch first-time visitors and see whether they understand how to play from the Play Control section alone.',
                'Slow performance and unbalanced gameplay came up in research but sit outside the website. I\'d share those findings with the game team.',
            ],
        },
        learnings: [
            'Dark, high-contrast themes need discipline. Limiting bright colour to the main actions kept the page from feeling noisy.',
            'Not every pain point is a design problem. Knowing which ones to hand off is part of the job.',
        ],
    },

    stream: {
        type: 'Personal Project',
        platform: 'Mobile App',
        tools: TOOLS,
        overview:
            'An intuitive platform that lets users stream content, share videos and photos, and connect with friends. With personalised recommendations, targeted ads, and high-quality streaming, the experience is tailored to each person.',
        discover: {
            summary:
                'I focused on identifying user frustrations and pain points by gathering feedback from friends and conducting qualitative research. This showed me where users struggled and uncovered key insights for refining the design.',
            problems: [
                { title: 'Overwhelming or insufficient information', detail: 'Some apps overwhelm users with data or fail to provide enough, leading to confusion or missed details.' },
                { title: 'Interface clarity', detail: 'Users prefer an interface that is simple, intuitive, and easy to understand.' },
                { title: 'Stream alerts', detail: 'Timely notifications about streaming content are essential to keep users engaged and informed.' },
                { title: 'Personalised ads', detail: 'Ads tailored to user preferences help maintain engagement without feeling intrusive.' },
            ],
            purpose: [
                { title: 'Seamless streaming', detail: 'Enjoy high-quality streaming and engage with content from friends and brands.' },
                { title: 'Social sharing', detail: 'Share videos, photos, and ads to reach a wider audience.' },
                { title: 'Ad posting', detail: 'Users can post ads to promote their content or products, but customisation options are limited.' },
                { title: 'Personalised experience', detail: 'Ads are tailored automatically based on platform algorithms and user behaviour.' },
                { title: 'Convenience', detail: 'One platform that combines entertainment, social connection, and business promotion.' },
            ],
        },
        define: {
            summary:
                "The Define stage is where I took everything learned so far and focused on exactly what needed to be fixed — making sure I was working on the right problem before jumping to solutions.",
            painPoints: ['Limited ad customisation', 'Irrelevant recommendations', 'Low ad interaction', 'Algorithm bias'],
            personaIntro:
                'Based on research, I created a user persona to reflect my target audience. This guided my design decisions and ensured I addressed their needs and expectations.',
            personas: [
                {
                    name: "Arjun Kumar",
                    role: "Tamil Tech YouTuber",
                    image: streamPersona,
                    quote: "My audience is loyal, but the ads that run on my streams have nothing to do with them. That costs me sponsors.",
                    bio: "Full-time creator from Chennai who left a software job two years ago. He runs a Tamil-language channel reviewing budget phones and goes live every Friday night.",
                    facts: [{"label": "Age", "value": "27"}, {"label": "Location", "value": "Chennai"}, {"label": "Education", "value": "B.E. Computer Science"}, {"label": "Audience", "value": "340K subscribers"}, {"label": "Streams", "value": "Weekly, ~2 hours"}],
                    techComfort: 5,
                    devices: ["Gaming PC with capture card", "Pixel 8 Pro", "Sony ZV-E10 camera"],
                    apps: ["YouTube Studio", "OBS", "Instagram", "Canva"],
                    motivation: "Turning the channel into a stable business so he never has to go back to a desk job.",
                    goals: ["Reach 1 million subscribers within two years.", "Run ads during streams that feel native to his South Indian audience.", "See live which ad slots keep viewers watching and which make them leave.", "Pitch brands with real numbers instead of guesses."],
                    painPoints: ["Algorithm changes that suddenly halve his reach with no explanation.", "Ad tools with generic targeting that ignores language and region.", "No way to measure audience reaction to an ad while he is still live."],
                    behaviours: ["Checks analytics first thing every morning before replying to comments.", "Plans videos in a shared sheet with his editor.", "Replies to Tamil comments in Tamil to keep the community personal."],
                    day: [{"time": "10:00", "moment": "Reviews last night’s analytics and comments."}, {"time": "13:00", "moment": "Unboxes and tests the week’s review phone."}, {"time": "18:00", "moment": "Emails brands about sponsorship slots."}, {"time": "21:00", "moment": "Goes live for two hours with his community."}],
                },
            ],
        },
        ideate: {
            summary:
                'In the ideation phase, I explored various brainstorming techniques to spark creative solutions, refine existing ideas, and design features that address user needs.',
            ideas: [
                { title: 'Limited ad customisation', detail: 'Users can create ads, but there are few options for personalising content or targeting specific audiences.' },
                { title: 'Ad integration issues', detail: 'Ads feel disruptive when they interrupt the stream without proper placement.' },
                { title: 'No real-time ad insights', detail: 'Users cannot monitor ad performance or audience reactions during the stream.' },
            ],
            userFlow: streamUserflow,
        },
        design: {
            summary:
                'I sketched the main screens on paper first, then built mid-fidelity wireframes for every route in the user flow, and finished with high-fidelity screens in a blue-to-violet gradient with Roboto.',
            visuals: [
                { title: 'Low-fidelity sketches', image: streamLofi },
                { title: 'Mid-fidelity wireframes', image: streamMidfi, size: 'wide' },
                { title: 'High-fidelity wireframes', image: streamHifi, size: 'wide' },
                { title: 'Key screens', image: streamScreens },
            ],
            colors: ['#FF0100', '#2AABEB', '#18ACFE', '#028001', '#59FF4C', '#BBA3FF'],
            fonts: ['Roboto'],
        },
        outcome: {
            solutions: [
                { problem: 'Limited ad customisation', solution: 'A dedicated Ads page lets creators pick the ad type (pop-up, banner or in-between) and how often it appears.' },
                { problem: 'Ads interrupting streams', solution: 'Placement controls let creators decide where ads go, instead of ads breaking into the stream at random.' },
                { problem: 'Sharing different kinds of content', solution: 'One Upload button asks whether you\'re posting a video, a photo or going live.' },
                { problem: 'Creators struggling to earn', solution: 'Balance and lead-video shortcuts on the Stream page keep earnings and promoted content one tap away.' },
            ],
            next: [
                'Test the Ads page with three to five creators: can they set up an ad in under a minute?',
                'Real-time ad insights came up in ideation but aren\'t designed yet. That\'s the next feature I\'d explore.',
            ],
        },
        learnings: [
            'Mapping the full user flow before wireframing stopped me from designing screens with no way in or out.',
            'Ad features serve two audiences, creators and viewers. Next time I\'d interview viewers too, not just creators.',
        ],
    },

    weather: {
        type: 'Personal Project',
        platform: 'Mobile App',
        tools: TOOLS,
        overview:
            'A weather application designed to be both visually appealing and easy to use. Staying updated on the weather is essential, so I set out to improve the experience with clear forecasts, real-time alerts, and current conditions — simplifying the experience while improving the overall design.',
        discover: {
            summary:
                'I identified user frustrations and pain points by seeking feedback from friends and reviewing other weather apps. This qualitative research led to key insights for improving the experience.',
            problems: [
                { title: 'Inconsistent seasonal alerts', detail: 'Weather notifications are not timely or relevant to seasonal changes.' },
                { title: 'Overwhelming or insufficient information', detail: 'Some apps provide too much or too little weather data, causing confusion.' },
                { title: 'Slow or inaccurate updates', detail: 'Weather updates are delayed or unreliable.' },
                { title: 'Lack of personalisation', detail: 'Users cannot customise alerts or preferences to fit their needs.' },
            ],
            purpose: [
                { title: 'Stay informed', detail: 'Get real-time weather updates and forecasts.' },
                { title: 'Plan ahead', detail: 'Prepare for daily activities, travel, and seasonal changes.' },
                { title: 'Receive alerts', detail: 'Get notified about severe weather conditions for safety.' },
            ],
        },
        define: {
            summary:
                'After gathering research data, the Define phase focused on sorting and analysing key findings to highlight user needs and pain points, which then shaped the personas and user flow.',
            painPoints: [
                'Inconsistent seasonal alerts',
                'Overwhelming or insufficient information',
                'Slow or inaccurate updates',
                'Lack of personalisation',
            ],
            personaIntro:
                'From my research, I developed two personas to represent the target audience. They kept me focused on real needs and preferences throughout the design process.',
            personas: [
                {
                    name: "Shreya",
                    role: "First-year Engineering Student",
                    image: weatherPersona1,
                    quote: "In July I need to know if it'll pour in the next hour, not a percentage for the whole day.",
                    bio: "Nineteen-year-old engineering student who commutes 75 minutes each way from Thane to her college in Andheri by local train and auto.",
                    facts: [{"label": "Age", "value": "19"}, {"label": "Location", "value": "Thane, Mumbai"}, {"label": "Studies", "value": "B.Tech, first year"}, {"label": "Commute", "value": "Train + auto, 75 min"}, {"label": "Checks weather", "value": "5–6 times a day in monsoon"}],
                    techComfort: 4,
                    devices: ["Redmi Note phone", "Smartwatch"],
                    apps: ["Instagram", "Google Maps", "Spotify", "M-Indicator"],
                    motivation: "Getting to college dry and on time, and not missing weekend plans with friends because of surprise downpours.",
                    goals: ["Know hour by hour when heavy rain will hit her route.", "Get a heads-up before waterlogging or train delays.", "Use an app that looks good enough to screenshot for friends."],
                    painPoints: ["Forecasts that say \"60% rain\" without telling her when or where.", "Apps buried in ads and menus when she just wants the next hour.", "Alerts that arrive after she is already soaked."],
                    behaviours: ["Opens the weather app before leaving home and again at the station.", "Shares forecasts in her class group before trips.", "Picks apps partly on how they look."],
                    day: [{"time": "07:15", "moment": "Checks the sky and the app before leaving home."}, {"time": "07:40", "moment": "Catches the local from Thane."}, {"time": "16:30", "moment": "Decides whether to wait out the rain at college."}, {"time": "20:00", "moment": "Plans tomorrow’s outfit and umbrella."}],
                },
                {
                    name: "Vamshi",
                    role: "Food Delivery Rider",
                    image: weatherPersona2,
                    quote: "One big storm can wipe out my evening earnings. I need to see it coming while I'm on the bike.",
                    bio: "Delivery rider in Hyderabad who works the lunch and dinner peaks on his motorbike. He supports his parents in Warangal and reads Telugu more comfortably than English.",
                    facts: [{"label": "Age", "value": "31"}, {"label": "Location", "value": "Hyderabad"}, {"label": "Language", "value": "Telugu first, some English"}, {"label": "Shift", "value": "10 hrs, split shifts"}, {"label": "Rides", "value": "~120 km a day"}],
                    techComfort: 2,
                    devices: ["Budget Android phone on a handlebar mount", "Bluetooth earphones"],
                    apps: ["Swiggy partner app", "WhatsApp", "PhonePe", "YouTube"],
                    motivation: "Earning steadily and staying safe on the road through 44°C summers and sudden cyclonic rain.",
                    goals: ["See heat and rain warnings at a glance, even with gloves on.", "Get alerts in Telugu with simple icons.", "Plan which hours to ride for the best earnings."],
                    painPoints: ["Heatwaves that come on faster than any app warned him.", "Small text and busy screens that he can’t read in sunlight.", "English-only alerts full of technical terms."],
                    behaviours: ["Glances at his phone for a second or two at traffic signals.", "Listens to voice notes instead of reading long messages.", "Keeps data usage low and clears storage often."],
                    day: [{"time": "11:00", "moment": "Starts the lunch shift near HITEC City."}, {"time": "15:00", "moment": "Rests in shade during the hottest hours."}, {"time": "18:30", "moment": "Dinner shift, watching for evening storms."}, {"time": "23:30", "moment": "Checks tomorrow’s heat before sleeping."}],
                },
            ],
        },
        ideate: {
            summary:
                'During ideation, I used brainstorming techniques to generate ideas, reimagine existing solutions, and turn each pain point into a design opportunity — then mapped the core journey as a user flow.',
            ideas: [
                { title: 'Seasonal alerts', detail: 'Notifications need to be timely and relevant to seasonal changes.' },
                { title: 'Right-sized information', detail: 'Show enough weather data to decide, without overwhelming.' },
                { title: 'Fast, reliable updates', detail: 'Updates must feel immediate and trustworthy.' },
                { title: 'Personal control', detail: 'Let users customise alerts and preferences to fit their needs.' },
            ],
            userFlow: weatherUserflow,
        },
        design: {
            summary:
                'Paper sketches came first, then mid-fidelity wireframes laid out along the user flow: start, location, home, more info, forecast, settings. The high-fidelity screens use a soft mint-to-blue gradient with Roboto, so the temperature reads at a glance.',
            visuals: [
                { title: 'Low-fidelity sketches', image: weatherLofi },
                { title: 'Mid-fidelity wireframes', image: weatherMidfi },
                { title: 'High-fidelity wireframes', image: weatherHifi },
                { title: 'Key screens', image: weatherScreens },
            ],
            colors: ['#00FFBF', '#05CDEE', '#FFC6FE'],
            fonts: ['Roboto'],
        },
        outcome: {
            solutions: [
                { problem: 'Inconsistent seasonal alerts', solution: 'Alerts can be switched on or off right from the home screen.' },
                { problem: 'Lack of personalisation', solution: 'In settings you pick alerts like umbrella, cap or sweater, choose the temperature that triggers each one, and switch between °C and °F.' },
                { problem: 'Overwhelming or insufficient information', solution: 'The home screen shows only the temperature and the next few hours. Humidity, wind, pressure and UV are one tap away under More info.' },
                { problem: 'Planning ahead', solution: 'A six-day forecast is one tap from the home screen.' },
            ],
            next: [
                'Test with both personas: can Shreya set a rain alert, and can Vamshi check tomorrow\'s heat in under ten seconds?',
                'Vamshi needs alerts in regional languages. That\'s the next thing I\'d design.',
            ],
        },
        learnings: [
            'Turning alerts into everyday objects (umbrella, cap, sweater) made a technical setting feel human.',
            'Designing for two very different personas showed me where one simple screen can serve both, and where it can\'t.',
        ],
    },

    ai: {
        type: 'Personal Project',
        platform: 'Mobile App',
        tools: TOOLS,
        overview:
            'An AI-powered platform that helps users with both learning and career growth. It has two modes: Learning Mode, which answers and explains user questions, and Career Mode, which offers personalised job recommendations based on user preferences.',
        discover: {
            summary:
                'I talked to friends and did qualitative research to understand what frustrated users the most. This helped me spot key pain points and gather insights that shaped the design.',
            problems: [
                { title: 'Unclear guidance', detail: 'Users find it difficult to move between learning and career modes due to a lack of clear instructions.' },
                { title: 'Generic career suggestions', detail: "Broad job recommendations don't align with users' skills or interests." },
                { title: 'Confusing learning experience', detail: 'Users struggle with disorganised content and a lack of structured learning paths.' },
                { title: 'Limited interaction', detail: 'A lack of engaging features makes learning feel passive and uninspiring.' },
            ],
            purpose: [
                { title: 'Skill development', detail: 'Help users gain knowledge and improve their skills through interactive learning.' },
                { title: 'Career guidance', detail: 'Provide personalised job recommendations and career advice based on preferences.' },
                { title: 'Knowledge expansion', detail: 'Offer clear explanations and answers to user questions.' },
                { title: 'Career growth', detail: 'Help users explore suitable career paths and opportunities.' },
            ],
        },
        define: {
            summary:
                'This phase involved reviewing and organising everything gathered through research to define a clear problem statement — the foundation for the next steps of the design.',
            painPoints: ['Unclear navigation', 'Irrelevant career suggestions', 'Lack of personalised learning', 'Limited engagement'],
            personaIntro:
                'From my research, I built a user persona to represent the target audience. She kept me focused on real needs and expectations throughout the process.',
            personas: [
                {
                    name: "Geetha",
                    role: "Commerce Graduate, Career Switcher",
                    image: aiPersona,
                    quote: "I know I want digital marketing, I just don't know which of the thousand courses will actually get me hired.",
                    bio: "Commerce graduate from Kochi working as an accounts assistant at a family firm while she teaches herself digital marketing in the evenings to switch careers.",
                    facts: [{"label": "Age", "value": "24"}, {"label": "Location", "value": "Kochi"}, {"label": "Education", "value": "B.Com"}, {"label": "Current job", "value": "Accounts assistant"}, {"label": "Learning time", "value": "~6 hrs a week"}],
                    techComfort: 3,
                    devices: ["Samsung Galaxy A-series phone", "Shared family laptop"],
                    apps: ["LinkedIn", "ChatGPT", "Instagram", "Google Docs"],
                    motivation: "Landing a digital marketing role within a year and proving to her family that the switch was worth it.",
                    goals: ["Get a learning path built around the role she wants, not a generic list.", "See which skills hiring managers actually ask for.", "Track progress and build small portfolio projects as she learns."],
                    painPoints: ["Career advice that is either too generic or meant for engineers.", "Not knowing what to learn next once a course ends.", "Losing motivation when she can’t see her progress."],
                    behaviours: ["Learns mostly on her phone during the commute and lunch breaks.", "Saves job posts on LinkedIn to see which skills keep repeating.", "Asks AI tools to explain terms she doesn’t understand."],
                    day: [{"time": "09:30", "moment": "Bus ride to work, a short lesson on her phone."}, {"time": "13:00", "moment": "Reads marketing case studies over lunch."}, {"time": "18:30", "moment": "Helps at home and with family errands."}, {"time": "21:30", "moment": "Works on a practice campaign on the family laptop."}],
                },
            ],
        },
        ideate: {
            summary:
                'In the ideation phase, I explored brainstorming techniques to spark solutions, refine ideas, and design features that address user needs.',
            ideas: [
                { title: 'Personalisation matters', detail: 'Users engage more when learning paths and job recommendations match their interests.' },
                { title: 'Progress tracking is essential', detail: 'Users want to monitor their learning achievements and career development.' },
            ],
            userFlow: aiUserflow,
        },
        design: {
            summary:
                'I sketched the screens on paper, turned them into mid-fidelity wireframes, then designed the full high-fidelity flow, from splash and sign-in to both modes and the chat, in a black-and-white theme with Itim for a friendly feel.',
            visuals: [
                { title: 'Low-fidelity sketches', image: aiLofi, size: 'narrow' },
                { title: 'Mid-fidelity wireframes', image: aiMidfi, size: 'wide' },
                { title: 'High-fidelity wireframes', image: aiHifi, size: 'wide' },
                { title: 'Key screens', image: aiScreens },
            ],
            colors: ['#030303', '#FFFFFF'],
            fonts: ['Itim'],
        },
        outcome: {
            solutions: [
                { problem: 'Unclear navigation between modes', solution: 'Learning Mode and Career Mode sit side by side at the top of the home screen, so you always know which one you\'re in.' },
                { problem: 'Lack of personalised learning', solution: 'A chat-style question bar asks about your goals and builds the learning plan around your answers.' },
                { problem: 'Limited engagement', solution: 'Answers come back as a conversation instead of a static page, and a New Tab button starts a fresh topic at any time.' },
                { problem: 'Losing track of what you\'ve learned', solution: 'The menu keeps your history and saved content in one place.' },
            ],
            next: [
                'Test whether new users understand the difference between the two modes without any explanation.',
                'Progress tracking came out of ideation as essential. A visual progress view is the next screen I\'d design.',
            ],
        },
        learnings: [
            'With AI products, the hardest design problem is setting expectations: people need to know what to ask and what they\'ll get back.',
            'A strict two-colour palette forced me to build hierarchy with type and spacing instead of colour.',
        ],
    },
};

export default caseStudies;
