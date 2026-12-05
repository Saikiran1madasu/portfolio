import imgEdguru from '../assets/casestudy/edguru-cover.webp';
import imgRummy from '../assets/casestudy/rummy-cover.webp';
import imgStream from '../assets/casestudy/stream-cover.webp';
import imgWeather from '../assets/casestudy/weather-cover.webp';
import imgAI from '../assets/casestudy/ai-cover.webp';

export interface ProjectData {
    slug: string;
    title: string;
    subtitle: string;
    description: string;
    detailImage: string;
    tags: string[];
    /** Main accent, picked from the app's own screens */
    color: string;
    /** Second accent from the same screens */
    color2: string;
}

const projectsData: ProjectData[] = [
    {
        slug: 'edguru',
        title: 'Edguru',
        subtitle: 'Educational Platform',
        description:
            'A comprehensive educational platform designed to empower learners with intuitive UI and seamless learning experiences.',
        detailImage: imgEdguru,
        tags: ['UI/UX Design', 'Education', 'Web App'],
        color: '#F2B544',
        color2: '#C9A9A0',
    },
    {
        slug: 'rummy',
        title: 'Rummy',
        subtitle: 'Card Game Application',
        description:
            'A visually engaging card game application with smooth interactions and a polished gaming experience.',
        detailImage: imgRummy,
        tags: ['UI/UX Design', 'Gaming', 'Web App'],
        color: '#EDD64A',
        color2: '#57FD03',
    },
    {
        slug: 'stream',
        title: 'Stream ARA',
        subtitle: 'Streaming Platform',
        description:
            'A modern streaming platform interface crafted for effortless content discovery and immersive viewing.',
        detailImage: imgStream,
        tags: ['UI/UX Design', 'Entertainment', 'Mobile App'],
        color: '#A9B6F5',
        color2: '#6F8CE0',
    },
    {
        slug: 'weather',
        title: 'Weather',
        subtitle: 'Weather Application',
        description:
            'A clean and intuitive weather application with real-time data visualization and beautiful atmospheric design.',
        detailImage: imgWeather,
        tags: ['UI/UX Design', 'Utility', 'Mobile App'],
        color: '#5FE1F2',
        color2: '#FFC6FE',
    },
    {
        slug: 'ai',
        title: 'Stylye AI',
        subtitle: 'Artificial Intelligence',
        description:
            'An AI-powered application showcasing cutting-edge design for intelligent interfaces and data-driven experiences.',
        detailImage: imgAI,
        tags: ['UI/UX Design', 'AI', 'Mobile App'],
        color: '#FF6FA9',
        color2: '#7FA2FF',
    },
];

export default projectsData;
