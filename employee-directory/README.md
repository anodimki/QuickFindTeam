# Employee Directory

A clean, responsive employee directory built with vanilla TypeScript, HTML5, and CSS3. Features real-time search and toggle between grid and table views.

## Features

- **Two View Modes**: Switch between grid cards and table layout
- **Real-Time Search**: Instantly filter employees by first or last name
- **Responsive Design**: Adapts beautifully to all screen sizes
- **Zero Dependencies**: Built with vanilla TypeScript, no frameworks
- **Modern UI**: Clean, professional design with smooth transitions

## Tech Stack

- TypeScript
- HTML5
- CSS3 (Flexbox & Grid)
- Vite (build tool)

## Getting Started

### Prerequisites

- Node.js (version 16 or higher)
- npm or yarn

### Installation

1. Navigate to the project directory:
```bash
cd employee-directory
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm run dev
```

4. Open your browser and visit the URL shown in the terminal (typically `http://localhost:5173`)

## Build for Production

To create a production build:

```bash
npm run build
```

The built files will be in the `dist` directory.

To preview the production build:

```bash
npm run preview
```

## Project Structure

```
employee-directory/
├── index.html          # Main HTML file
├── data.json           # Employee data
├── src/
│   ├── main.ts        # TypeScript application logic
│   └── style.css      # Styles
├── package.json
└── tsconfig.json
```

## Customization

### Adding Your Own Employee Data

Edit the `data.json` file to add, remove, or modify employee records. Each employee should have:

```json
{
    "id": 101,
    "firstName": "Sarah",
    "lastName": "Connor",
    "email": "sarah.connor@acmecorp.com",
    "jobTitle": "Security Lead",
    "department": "Operations",
    "imageUrl": "https://i.pravatar.cc/150?img=1"
},
```

### Styling

All styles are in `src/style.css`. CSS custom properties (variables) are defined at the top for easy theming:

```css
:root {
  --primary-color: #2563eb;
  --text-primary: #1f2937;
  /* ... more variables */
}
```