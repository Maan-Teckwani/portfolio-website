import React, { useState, useEffect, useRef } from 'react';
import {
  Terminal,
  Folder,
  Globe,
  Cpu,
  TrendingUp,
  Briefcase,
  BarChart2,
  X,
  Minus,
  Maximize2,
  Search,
  Wifi,
  Battery,
  User,
  MessageSquare,
  Github,
  Linkedin,
  Mail,
  ArrowLeft,
  ArrowRight,
  RotateCw,
  LayoutGrid,
  List,
  Music,
  FileText,
  Image as ImageIcon,
  Send,
  Inbox,
  Paperclip,
  Phone,
  ExternalLink
} from 'lucide-react';
import { FloatingDock } from './components/ui/floating-dock';

// --- Types & Interfaces ---
interface WindowState {
  id: string;
  isOpen: boolean;
  isMinimized: boolean;
  isMaximized: boolean;
  position: { x: number; y: number };
  size: { width: number | string; height: number | string };
  zIndex: number;
  title: string;
  type: 'finder' | 'safari' | 'terminal' | 'contact' | 'settings';
  contentProps?: any;
}

interface AppIconProps {
  id: string;
  icon: React.ElementType;
  label: string;
  color: string;
  onClick: () => void;
  isOpen: boolean;
}

// --- Utility Functions ---

/**
 * Detects the type of link based on the URL string.
 * returns a string identifier for the platform or file type.
 */
const detectLinkType = (url: string): string => {
  const lowerUrl = url.toLowerCase();
  
  if (lowerUrl.includes('docs.google.com')) {
    if (lowerUrl.includes('/document/')) return 'Google Doc';
    if (lowerUrl.includes('/spreadsheets/')) return 'Google Sheet';
    if (lowerUrl.includes('/presentation/')) return 'Google Slide';
    return 'Google Drive';
  }
  
  if (lowerUrl.includes('notion.so') || lowerUrl.includes('notion.site')) return 'Notion';
  if (lowerUrl.includes('github.com')) return 'GitHub';
  if (lowerUrl.includes('figma.com')) return 'Figma';
  if (lowerUrl.endsWith('.pdf')) return 'PDF';
  
  return 'Website';
};

// --- Helper Components ---

const TrafficLights = ({ onClose, onMinimize, onMaximize }: { onClose: () => void, onMinimize: () => void, onMaximize: () => void }) => (
  <div className="flex space-x-2 group">
    <button onClick={(e) => { e.stopPropagation(); onClose(); }} className="w-3 h-3 rounded-full bg-red-500 hover:bg-red-600 flex items-center justify-center transition-colors">
      <X className="w-2 h-2 text-red-900 opacity-0 group-hover:opacity-100" />
    </button>
    <button onClick={(e) => { e.stopPropagation(); onMinimize(); }} className="w-3 h-3 rounded-full bg-yellow-500 hover:bg-yellow-600 flex items-center justify-center transition-colors">
      <Minus className="w-2 h-2 text-yellow-900 opacity-0 group-hover:opacity-100" />
    </button>
    <button onClick={(e) => { e.stopPropagation(); onMaximize(); }} className="w-3 h-3 rounded-full bg-green-500 hover:bg-green-600 flex items-center justify-center transition-colors">
      <Maximize2 className="w-2 h-2 text-green-900 opacity-0 group-hover:opacity-100" />
    </button>
  </div>
);

// --- App Content Components ---

const FinderContent = () => {
  const [view, setView] = useState<'grid' | 'list'>('grid');
  const [currentPath, setCurrentPath] = useState<string>('Home');
  const [history, setHistory] = useState<string[]>([]);

  // Mock File System Data with URLs
  const fileSystem: Record<string, any[]> = {
    'Home': [
      { name: 'Tech Projects', icon: Cpu, color: 'text-blue-500', date: 'Today', type: 'folder' },
      { name: 'AI & ML', icon: Folder, color: 'text-purple-500', date: 'Yesterday', type: 'folder' },
      { name: 'Finance Analysis', icon: TrendingUp, color: 'text-green-500', date: 'Nov 18', type: 'folder' },
      { name: 'Consulting Decks', icon: Briefcase, color: 'text-orange-500', date: 'Nov 15', type: 'folder' },
      { name: 'Data Science', icon: BarChart2, color: 'text-yellow-500', date: 'Oct 30', type: 'folder' },
    ],
    'Tech Projects': [
      { 
        name: 'Portfolio OS', 
        icon: LayoutGrid, 
        color: 'text-blue-500', 
        date: 'Today', 
        type: 'file', 
        size: '2.4 MB', 
        description: 'React + Vite + Tailwind desktop simulation.',
        url: 'https://github.com/username/portfolio-os' 
      },
      { 
        name: 'E-commerce API', 
        icon: Globe, 
        color: 'text-green-500', 
        date: 'Last Week', 
        type: 'file', 
        size: '1.2 MB', 
        description: 'Scalable REST API built with Node.js.',
        url: 'https://github.com/username/ecommerce-api' 
      },
      { 
        name: 'Task Manager', 
        icon: List, 
        color: 'text-orange-500', 
        date: 'Oct 23', 
        type: 'file', 
        size: '840 KB', 
        description: 'Productivity app with drag & drop.',
        url: 'https://demo-task-manager-app.com' 
      },
    ],
    'AI & ML': [
      { 
        name: 'Neural Net Viz', 
        icon: Cpu, 
        color: 'text-purple-500', 
        date: 'Yesterday', 
        type: 'file', 
        size: '4.5 MB', 
        description: 'Interactive visualization of neural weights.',
        url: 'https://colab.research.google.com/drive/1234example' 
      },
      { 
        name: 'Chatbot 2.0', 
        icon: MessageSquare, 
        color: 'text-blue-400', 
        date: 'Nov 10', 
        type: 'file', 
        size: '3.1 MB', 
        description: 'Transformer-based conversational agent.',
        url: 'https://github.com/username/chatbot-transformer' 
      },
    ],
    'Finance Analysis': [
      { 
        name: 'Market Predictor', 
        icon: TrendingUp, 
        color: 'text-green-600', 
        date: 'Nov 18', 
        type: 'file', 
        size: '12 MB', 
        description: 'Python model for stock trend analysis.',
        url: 'https://github.com/username/market-prediction-lstm' 
      },
      { 
        name: 'Q3 Report.pdf', 
        icon: FileText, 
        color: 'text-red-500', 
        date: 'Nov 01', 
        type: 'file', 
        size: '1.5 MB', 
        description: 'Financial summary for Q3.',
        url: 'https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf' 
      },
    ],
    'Consulting Decks': [
      { 
        name: 'Strategy 2025', 
        icon: Briefcase, 
        color: 'text-orange-500', 
        date: 'Nov 15', 
        type: 'file', 
        size: '5.2 MB', 
        description: 'Slide deck for 2025 strategic vision.',
        url: 'https://notion.so/username/strategy-2025-doc' 
      },
      { 
        name: 'Growth Plan', 
        icon: FileText, 
        color: 'text-blue-500', 
        date: 'Oct 20', 
        type: 'file', 
        size: '3.8 MB', 
        description: 'Market expansion roadmap.',
        url: 'https://docs.google.com/presentation/d/example-presentation-id' 
      },
    ],
    'Data Science': [
      { 
        name: 'User Segmentation', 
        icon: BarChart2, 
        color: 'text-yellow-500', 
        date: 'Oct 30', 
        type: 'file', 
        size: '8.4 MB', 
        description: 'Clustering analysis of user behavior.',
        url: 'https://github.com/username/kmeans-clustering-analysis' 
      },
      { 
        name: 'Churn Model', 
        icon: TrendingUp, 
        color: 'text-red-400', 
        date: 'Oct 15', 
        type: 'file', 
        size: '6.1 MB', 
        description: 'Predictive model for customer retention.',
        url: 'https://docs.google.com/spreadsheets/d/example-sheet-id' 
      },
    ]
  };

  const currentFolderContents = fileSystem[currentPath] || [];

  const handleNavigate = (name: string, type: 'folder' | 'file', url?: string) => {
    if (type === 'folder') {
      setHistory([...history, currentPath]);
      setCurrentPath(name);
    } else {
      if (url) {
        const linkType = detectLinkType(url);
        // In a real app, you might render a modal for PDFs or specific content
        // For this portfolio, we open the external link
        window.open(url, '_blank');
      } else {
        alert(`No link configured for ${name}`);
      }
    }
  };

  const handleBack = () => {
    if (history.length > 0) {
      const newHistory = [...history];
      const prevPath = newHistory.pop();
      setHistory(newHistory);
      setCurrentPath(prevPath || 'Home');
    }
  };

  return (
    <div className="flex flex-col h-full bg-white text-gray-800 rounded-b-lg overflow-hidden">
      {/* Sidebar & Main Content Layout */}
      <div className="flex flex-1 overflow-hidden">
        {/* Sidebar */}
        <div className="w-48 bg-gray-100/90 backdrop-blur-xl border-r border-gray-200 p-4 hidden md:block">
          <div className="text-xs font-bold text-gray-400 mb-2">Favorites</div>
          <ul className="space-y-1 mb-6">
            <li
              className={`flex items-center space-x-2 px-2 py-1 rounded cursor-pointer text-sm ${currentPath === 'Home' ? 'bg-gray-300/50' : 'hover:bg-gray-200'}`}
              onClick={() => { setCurrentPath('Home'); setHistory([]); }}
            >
              <Folder size={16} className="text-blue-500" /> <span>All My Files</span>
            </li>
            <li className="flex items-center space-x-2 px-2 py-1 hover:bg-gray-200 rounded cursor-pointer text-sm">
              <LayoutGrid size={16} className="text-blue-500" /> <span>Applications</span>
            </li>
            <li className="flex items-center space-x-2 px-2 py-1 hover:bg-gray-200 rounded cursor-pointer text-sm">
              <Folder size={16} className="text-blue-500" /> <span>Desktop</span>
            </li>
            <li className="flex items-center space-x-2 px-2 py-1 hover:bg-gray-200 rounded cursor-pointer text-sm">
              <Folder size={16} className="text-blue-500" /> <span>Documents</span>
            </li>
            <li className="flex items-center space-x-2 px-2 py-1 hover:bg-gray-200 rounded cursor-pointer text-sm">
              <Folder size={16} className="text-blue-500" /> <span>Downloads</span>
            </li>
          </ul>
          <div className="text-xs font-bold text-gray-400 mb-2">Tags</div>
          <ul className="space-y-1">
            <li className="flex items-center space-x-2 px-2 py-1 hover:bg-gray-200 rounded cursor-pointer text-sm">
              <div className="w-2 h-2 rounded-full bg-red-500"></div> <span>Important</span>
            </li>
            <li className="flex items-center space-x-2 px-2 py-1 hover:bg-gray-200 rounded cursor-pointer text-sm">
              <div className="w-2 h-2 rounded-full bg-green-500"></div> <span>Work</span>
            </li>
          </ul>
        </div>

        {/* Main Content */}
        <div className="flex-1 flex flex-col bg-white">
          {/* Toolbar */}
          <div className="h-12 border-b border-gray-200 flex items-center px-4 space-x-4 bg-white">
            <div className="flex space-x-2 text-gray-500">
              <ArrowLeft
                size={18}
                className={`cursor-pointer ${history.length > 0 ? 'hover:text-gray-800' : 'opacity-30 cursor-default'}`}
                onClick={handleBack}
              />
              <ArrowRight size={18} className="opacity-30 cursor-default" />
            </div>
            <div className="text-sm font-semibold text-gray-700 flex-1 text-center">{currentPath}</div>
            <div className="flex space-x-2 text-gray-500">
              <LayoutGrid
                size={18}
                className={`cursor-pointer ${view === 'grid' ? 'text-gray-800' : ''}`}
                onClick={() => setView('grid')}
              />
              <List
                size={18}
                className={`cursor-pointer ${view === 'list' ? 'text-gray-800' : ''}`}
                onClick={() => setView('list')}
              />
            </div>
          </div>

          {/* Files Area */}
          <div className="flex-1 p-4 overflow-auto">
            {currentFolderContents.length === 0 ? (
              <div className="flex flex-col items-center justify-center h-full text-gray-400">
                <Folder size={48} className="mb-2 opacity-50" />
                <span>Empty Folder</span>
              </div>
            ) : view === 'grid' ? (
              <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
                {currentFolderContents.map((item, idx) => (
                  <div
                    key={idx}
                    className="flex flex-col items-center justify-center p-4 hover:bg-blue-50 rounded-lg cursor-pointer group relative"
                    onClick={() => handleNavigate(item.name, item.type, item.url)}
                  >
                    <item.icon className={`w-16 h-16 mb-2 ${item.color} drop-shadow-md transition-transform group-hover:scale-105`} />
                    <span className="text-sm font-medium text-gray-700 text-center line-clamp-2">{item.name}</span>
                    <span className="text-xs text-gray-400 mt-1">{item.date}</span>
                    {item.type === 'file' && item.url && (
                        <div className="absolute top-2 right-2 opacity-0 group-hover:opacity-100 transition-opacity bg-white/80 rounded-full p-1 shadow-sm">
                            <ExternalLink size={12} className="text-gray-500"/>
                        </div>
                    )}
                  </div>
                ))}
              </div>
            ) : (
              <div className="w-full">
                <div className="grid grid-cols-4 text-xs text-gray-400 font-medium border-b pb-2 mb-2 px-2">
                  <span className="col-span-2">Name</span>
                  <span>Date Modified</span>
                  <span>Size</span>
                </div>
                {currentFolderContents.map((item, idx) => (
                  <div
                    key={idx}
                    className="grid grid-cols-4 py-2 text-sm text-gray-700 hover:bg-blue-50 cursor-pointer rounded px-2 items-center group"
                    onClick={() => handleNavigate(item.name, item.type, item.url)}
                  >
                    <div className="col-span-2 flex items-center space-x-2">
                      <item.icon size={16} className={item.color} />
                      <span className="truncate">{item.name}</span>
                      {item.type === 'file' && item.url && (
                          <span className="text-[10px] text-gray-400 border border-gray-200 px-1 rounded ml-2 hidden group-hover:inline-block">
                             {detectLinkType(item.url)}
                          </span>
                      )}
                    </div>
                    <span className="text-gray-500 text-xs">{item.date}</span>
                    <span className="text-gray-500 text-xs">{item.size || '--'}</span>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

const SafariContent = () => {
  return (
    <div className="flex flex-col h-full bg-white rounded-b-lg overflow-hidden">
      {/* Browser Toolbar */}
      <div className="bg-[#f5f5f7] border-b border-gray-300 p-2 flex items-center space-x-3">
        <div className="flex space-x-2 text-gray-500">
          <ArrowLeft size={16} />
          <ArrowRight size={16} />
          <RotateCw size={16} />
        </div>
        <div className="flex-1 bg-white border border-gray-300 rounded-md px-3 py-1 text-sm flex items-center justify-center space-x-2 shadow-sm">
          <Search size={12} className="text-gray-400" />
          <span className="text-gray-600 select-none">portfolio.com/about-me</span>
        </div>
      </div>

      {/* Web Content */}
      <div className="flex-1 overflow-y-auto bg-white">
        {/* Hero Section */}
        <div className="bg-gradient-to-br from-blue-50 to-indigo-50 p-12 text-center">
          <div className="w-24 h-24 bg-gray-200 rounded-full mx-auto mb-6 overflow-hidden border-4 border-white shadow-lg">
            <img src="https://api.dicebear.com/7.x/avataaars/svg?seed=Felix" alt="Profile" className="w-full h-full object-cover" />
          </div>
          <h1 className="text-4xl font-bold text-gray-800 mb-2">Hello, I'm User</h1>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            I am a multidisciplinary learner exploring the intersections of Technology, AI, Finance, and Data.
          </p>
        </div>

        {/* Detailed Sections */}
        <div className="max-w-4xl mx-auto p-8 space-y-12">
          <section>
            <h2 className="text-2xl font-bold text-gray-800 mb-4 flex items-center">
              <Cpu className="mr-2 text-blue-500" /> Tech & Innovation
            </h2>
            <p className="text-gray-600 leading-relaxed">
              Passionate about building scalable web applications and exploring modern architectures.
              I specialize in React ecosystem and cloud-native solutions, constantly pushing the boundaries of what's possible on the web.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-gray-800 mb-4 flex items-center">
              <TrendingUp className="mr-2 text-green-500" /> Finance & Consulting
            </h2>
            <p className="text-gray-600 leading-relaxed">
              Combining quantitative analysis with strategic thinking. I am currently modeling financial markets and working on case studies
              that bridge the gap between raw data and actionable business strategy.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-gray-800 mb-4 flex items-center">
              <Cpu className="mr-2 text-purple-500" /> AI & Data Analysis
            </h2>
            <p className="text-gray-600 leading-relaxed">
              Leveraging Machine Learning to predict trends and automate workflows. From cleaning complex datasets to training neural networks,
              my goal is to make data speak.
            </p>
          </section>
        </div>

        {/* Footer */}
        <div className="bg-gray-50 p-8 border-t text-center text-gray-500 text-sm">
          <p>&copy; 2025 Portfolio OS. Designed with React & Tailwind.</p>
        </div>
      </div>
    </div>
  );
};

const TerminalContent = () => {
  const [lines, setLines] = useState([
    { text: "Last login: " + new Date().toUTCString() + " on ttys000", color: "text-gray-400" },
    { text: "Welcome to PortfolioOS v1.0.0", color: "text-green-400" },
    { text: "Type 'help' to see available commands.", color: "text-gray-400" },
  ]);
  const [input, setInput] = useState("");
  const bottomRef = useRef<null | HTMLDivElement>(null);

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') {
      const command = input.trim().toLowerCase();
      const newLines = [...lines, { text: `$ ${input}`, color: "text-white" }];

      if (command === 'help') {
        newLines.push({ text: "Available commands: help, whoami, projects, contact, clear, skills", color: "text-yellow-300" });
      } else if (command === 'whoami') {
        newLines.push({ text: "A curious developer bridging Tech, Finance, and AI.", color: "text-blue-300" });
      } else if (command === 'skills') {
        newLines.push({ text: "React, TypeScript, Python, Pandas, Financial Modeling, Strategic Consulting", color: "text-purple-300" });
      } else if (command === 'projects') {
        newLines.push({ text: "Listing projects... [Access Finder for details]", color: "text-green-300" });
      } else if (command === 'clear') {
        setLines([]);
        setInput("");
        return;
      } else if (command !== '') {
        newLines.push({ text: `command not found: ${command}`, color: "text-red-400" });
      }

      setLines(newLines);
      setInput("");
    }
  };

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [lines]);

  return (
    <div className="bg-[#1e1e1e] h-full p-4 font-mono text-sm overflow-y-auto rounded-b-lg text-gray-200" onClick={(e) => e.stopPropagation()}>
      {lines.map((line, i) => (
        <div key={i} className={`${line.color} mb-1`}>{line.text}</div>
      ))}
      <div className="flex items-center text-white">
        <span className="mr-2 text-green-500">$</span>
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={handleKeyDown}
          className="bg-transparent border-none outline-none flex-1 focus:ring-0 cursor-text"
          autoFocus
        />
      </div>
      <div ref={bottomRef} />
    </div>
  );
};

const MailContent = () => {
  const email = 'maanteckwani@gmail.com';
  const phone = '+91 9663807303';
  const linkedinUrl = 'https://www.linkedin.com/in/maan-teckwani-07487428a/'; // Update with your LinkedIn URL

  const handleEmailClick = () => {
    window.location.href = `mailto:${email}`;
  };

  const handlePhoneClick = () => {
    window.location.href = `tel:${phone}`;
  };

  return (
    <div className="flex flex-col h-full bg-white rounded-b-lg overflow-hidden">
      {/* Header */}
      <div className="h-12 border-b border-gray-200 flex items-center px-6 bg-white">
        <span className="font-semibold text-gray-700 text-sm">Contact Information</span>
      </div>

      {/* Main Content */}
      <div className="flex-1 flex items-center justify-center p-8">
        <div className="max-w-md w-full space-y-6">
          {/* Email */}
          <div 
            className="flex items-center space-x-4 p-4 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors cursor-pointer group"
            onClick={handleEmailClick}
          >
            <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center group-hover:bg-blue-200 transition-colors">
              <Mail size={24} className="text-blue-600" />
            </div>
            <div className="flex-1">
              <div className="text-xs text-gray-500 mb-1">Email</div>
              <div className="text-sm font-medium text-gray-800 select-text">{email}</div>
            </div>
            <ExternalLink size={16} className="text-gray-400 group-hover:text-gray-600" />
          </div>

          {/* Phone */}
          <div 
            className="flex items-center space-x-4 p-4 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors cursor-pointer group"
            onClick={handlePhoneClick}
          >
            <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center group-hover:bg-green-200 transition-colors">
              <Phone size={24} className="text-green-600" />
            </div>
            <div className="flex-1">
              <div className="text-xs text-gray-500 mb-1">Phone</div>
              <div className="text-sm font-medium text-gray-800 select-text">{phone}</div>
            </div>
            <ExternalLink size={16} className="text-gray-400 group-hover:text-gray-600" />
          </div>

          {/* LinkedIn */}
          <a
            href={linkedinUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center space-x-4 p-4 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors cursor-pointer group"
          >
            <div className="w-12 h-12 bg-blue-600 rounded-full flex items-center justify-center group-hover:bg-blue-700 transition-colors">
              <Linkedin size={24} className="text-white" />
            </div>
            <div className="flex-1">
              <div className="text-xs text-gray-500 mb-1">LinkedIn</div>
              <div className="text-sm font-medium text-gray-800">Connect on LinkedIn</div>
            </div>
            <ExternalLink size={16} className="text-gray-400 group-hover:text-gray-600" />
          </a>
        </div>
      </div>
    </div>
  );
};

// --- Main Window Component ---

const Window = ({
  windowState,
  activeId,
  onFocus,
  onClose,
  onMinimize,
  onMaximize,
  updatePosition
}: {
  windowState: WindowState;
  activeId: string | null;
  onFocus: () => void;
  onClose: () => void;
  onMinimize: () => void;
  onMaximize: () => void;
  updatePosition: (id: string, x: number, y: number) => void;
}) => {
  const isDragging = useRef(false);
  const dragOffset = useRef({ x: 0, y: 0 });
  const isActive = activeId === windowState.id;

  const handleMouseDown = (e: React.MouseEvent) => {
    e.stopPropagation(); // Prevent event bubbling
    onFocus();
    isDragging.current = true;
    dragOffset.current = {
      x: e.clientX - windowState.position.x,
      y: e.clientY - windowState.position.y
    };
  };

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      if (!isDragging.current) return;
      if (windowState.isMaximized) return;

      const newX = e.clientX - dragOffset.current.x;
      const newY = e.clientY - dragOffset.current.y;
      updatePosition(windowState.id, newX, newY);
    };

    const handleMouseUp = () => {
      isDragging.current = false;
    };

    if (isActive) { // Only attach listeners if this window is active (optimization)
      window.addEventListener('mousemove', handleMouseMove);
      window.addEventListener('mouseup', handleMouseUp);
    }

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('mouseup', handleMouseUp);
    };
  }, [isActive, windowState.id, windowState.isMaximized, updatePosition]);

  if (windowState.isMinimized) return null;

  const windowStyle: React.CSSProperties = {
    position: 'absolute',
    left: windowState.isMaximized ? 0 : windowState.position.x,
    top: windowState.isMaximized ? 32 : windowState.position.y, // 32px for menu bar
    width: windowState.isMaximized ? '100%' : windowState.size.width,
    height: windowState.isMaximized ? 'calc(100% - 80px)' : windowState.size.height, // Minus dock and menu
    zIndex: windowState.zIndex,
    transition: isDragging.current ? 'none' : 'width 0.3s, height 0.3s, left 0.3s, top 0.3s, transform 0.2s',
    transform: isActive ? 'scale(1)' : 'scale(0.98)',
    opacity: isActive ? 1 : 0.95,
  };

  let ContentComponent;
  switch (windowState.type) {
    case 'finder': ContentComponent = FinderContent; break;
    case 'safari': ContentComponent = SafariContent; break;
    case 'terminal': ContentComponent = TerminalContent; break;
    case 'contact': ContentComponent = MailContent; break;
    default: ContentComponent = () => <div className="p-10 text-center text-gray-500">Under Construction</div>;
  }

  return (
    <div
      style={windowStyle}
      className="flex flex-col rounded-xl overflow-hidden shadow-2xl bg-white/80 backdrop-blur-2xl border border-white/20"
      onMouseDown={onFocus}
    >
      {/* Title Bar */}
      <div
        className="h-10 bg-gray-200/50 backdrop-blur-md border-b border-gray-300/50 flex items-center px-4 select-none cursor-default"
        onMouseDown={handleMouseDown}
      >
        <TrafficLights onClose={onClose} onMinimize={onMinimize} onMaximize={onMaximize} />
        <div className="flex-1 text-center text-sm font-semibold text-gray-700 opacity-80">{windowState.title}</div>
        <div className="w-14"></div> {/* Spacer to center title */}
      </div>

      {/* Content Area */}
      <div className="flex-1 relative overflow-hidden">
        <ContentComponent />
      </div>
    </div>
  );
};

// --- Main App Component ---

export default function Portfolio() {
  const [windows, setWindows] = useState<Record<string, WindowState>>({
    'safari': {
      id: 'safari',
      isOpen: false,
      isMinimized: false,
      isMaximized: false,
      position: { x: 100, y: 80 },
      size: { width: 900, height: 600 },
      zIndex: 10,
      title: 'Safari - About Me',
      type: 'safari'
    },
    'finder': {
      id: 'finder',
      isOpen: false,
      isMinimized: false,
      isMaximized: false,
      position: { x: 150, y: 120 },
      size: { width: 800, height: 500 },
      zIndex: 9,
      title: 'Finder',
      type: 'finder'
    },
    'terminal': {
      id: 'terminal',
      isOpen: false,
      isMinimized: false,
      isMaximized: false,
      position: { x: 300, y: 200 },
      size: { width: 600, height: 400 },
      zIndex: 8,
      title: 'Terminal - zsh',
      type: 'terminal'
    },
    'mail': {
      id: 'mail',
      isOpen: false,
      isMinimized: false,
      isMaximized: false,
      position: { x: 350, y: 150 },
      size: { width: 800, height: 600 },
      zIndex: 11,
      title: 'Contact',
      type: 'contact'
    }
  });

  const [activeId, setActiveId] = useState<string | null>(null);
  const [maxZIndex, setMaxZIndex] = useState(10);
  const [currentTime, setCurrentTime] = useState(new Date());

  // Clock
  useEffect(() => {
    const timer = setInterval(() => setCurrentTime(new Date()), 60000);
    return () => clearInterval(timer);
  }, []);

  const formatTime = (date: Date) => {
    return date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', hour12: false });
  };

  const formatDate = (date: Date) => {
    return date.toLocaleDateString([], { weekday: 'short', month: 'short', day: 'numeric' });
  };

  // Window Management Logic
  const focusWindow = (id: string) => {
    if (activeId === id) return;
    const newZ = maxZIndex + 1;
    setMaxZIndex(newZ);
    setActiveId(id);
    setWindows(prev => ({
      ...prev,
      [id]: { ...prev[id], zIndex: newZ, isMinimized: false }
    }));
  };

  const toggleWindow = (id: string) => {
    const win = windows[id];
    if (win.isOpen && !win.isMinimized) {
      if (activeId === id) {
        // If active, minimize
        setWindows(prev => ({ ...prev, [id]: { ...prev[id], isMinimized: true } }));
        setActiveId(null);
      } else {
        // If open but not active, focus it
        focusWindow(id);
      }
    } else if (win.isMinimized) {
      // Restore
      setWindows(prev => ({ ...prev, [id]: { ...prev[id], isMinimized: false } }));
      focusWindow(id);
    } else {
      // Open new
      setWindows(prev => ({ ...prev, [id]: { ...prev[id], isOpen: true, isMinimized: false } }));
      focusWindow(id);
    }
  };

  const closeWindow = (id: string) => {
    setWindows(prev => ({ ...prev, [id]: { ...prev[id], isOpen: false } }));
    if (activeId === id) setActiveId(null);
  };

  const maximizeWindow = (id: string) => {
    setWindows(prev => ({ ...prev, [id]: { ...prev[id], isMaximized: !prev[id].isMaximized } }));
    focusWindow(id);
  };

  const updatePosition = (id: string, x: number, y: number) => {
    setWindows(prev => ({
      ...prev,
      [id]: { ...prev[id], position: { x, y } }
    }));
  };

  // Apps Configuration for FloatingDock
  const dockItems = [
    {
      title: 'Projects',
      icon: <Folder className="h-full w-full text-white" />,
      onClick: () => toggleWindow('finder'),
    },
    {
      title: 'About me',
      icon: <Globe className="h-full w-full text-white" />,
      onClick: () => toggleWindow('safari'),
    },
    {
      title: 'Terminal',
      icon: <Terminal className="h-full w-full text-white" />,
      onClick: () => toggleWindow('terminal'),
    },
    {
      title: 'Contact',
      icon: <Mail className="h-full w-full text-white" />,
      onClick: () => toggleWindow('mail'),
    },
    {
      title: 'Github',
      icon: <Github className="h-full w-full text-white" />,
      onClick: () => window.open('https://github.com', '_blank'),
    },
  ];

  return (
    <div
      className="h-screen w-screen overflow-hidden bg-cover bg-center font-sans select-none relative text-gray-900"
      style={{
        backgroundImage: 'url("https://images.unsplash.com/photo-1477346611705-65d1883cee1e?q=80&w=3270&auto=format&fit=crop")',
      }}
    >
      {/* Top Menu Bar */}
      <div className="h-8 bg-white/30 backdrop-blur-xl flex items-center justify-between px-4 text-xs font-medium text-white shadow-sm z-50 relative">
        <div className="flex items-center space-x-4">
          <span className="font-bold text-lg"></span>
          <span className="font-bold hidden sm:inline">Finder</span>
          <span className="hidden sm:inline">File</span>
          <span className="hidden sm:inline">Edit</span>
          <span className="hidden sm:inline">View</span>
          <span className="hidden sm:inline">Go</span>
          <span className="hidden sm:inline">Window</span>
          <span className="hidden sm:inline">Help</span>
        </div>
        <div className="flex items-center space-x-4">
          <div className="hidden sm:flex items-center space-x-3">
            <Battery size={16} />
            <Wifi size={16} />
            <Search size={16} />
          </div>
          <div className="flex items-center space-x-2">
            <span>{formatDate(currentTime)}</span>
            <span>{formatTime(currentTime)}</span>
          </div>
        </div>
      </div>

      {/* Desktop Icons (Clickable) */}
      <div className="absolute top-10 right-4 flex flex-col items-end space-y-6 p-2 z-0">
        <div className="flex flex-col items-center group cursor-pointer" onClick={() => toggleWindow('finder')}>
          <div className="w-16 h-16 bg-white/20 backdrop-blur-sm rounded-lg flex items-center justify-center mb-1 border border-white/10 group-hover:bg-white/30 transition-colors shadow-lg">
            <Folder className="text-blue-200 w-10 h-10" />
          </div>
          <span className="text-white text-xs font-medium px-2 py-1 rounded bg-black/20 backdrop-blur-sm">Tech Projects</span>
        </div>
        <div className="flex flex-col items-center group cursor-pointer" onClick={() => toggleWindow('finder')}>
          <div className="w-16 h-16 bg-white/20 backdrop-blur-sm rounded-lg flex items-center justify-center mb-1 border border-white/10 group-hover:bg-white/30 transition-colors shadow-lg">
            <Briefcase className="text-orange-200 w-10 h-10" />
          </div>
          <span className="text-white text-xs font-medium px-2 py-1 rounded bg-black/20 backdrop-blur-sm">Consulting</span>
        </div>
      </div>

      {/* Windows Area */}
      <div className="relative w-full h-full z-10">
        {Object.values(windows).map(win => (
          win.isOpen && (
            <Window
              key={win.id}
              windowState={win}
              activeId={activeId}
              onFocus={() => focusWindow(win.id)}
              onClose={() => closeWindow(win.id)}
              onMinimize={() => toggleWindow(win.id)}
              onMaximize={() => maximizeWindow(win.id)}
              updatePosition={updatePosition}
            />
          )
        ))}
      </div>

      {/* Floating Dock */}
      <FloatingDock items={dockItems} />
    </div>
  );
}