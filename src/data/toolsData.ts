import type { Tool } from '@/types/tool.ts';

export interface SectionCategory {
  id: string;
  name: string;
  color: string;
}

export interface SectionData {
  title: string;
  bgColor: string;
  categories: SectionCategory[];
  tools: Record<string, Tool[]>;
}

export const appData: Record<string, SectionData> = {
  ALL: {
    title: '◎ ALL TOOLS',
    bgColor: '#FF5A5A',
    categories: [
      { id: 'top', name: 'TOP RATED', color: '#FF5A5A' },
      { id: 'new', name: 'NEW ARRIVALS', color: '#4CC9A6' },
    ],
    tools: {
      top: [
        { id: 't1', title: 'ChatGPT', description: 'The most popular conversational AI model.', url: 'https://chat.openai.com' },
        { id: 't2', title: 'Figma', description: 'Collaborative interface design tool.', url: 'https://figma.com' },
      ],
      new: [],
    }
  },
  AI: {
    title: '⊕ AI TOOLS',
    bgColor: '#4CC9A6',
    categories: [
      { id: 'text', name: 'TEXT & WRITING', color: '#4CC9A6' },
      { id: 'image', name: 'IMAGE & PHOTO', color: '#FFB703' },
    ],
    tools: {
      text: [
        { id: 'ai1', title: 'ChatGPT', description: 'The most popular conversational AI model by OpenAI.', url: 'https://chat.openai.com' },
        { id: 'ai2', title: 'Claude', description: 'Advanced AI assistant by Anthropic.', url: 'https://claude.ai' },
      ],
      image: [
        { id: 'ai3', title: 'Midjourney', description: 'Incredible AI image generator.', url: 'https://midjourney.com' },
      ],
    }
  },
  DEV: {
    title: '© DEV TOOLS',
    bgColor: '#7C8CFF',
    categories: [
      { id: 'frontend', name: 'FRONTEND', color: '#79D2E6' },
      { id: 'backend', name: 'BACKEND', color: '#7C8CFF' },
    ],
    tools: {
      frontend: [
        { id: 'dev1', title: 'React', description: 'The library for web and native user interfaces.', url: 'https://react.dev' },
        { id: 'dev2', title: 'Zustand', description: 'Bear necessities for state management in React.', url: 'https://zustand-demo.pmnd.rs' },
      ],
      backend: [
        { id: 'dev3', title: 'Node.js', description: 'JavaScript runtime built on Chrome V8 JavaScript engine.', url: 'https://nodejs.org' },
      ],
    }
  },
  DESIGN: {
    title: '▣ DESIGN',
    bgColor: '#FFB703',
    categories: [
      { id: 'ui', name: 'UI & UX', color: '#FFB703' },
      { id: 'colors', name: 'COLORS & FONTS', color: '#FF9AC8' },
    ],
    tools: {
      ui: [
        { id: 'des1', title: 'Figma', description: 'Collaborative interface design tool.', url: 'https://figma.com' },
      ],
      colors: [
        { id: 'des2', title: 'Coolors', description: 'The super fast color palettes generator!', url: 'https://coolors.co' },
      ],
    }
  },
  FILES: {
    title: '⊞ FILES',
    bgColor: '#FFE11B',
    categories: [
      { id: 'storage', name: 'CLOUD STORAGE', color: '#79D2E6' },
      { id: 'convert', name: 'CONVERTERS', color: '#FFE11B' },
    ],
    tools: {
      storage: [
        { id: 'fil1', title: 'Google Drive', description: 'Personal cloud storage & file sharing platform.', url: 'https://drive.google.com' },
      ],
      convert: [
        { id: 'fil2', title: 'CloudConvert', description: 'File converter supporting 200+ formats.', url: 'https://cloudconvert.com' },
      ],
    }
  },
  GAMES: {
    title: '◇ GAMES',
    bgColor: '#FF9AC8',
    categories: [
      { id: 'engines', name: 'GAME ENGINES', color: '#FF9AC8' },
      { id: 'assets', name: 'ASSETS & 3D', color: '#4CC9A6' },
    ],
    tools: {
      engines: [
        { id: 'gam1', title: 'Unreal Engine 5', description: 'The most powerful real-time 3D creation tool.', url: 'https://www.unrealengine.com' },
        { id: 'gam2', title: 'Roblox Studio', description: 'Create anything. Reach millions of players.', url: 'https://create.roblox.com' },
      ],
      assets: [
        { id: 'gam3', title: 'Kenney', description: 'Free game assets for your projects.', url: 'https://kenney.nl' },
        { id: 'gam4', title: 'Blender', description: 'Free and open 3D creation suite.', url: 'https://www.blender.org' },
      ],
    }
  }
};