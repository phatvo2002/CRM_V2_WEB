# CRM V2 Web Application

A modern Customer Relationship Management (CRM) system built with Next.js, React, TypeScript, and Tailwind CSS.

## 🚀 Features

- **Customer Management** - Track and manage your customers
- **Deal Pipeline** - Manage sales opportunities through stages
- **Task Management** - Organize tasks and follow-ups
- **Contact Management** - Manage customer contacts
- **User Roles** - Different permission levels (Admin, Manager, User)
- **Responsive Design** - Works on desktop, tablet, and mobile

## 📋 Prerequisites

- Node.js 18.0 or higher
- npm or yarn package manager

## 🔧 Installation

1. Install dependencies:

```bash
npm install
```

2. Create environment file:

```bash
cp .env.example .env.local
```

3. Update `.env.local` with your configuration:

```env
NEXT_PUBLIC_API_URL=http://localhost:3001
```

## 🏃 Running the Application

### Development Mode

```bash
npm run dev
```

The application will be available at `http://localhost:3000`

### Production Build

```bash
npm run build
npm start
```

## 📁 Project Structure

```
src/
├── app/                 # Next.js app directory and layouts
├── components/          # Reusable React components
├── context/             # React Context for state management
├── hooks/               # Custom React hooks
├── lib/                 # Utility libraries and helpers
├── pages/               # Page components (if using pages dir)
├── store/               # Zustand store for global state
├── styles/              # Global CSS and Tailwind styles
├── types/               # TypeScript type definitions
└── utils/               # Utility functions
    ├── api.ts           # API client with axios
    ├── formatters.ts    # Data formatting utilities
    └── validation.ts    # Form and data validation

public/
├── images/              # Image assets
└── icons/               # Icon files
```

## 🛠️ Available Scripts

- `npm run dev` - Start development server with hot reload
- `npm run build` - Build for production
- `npm start` - Start production server
- `npm run lint` - Run ESLint to check code quality
- `npm run type-check` - Run TypeScript type checking
- `npm run format` - Format code with Prettier

## 📦 Main Dependencies

- **Next.js** - React framework for production
- **React** - UI library
- **TypeScript** - Type safety
- **Tailwind CSS** - Utility-first CSS framework
- **Axios** - HTTP client
- **Zustand** - State management
- **date-fns** - Date utilities

## 🎨 Styling

This project uses Tailwind CSS for styling. Custom utility classes are defined in `src/styles/globals.css`:

- `.container-lg` - Large container with max-width
- `.card` - Card component style
- `.btn-primary` - Primary button style
- `.badge` - Badge component styles

## 🔐 Environment Variables

See `.env.example` for all available environment variables.

## 📝 Code Standards

- **TypeScript** - Type-safe code
- **ESLint** - Code linting
- **Prettier** - Code formatting
- **React Best Practices** - Server and client components

## 🚢 Deployment

### Vercel (Recommended)

1. Push your code to GitHub
2. Connect your repository to Vercel
3. Deploy automatically on push

### Other Platforms

The application can be deployed to any Node.js hosting platform:

```bash
npm run build
```

Then deploy the `.next` directory and `node_modules`.

## 🐛 Troubleshooting

### Port Already in Use

Change the default port:

```bash
npm run dev -- -p 3001
```

### Module Not Found Errors

Clear Next.js cache and reinstall dependencies:

```bash
rm -rf .next node_modules
npm install
npm run dev
```

## 📚 Documentation

- [Next.js Documentation](https://nextjs.org/docs)
- [React Documentation](https://react.dev)
- [Tailwind CSS Documentation](https://tailwindcss.com/docs)
- [TypeScript Documentation](https://www.typescriptlang.org/docs)

## 📄 License

This project is licensed under the MIT License.

## 👨‍💻 Contributing

1. Fork the repository
2. Create feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to branch (`git push origin feature/AmazingFeature`)
5. Open Pull Request

## 📞 Support

For issues and questions, please create an issue in the repository.
