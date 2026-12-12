// TODO: replace with an Aether Legals screenshot (placeholder image for now)
import aetherLegals from 'assets/frontendArchitecture.jpg';
import dechea from 'assets/10-Dechea.jpg';
import mercanis from 'assets/20-mercanis.png';
import santiment from 'assets/9-Santiment.jpg';
import GQTY from 'assets/11-GQTYdev.jpg';
import AuthBuddyVideo from 'assets/project-demo/auth-buddy-demo.mp4';
import AuthBuddy from 'assets/AuthBuddy.jpg';
import AlphaVantageChartVideo from 'assets/project-demo/alpha-vantage-chart-demo.mp4';
import AlphaVantageChart from 'assets/AlphaVantageChart.jpg';
export const projectData = [
    {
        id: 'AetherLegals',
        title: 'Aether Legals',
        role: 'Sr. Frontend Engineer',
        brief: 'Aether Legals is an AI legal platform covering contract generation, AI document review, and client onboarding.',
        overview: 'Aether Legals is an AI legal platform that helps companies generate contracts, review legal documents with AI, and onboard as clients, with a lawyer-facing dashboard for review.',
        Features: [
            'Built and maintained the SuperDoc document editor integration, owning iframe embedding, clause-level click UX, and editor/host synchronization with the platform micro-frontend.',
            'Designed and shipped a chat-based contract assistant with a sub-agent orchestrator architecture, enabling template-driven contract generation (IP assignment, counter agreements) with field inference from conversational input, taken from prototype to demo-ready.',
            'Built Companies House pre-fill and website-scraping autofill flows to reduce onboarding friction, plus a persistent multi-step legal-identity onboarding journey that fixed state loss on exit and re-entry.',
            'Rebuilt the voice-driven onboarding experience (OpenAI Realtime API) with a modernized, animation-led UI.',
            'Led UI/UX cleanup and accuracy fixes on the AI document-review output (Canopy) ahead of investor demos and a live client deal, reducing verbosity and surfacing key flags (e.g. liquidation preference) more clearly.'
        ],
        justify: 'As Sr. Frontend Engineer, I own frontend architecture across onboarding, the contract editor, and the review dashboard, work directly with the founding team on product direction, and introduced Claude Code and AI-assisted PR review to the team.',
        link: 'https://aetherlegals.com/',
        imageUrl: aetherLegals
    },
    {
        id: 'Mercanis',
        title: 'Mercanis',
        role: 'Sr. Frontend Engineer',
        brief: 'Mercanis is an AI-powered procurement platform that simplifies complex sourcing and compliance management for enterprises.',
        overview: 'Mercanis is an AI-powered procurement platform that simplifies complex sourcing and compliance management for enterprises, helping users make faster and more informed procurement decisions.',
        Features: [
            'Built and maintained core frontend modules handling multi-step procurement workflows with complex state and conditional decision trees.',
            'Leveraged AI capabilities within the platform to surface critical data points, helping users make faster and more informed procurement decisions.',
            'Collaborated closely with product and design to deliver clean, intuitive interfaces over inherently complex business logic.',
            'Integrated Claude Code into the development workflow to accelerate feature delivery and maintain consistent code quality.'
        ],
        justify: 'As Sr. Frontend Engineer, I built scalable frontend features, conducted thorough PR reviews, and collaborated with cross-functional teams to translate complex AI-driven procurement workflows into intuitive user-facing interfaces.',
        link: 'https://www.mercanis.com/',
        imageUrl: mercanis
    },
    {
        id: 'Dechea',
        title: 'Dechea',
        role: 'Serverless Project Architect & Sr. Frontend Engineer',
        brief: 'Dechea is a modern dental practice platform designed to keep patients at the center of care. The application allows for the rapid creation of medical findings and cost estimates in under 10 minutes.',
        overview: 'Dechea is a modern dental practice platform designed to keep patients at the center of care. The application allows for the rapid creation of medical findings and cost estimates in under 10 minutes.',
        Features: [
            'Built GDPR-compliant patient file management flows supporting medical findings and cost-estimate generation.',
            'Authored and integrated browser automation test cases into the pipeline, ensuring the identification of failing features before production deployment.',
            'Developed components tested for cross-browser compatibility using tools like BrowserStack.'
        ],
        justify: 'As Serverless Project Architect and Sr. Frontend Engineer, I spearheaded the adoption of new tools and technologies, improving development efficiency and collaborating closely with stakeholders to refine project requirements and optimize workflows.',
        link: 'https://www.dechea.com/',
        imageUrl: dechea
    },
    {
        id: 'Santiment',
        title: 'Santiment',
        role: 'Frontend Developer',
        brief: 'Santiment is a crypto platform that allows users to track and monitor their assets while receiving real-time updates on the latest crypto market trends.',
        overview: 'Santiment is a crypto platform that allows users to track and monitor their assets while receiving updates on the latest market trends.',
        Features: [
            'Built the Santiment web app using SanUI, a core component library for small, reusable React components.',
            'Created robust, reusable components adhering to TDD principles, resulting in reduced testing time.',
            'Implemented Storybook for improved collaboration efficiency among 10+ developers on concurrent projects.',
            'Designed responsive layouts optimized across screen sizes, ensuring cross-browser compatibility.'
        ],
        justify: 'As a Frontend Developer, I was responsible for creating robust UI components, adhering to TDD principles, and promoting collaboration among team members, designing responsive layouts optimized across various screen sizes.',
        link: 'https://app.santiment.net',
        imageUrl: santiment
    },
    {
        id: 'GQTY',
        title: 'GQTY',
        role: 'Frontend Developer',
        brief: 'GQTY is a platform that enhances the GraphQL development experience by providing advanced features for real-time data fetching and manipulation.',
        overview: 'GQTY is a platform that enhances the GraphQL development experience by providing advanced features for real-time data fetching and manipulation.',
        Features: [
            "Highlighted GQTY's strengths, including type safety, efficient queries, and automatic code generation.",
            'Demonstrated seamless integration with popular JavaScript frameworks such as React, Vue.js, and Angular.',
            'Ensured WCAG-compliant accessibility in all components while building reusable UI libraries.'
        ],
        justify: "In my role, I was responsible for enhancing the platform's capabilities, ensuring a smooth user experience and effective communication of GQTY's benefits to the developer community.",
        link: 'https://gqty.dev/',
        imageUrl: GQTY
    },
    {
        id: 'AuthBuddy',
        title: 'AuthBuddy',
        role: 'Sr. Front-end Developer',
        brief: 'AuthBuddy is a Two-Factor Authentication (2FA) component designed for secure and seamless account verification.',
        overview: 'AuthBuddy is a 2FA component built with Svelte 5 and SvelteKit, providing a clean user experience with dynamic interactions.',
        Features: [
            '6-digit code input with smooth focus transitions, along with success and error animations for clear feedback.',
            'Real-time display of remaining digits with centralized state management supporting writable stores.',
            'Streamlined file organization using Svelte\'s collocation features.'
        ],
        justify: 'I developed the 2FA component, focusing on usability, maintainability, and efficient state handling. Leveraging Svelte 5\'s runes and Tailwind CSS customizations, I ensured a scalable and user-friendly solution.',
        link: 'https://auth-buddy.vercel.app/',
        imageUrl: AuthBuddy,
        videoUrl: AuthBuddyVideo,
    },
    {
        id: 'AlphaVantageChart',
        title: 'AlphaVantageChart',
        role: 'Front-end Developer',
        brief: 'Alpha Vantage Chart is a web application that fetches stock data from the Alpha Vantage API and visualizes it in a candlestick chart.',
        overview: 'Alpha Vantage Chart is a web application that fetches stock data from the Alpha Vantage API and visualizes it in a candlestick chart. It supports dynamic interval selection and provides a responsive and interactive user experience.',
        Features: [
            'Fetches stock data using Alpha Vantage\'s TIME_SERIES_INTRADAY function for interactive candlestick chart visualizations (ApexCharts).',
            'Enables dynamic interval selection while gracefully handling loading states during API requests.',
            'Optimized data fetching, implemented through server-side rendering (SSR) with Next.js.'
        ],
        justify: 'Developed this application with a focus on efficient data fetching, smooth visualizations, and user-friendly interactions. By leveraging Next.js 14 features, TypeScript for type safety, and ApexCharts for advanced data visualization, I ensured a robust and maintainable solution.',
        link: 'https://alpha-vantage-chart.vercel.app/',
        imageUrl: AlphaVantageChart,
        videoUrl: AlphaVantageChartVideo,
    }
];
