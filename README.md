# Portfolio OS

A modern, macOS-inspired portfolio website built with React, TypeScript, and Tailwind CSS. This interactive portfolio simulates a desktop environment where visitors can explore projects, view information, and interact with different "applications" through a beautiful floating dock interface.

## Features

- 🖥️ **macOS-inspired UI** - Desktop simulation with window management
- 🎯 **Interactive Dock** - Floating dock with smooth animations and hover effects
- 📁 **Project Explorer** - Browse projects organized in folders with direct links
- 🌐 **About Me** - Safari-style browser window showcasing your background
- 💻 **Terminal** - Interactive terminal with custom commands
- 📧 **Contact** - Clean contact information display
- 🎨 **Glassmorphism Design** - Modern glassmorphic UI with backdrop blur effects
- ⚡ **Fast & Responsive** - Built with Vite for optimal performance

## Tech Stack

- **React 19** - UI library
- **TypeScript** - Type safety
- **Vite** - Build tool and dev server
- **Tailwind CSS** - Styling
- **Lucide React** - Icons

## Getting Started

### Prerequisites

- Node.js (v18 or higher)
- npm or yarn

### Installation

1. Clone the repository:
```bash
git clone https://github.com/your-username/my-portfolio.git
cd my-portfolio
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm run dev
```

4. Open your browser and navigate to `http://localhost:5173`

### Build for Production

```bash
npm run build
```

The production build will be in the `dist` directory.

## Project Structure

```
src/
├── components/
│   └── ui/
│       └── floating-dock.tsx    # Floating dock component
├── lib/
│   └── utils.ts                 # Utility functions
├── App.tsx                      # Main application component
└── main.tsx                     # Entry point
```

## Customization

- Update project links in `src/App.tsx` (fileSystem object)
- Modify contact information in `MailContent` component
- Customize colors and styling in Tailwind classes
- Add/remove dock items in the `dockItems` array

## License

MIT

## Contact

- Email: maanteckwani@gmail.com
- LinkedIn: [Your LinkedIn Profile](https://www.linkedin.com/in/maan-teckwani-07487428a/)
