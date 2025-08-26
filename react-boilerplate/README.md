# React TypeScript Boilerplate

A production-ready React TypeScript boilerplate with best practices, internationalization, theme switching, and comprehensive tooling setup.

## 🚀 Features

- **TypeScript** - Full TypeScript support with strict configuration and no `any` usage
- **React 18** - Latest React with functional components and hooks
- **Vite** - Fast development and optimized production builds
- **Tailwind CSS** - Utility-first CSS framework with dark mode support
- **Internationalization** - Multi-language support with i18next
- **Theme Switching** - Light, dark, and system theme modes
- **React Router** - Client-side routing with TypeScript support
- **Form Handling** - React Hook Form with Yup validation
- **State Management** - Zustand for global state with persistence
- **API Service** - Centralized API calling service with retry logic
- **Error Boundaries** - Graceful error handling and recovery
- **Logging** - Comprehensive logging system with different levels
- **Testing** - Jest and React Testing Library setup
- **Code Quality** - ESLint, Prettier, and TypeScript strict mode
- **Environment Variables** - Proper configuration management

## 📦 Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd react-boilerplate
```

2. Install dependencies:
```bash
npm install
```

3. Copy environment variables:
```bash
cp env.example .env
```

4. Start the development server:
```bash
npm run dev
```

## 🛠️ Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run test` - Run tests
- `npm run test:watch` - Run tests in watch mode
- `npm run test:coverage` - Run tests with coverage
- `npm run lint` - Run ESLint
- `npm run lint:fix` - Fix ESLint errors
- `npm run format` - Format code with Prettier
- `npm run format:check` - Check code formatting
- `npm run type-check` - Run TypeScript type checking

## 🏗️ Project Structure

```
src/
├── components/          # Reusable UI components
│   ├── ui/             # Basic UI components (Button, Input, etc.)
│   ├── pages/          # Page components
│   └── ErrorBoundary.tsx
├── contexts/           # React contexts
│   ├── ThemeContext.tsx
│   └── LanguageContext.tsx
├── hooks/              # Custom React hooks
├── stores/             # Zustand stores
│   └── appStore.ts
├── services/           # API and external services
│   └── api.ts
├── utils/              # Utility functions
│   ├── index.ts
│   └── logger.ts
├── types/              # TypeScript type definitions
│   └── index.ts
├── constants/          # Application constants
│   └── index.ts
├── i18n/               # Internationalization
│   ├── index.ts
│   └── locales/
├── test/               # Test setup
│   └── setup.ts
├── __tests__/          # Test files
├── App.tsx             # Main app component
├── main.tsx            # App entry point
└── index.css           # Global styles
```

## 🌍 Internationalization

The boilerplate includes i18next for internationalization with support for:

- **English** (en) - Default language
- **Spanish** (es) - Español
- **French** (fr) - Français

### Adding a new language:

1. Create a new translation file in `src/i18n/locales/`
2. Add the language to `APP_CONFIG.SUPPORTED_LOCALES` in `src/constants/index.ts`
3. Update the language selector in the Layout component

### Using translations:

```tsx
import { useLanguage } from '@/contexts/LanguageContext';

const MyComponent = () => {
  const { t } = useLanguage();
  
  return <h1>{t('common.welcome')}</h1>;
};
```

## 🎨 Theming

The boilerplate supports three theme modes:

- **Light** - Light theme
- **Dark** - Dark theme  
- **System** - Follows system preference

### Using theme context:

```tsx
import { useTheme } from '@/contexts/ThemeContext';

const MyComponent = () => {
  const { theme, setTheme, isDark } = useTheme();
  
  return (
    <button onClick={() => setTheme('dark')}>
      Switch to Dark Mode
    </button>
  );
};
```

## 📝 Form Handling

Forms are handled with React Hook Form and Yup validation:

```tsx
import { useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import * as yup from 'yup';

const schema = yup.object({
  email: yup.string().email().required(),
  password: yup.string().min(8).required(),
});

const MyForm = () => {
  const { register, handleSubmit, formState: { errors } } = useForm({
    resolver: yupResolver(schema),
  });

  const onSubmit = (data) => {
    console.log(data);
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)}>
      <Input {...register('email')} error={errors.email?.message} />
      <Input {...register('password')} type="password" error={errors.password?.message} />
      <Button type="submit">Submit</Button>
    </form>
  );
};
```

## 🔄 State Management

Global state is managed with Zustand:

```tsx
import { useAppStore } from '@/stores/appStore';

const MyComponent = () => {
  const user = useAppStore((state) => state.user);
  const setUser = useAppStore((state) => state.setUser);
  
  return <div>Welcome, {user?.name}</div>;
};
```

## 🌐 API Service

The centralized API service provides:

- Automatic retry logic
- Request/response logging
- Error handling
- TypeScript support
- Authentication headers

```tsx
import { apiService } from '@/services/api';

// GET request
const data = await apiService.get<User[]>('/users');

// POST request
const user = await apiService.post<User>('/users', { name: 'John' });

// PUT request
const updatedUser = await apiService.put<User>('/users/1', { name: 'Jane' });

// DELETE request
await apiService.delete('/users/1');
```

## 🧪 Testing

The boilerplate includes comprehensive testing setup:

```tsx
import { render, screen, fireEvent } from '@testing-library/react';
import { Button } from '@/components/ui/Button';

describe('Button', () => {
  it('renders correctly', () => {
    render(<Button>Click me</Button>);
    expect(screen.getByRole('button')).toBeInTheDocument();
  });

  it('calls onClick when clicked', () => {
    const handleClick = jest.fn();
    render(<Button onClick={handleClick}>Click me</Button>);
    
    fireEvent.click(screen.getByRole('button'));
    expect(handleClick).toHaveBeenCalled();
  });
});
```

## 🔧 Configuration

### Environment Variables

Create a `.env` file based on `env.example`:

```env
# API Configuration
VITE_API_BASE_URL=http://localhost:3001/api
VITE_API_TIMEOUT=10000

# Feature Flags
VITE_ENABLE_ANALYTICS=false
VITE_ENABLE_DEBUG_MODE=false

# App Configuration
VITE_APP_NAME=React Boilerplate
VITE_DEFAULT_LOCALE=en
VITE_SUPPORTED_LOCALES=en,es,fr
```

### TypeScript Configuration

The project uses strict TypeScript configuration with:

- No implicit any
- Strict null checks
- No unused variables
- Exact optional property types

### ESLint Configuration

ESLint is configured with:

- TypeScript support
- React hooks rules
- Accessibility rules
- Import ordering
- Prettier integration

## 🚀 Deployment

### Build for Production

```bash
npm run build
```

The build output will be in the `dist/` directory.

### Environment-Specific Builds

Create environment-specific files:
- `.env.production` for production
- `.env.staging` for staging
- `.env.development` for development

## 📚 Best Practices

This boilerplate follows these best practices:

- **SOLID Principles** - Single responsibility, open/closed, etc.
- **DRY** - Don't repeat yourself
- **KISS** - Keep it simple, stupid
- **No Magic Numbers/Strings** - All constants are defined
- **Proper Error Handling** - Comprehensive error boundaries and logging
- **Type Safety** - Strict TypeScript configuration
- **Code Organization** - Clear folder structure and file separation
- **Documentation** - Comprehensive code comments and README

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests for new functionality
5. Ensure all tests pass
6. Submit a pull request

## 📄 License

This project is licensed under the MIT License - see the LICENSE file for details.

## 🆘 Support

If you have any questions or need help, please:

1. Check the documentation
2. Search existing issues
3. Create a new issue with a clear description

---

Built with ❤️ using modern React and TypeScript best practices. 