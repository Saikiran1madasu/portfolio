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
    facts: { label: string; value: string }[];
    motivation?: string;
    goals: string[];
    painPoints: string[];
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
                    name: 'Emma',
                    role: 'College Student',
                    image: edguruPersona,
                    quote: 'Wanting to stay competitive in her field by learning the latest design tools and techniques.',
                    facts: [
                        { label: 'Age', value: '22' },
                        { label: 'Gender', value: 'Female' },
                    ],
                    goals: [
                        'Improve her skills in web design and user experience.',
                        'Find flexible online courses that fit around her freelance work schedule.',
                        'Prefers courses with a hands-on approach and real-world applications.',
                    ],
                    painPoints: [
                        'Finds it difficult to commit to long, traditional courses due to her unpredictable work hours.',
                        'Needs a website with an intuitive layout to quickly find courses that match her interests.',
                    ],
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
                    name: 'Rikitha',
                    role: 'College Student',
                    image: rummyPersona,
                    quote: 'Tech-savvy, social, and goal-oriented. Enjoys challenges but prefers things to be simple and easy to use.',
                    facts: [
                        { label: 'Age', value: '25' },
                        { label: 'Gender', value: 'Female' },
                    ],
                    goals: [
                        'Improve her gaming skills and engage with other players on a fun, competitive platform.',
                        'Find a user-friendly platform to play card games like Rummy with friends and family.',
                    ],
                    painPoints: [
                        'Difficult-to-navigate apps and games that waste time and are not intuitive.',
                        'Lack of clear tutorials for new games, especially on platforms with complex interfaces.',
                    ],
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
                    name: 'Arjun Kumar',
                    role: 'YouTuber',
                    image: streamPersona,
                    facts: [
                        { label: 'Age', value: '25' },
                        { label: 'Education', value: "Bachelor's in Computer Science" },
                        { label: 'Status', value: 'Single' },
                    ],
                    goals: [
                        'Grow his YouTube channel and reach 1 million subscribers.',
                        'Create engaging content that connects with his South Indian audience.',
                        'Collaborate with brands for promotions and sponsorships.',
                        'Build a strong online community through comments and live streams.',
                    ],
                    painPoints: [
                        'Struggles with the algorithm affecting video reach.',
                        'Finds it hard to connect with brands for sponsorship deals.',
                    ],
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
                    name: 'Shreya',
                    role: 'College Student',
                    image: weatherPersona1,
                    quote: 'I need a weather app that gives me quick and accurate updates, especially during the monsoon!',
                    facts: [
                        { label: 'Age', value: '22' },
                        { label: 'Gender', value: 'Female' },
                    ],
                    goals: [
                        'Stay updated on the weather for commuting and weekend plans.',
                        'Get real-time alerts about monsoons and sudden weather changes.',
                        'Use a visually appealing, easy-to-navigate app.',
                    ],
                    painPoints: [
                        'Unpredictable rain disrupts her daily travel.',
                        'Finds many weather apps cluttered and hard to use.',
                        'Wants localised alerts relevant to her city.',
                    ],
                },
                {
                    name: 'Vamshi',
                    role: 'Delivery Rider',
                    image: weatherPersona2,
                    quote: 'A weather app should be fast, simple, and reliable — especially for outdoor workers like me.',
                    facts: [
                        { label: 'Age', value: '28' },
                        { label: 'Gender', value: 'Male' },
                    ],
                    goals: [
                        'Get accurate forecasts to plan delivery routes.',
                        'Receive timely notifications about extreme heat or rainfall.',
                        'Have a simple, no-frills app that is easy to understand.',
                    ],
                    painPoints: [
                        'Unexpected temperature spikes affect his work.',
                        'Weather updates are sometimes inaccurate or delayed.',
                        'Needs alerts in regional languages for better understanding.',
                    ],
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
                    name: 'Geetha',
                    role: 'Student',
                    image: aiPersona,
                    facts: [
                        { label: 'Age', value: '22' },
                        { label: 'Education', value: "Bachelor's" },
                        { label: 'Location', value: 'India' },
                        { label: 'Status', value: 'Single' },
                    ],
                    motivation:
                        'Wants to land a job that aligns with her passions and skills, reach her personal and professional milestones, and learn new skills that make her more competitive.',
                    goals: ['Upskill and explore new career opportunities in digital marketing.'],
                    painPoints: ['Struggles to find personalised learning resources and career advice tailored to her goals.'],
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
