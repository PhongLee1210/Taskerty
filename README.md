# Taskerty

A collaborative real-time task management application built with modern web technologies. Taskerty enables teams to manage, track, and collaborate on tasks seamlessly with live updates and presence awareness.

## Features

- **Real-time Collaboration** - See team members' activities and presence in real-time
- **Task Management** - Create, edit, and organize tasks with difficulty and priority levels
- **Live Presence** - View who's online and track their activity
- **Responsive Design** - Mobile-first UI that works on all devices
- **Type-Safe** - Built with TypeScript for robust code quality

## Tech Stack

- **Framework**: [Next.js 15](https://nextjs.org/) with App Router
- **Real-time**: [Liveblocks](https://liveblocks.io/) for collaborative state management
- **UI Components**: [shadcn/ui](https://ui.shadcn.com/) + [Radix UI](https://www.radix-ui.com/)
- **Styling**: [Tailwind CSS 4](https://tailwindcss.com/) with mobile-first design
- **Language**: [TypeScript](https://www.typescriptlang.org/)
- **Package Manager**: [Bun](https://bun.sh/)
- **Icons**: [Lucide React](https://lucide.dev/)
- **Validation**: [Zod](https://zod.dev/)

## Getting Started

### Prerequisites

- Node.js 20 or higher
- Bun 1.1.0 or higher
- A [Liveblocks](https://liveblocks.io/) account and API key

### Installation

1. Clone the repository:

```bash
git clone <repository-url>
cd taskerty
```

2. Ensure Node.js 20 is active:

```bash
nvm use 20
```

3. Install dependencies with Bun:

```bash
bun install
```

4. Set up environment variables:
   Create a `.env.local` file in the root directory:

```bash
NEXT_PUBLIC_LIVEBLOCKS_PUBLIC_KEY=<your-public-key>
LIVEBLOCKS_SECRET_KEY=<your-secret-key>
```

Get your keys from the [Liveblocks Dashboard](https://liveblocks.io/dashboard/apikeys).

### Running Locally

Start the development server:

```bash
bun run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser to see the application.

## Available Scripts

- `bun run dev` - Start development server
- `bun run build` - Build for production
- `bun run start` - Start production server
- `bun run lint` - Run ESLint
- `bun run format` - Format code with Prettier
- `bun run format:check` - Check code formatting

## Project Structure

```
taskerty/
├── app/
│   ├── api/                    # API routes
│   ├── components/             # React components
│   │   ├── common/             # Common reusable components
│   │   ├── dialogs/            # Dialog components
│   │   ├── members/            # Member-related components
│   │   ├── tasks/              # Task-related components
│   │   └── ui/                 # Core UI components (shadcn/ui)
│   ├── hooks/                  # Custom React hooks
│   ├── layout/                 # Layout components
│   ├── providers/              # Context providers
│   ├── utils/                  # Utility functions
│   ├── layout.tsx              # Root layout
│   ├── page.tsx                # Home page
│   └── globals.css             # Global styles
├── lib/                        # Shared utilities
├── liveblocks.config.ts        # Liveblocks type definitions
├── tailwind.config.ts          # Tailwind configuration
├── tsconfig.json               # TypeScript configuration
└── package.json                # Dependencies and scripts
```

## Environment Variables

The following environment variables are required:

| Variable                            | Description                   |
| ----------------------------------- | ----------------------------- |
| `NEXT_PUBLIC_LIVEBLOCKS_PUBLIC_KEY` | Public key for Liveblocks     |
| `LIVEBLOCKS_SECRET_KEY`             | Secret key for Liveblocks API |

## Development

### Code Quality

The project uses:

- **ESLint** for code linting
- **Prettier** with import sorting for code formatting
- **Tailwind CSS** for styling consistency

Format code before committing:

```bash
bun run format
```

### Design System

The UI follows a mobile-first design approach with:

- Semantic color tokens
- Consistent spacing (8px base unit)
- Responsive breakpoints (sm, md, lg, xl)
- Accessibility-first component design

## Deployment

### Deploy on Vercel

The easiest way to deploy Taskerty is on [Vercel](https://vercel.com/):

1. Push your code to GitHub
2. Connect your repository to Vercel
3. Set environment variables in Vercel dashboard
4. Deploy

For detailed instructions, see [Vercel Deployment Documentation](https://vercel.com/docs).

## License

This project is licensed under the Apache 2.0 License.

## Support

For issues and questions, please visit the [Liveblocks Documentation](https://liveblocks.io/docs).
