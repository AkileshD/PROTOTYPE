# MindCare - Mental Health Platform

A comprehensive React + Next.js application for mental health support, featuring role-based authentication, AI chatbot assistance, resource management, and professional tools.

## 🌟 Features

### Core Functionality
- **Role-Based Authentication**: Support for Students, Counsellors, Therapists, Volunteers, and Admins
- **AI Mental Health Assistant**: Intelligent chatbot for 24/7 support and guidance
- **Resource Hub**: Curated mental health resources with search and categorization
- **Admin Panel**: Content management system for professionals
- **Responsive Design**: Mobile-first approach with beautiful UI/UX

### User Roles & Permissions
- **Students**: Access resources, chat with AI, join community discussions
- **Counsellors/Therapists**: Manage resources, access admin tools, professional dashboard
- **Volunteers**: Community support features, resource access
- **Admins**: Full platform management, analytics, user administration

### Security Features
- Protected routes with role-based access control
- Security headers (XSS protection, content type options, frame options)
- Input validation and sanitization
- Error boundaries and comprehensive error handling

## 🚀 Getting Started

### Prerequisites
- Node.js 18+ 
- npm or yarn package manager

### Installation

1. **Clone the repository**
   \`\`\`bash
   git clone <repository-url>
   cd mindcare-platform
   \`\`\`

2. **Install dependencies**
   \`\`\`bash
   npm install
   # or
   yarn install
   \`\`\`

3. **Start the development server**
   \`\`\`bash
   npm run dev
   # or
   yarn dev
   \`\`\`

4. **Open your browser**
   Navigate to [http://localhost:3000](http://localhost:3000)

## 📁 Project Structure

\`\`\`
mindcare-platform/
├── app/                          # Next.js App Router
│   ├── auth/                     # Authentication pages
│   │   ├── signin/page.tsx       # Sign in page
│   │   └── signup/page.tsx       # Sign up with role selection
│   ├── admin/                    # Admin panel
│   │   └── resources/page.tsx    # Resource management
│   ├── chat/page.tsx             # AI chatbot interface
│   ├── dashboard/page.tsx        # User dashboard
│   ├── profile/page.tsx          # Profile management
│   ├── resources/page.tsx        # Public resource hub
│   ├── layout.tsx                # Root layout with providers
│   ├── page.tsx                  # Landing page
│   ├── not-found.tsx             # 404 error page
│   ├── error.tsx                 # Error boundary page
│   └── globals.css               # Global styles
├── components/                   # Reusable components
│   ├── ui/                       # shadcn/ui components
│   ├── chat-interface.tsx        # Chat UI components
│   ├── navigation.tsx            # Main navigation
│   ├── protected-route.tsx       # Route protection
│   └── error-boundary.tsx        # Error handling
├── hooks/                        # Custom React hooks
│   └── use-auth.tsx              # Authentication hook
├── lib/                          # Utility libraries
│   ├── auth.ts                   # Authentication service
│   ├── ai-service.ts             # AI chatbot service
│   ├── resource-service.ts       # Resource management
│   └── utils.ts                  # Utility functions
├── scripts/                      # Database scripts
│   └── 01-create-database-schema.sql
├── public/                       # Static assets
├── middleware.ts                 # Next.js middleware
└── next.config.mjs               # Next.js configuration
\`\`\`

## 🔐 Authentication System

### Mock Authentication
The platform uses a mock authentication system for development:

**Demo Accounts:**
- **Student**: `student@example.com`
- **Counsellor**: `counsellor@example.com`
- Password: Any password (mock system)

### Role-Based Access
- **Public Routes**: Landing page, sign in/up
- **Protected Routes**: Dashboard, chat, resources, profile
- **Admin Routes**: Resource management, analytics (counsellors, therapists, admins only)

## 🤖 AI Assistant

### Features
- Empathetic mental health support responses
- Session management with conversation history
- Typing indicators and real-time messaging
- Mobile-responsive chat interface

### Mock AI Service
The AI service provides pre-written empathetic responses for development. In production, integrate with:
- OpenAI GPT models
- Anthropic Claude
- Custom fine-tuned models

## 📚 Resource Management

### Content Types
- **Articles**: Written mental health content
- **Videos**: Educational and therapeutic videos
- **Audio**: Guided meditations, podcasts
- **Documents**: PDFs, worksheets, forms
- **Links**: External resources and tools

### Categories
- Anxiety & Stress
- Depression
- Mindfulness & Meditation
- Relationships
- Self-Care
- Crisis Support

### Admin Features
- Create, edit, delete resources
- Publish/unpublish content
- View analytics (view counts, engagement)
- Tag and categorize content

## 🎨 Design System

### Color Palette
- **Primary**: Calming blue (#89CFF0)
- **Secondary**: Soft pink (#FFC1CC)
- **Accent**: Muted teal, green variants
- **Neutrals**: White, grays, off-whites

### Typography
- **Headings**: GeistSans (400, 600, 700 weights)
- **Body**: GeistSans (400, 500 weights)
- **Code**: GeistMono

### Components
Built with shadcn/ui and Tailwind CSS:
- Consistent spacing and sizing
- Accessible color contrasts
- Mobile-first responsive design
- Smooth animations and transitions

## 🛡️ Security Measures

### Headers
- X-Frame-Options: DENY
- X-Content-Type-Options: nosniff
- X-XSS-Protection: 1; mode=block
- Referrer-Policy: strict-origin-when-cross-origin
- Permissions-Policy: Restricted camera, microphone, geolocation

### Route Protection
- Client-side route guards
- Role-based access control
- Automatic redirects for unauthorized access

### Error Handling
- Global error boundaries
- Custom 404 and error pages
- Development vs production error display
- Comprehensive logging

## 🚀 Deployment

### Vercel (Recommended)
1. **Connect to Vercel**
   \`\`\`bash
   npm i -g vercel
   vercel
   \`\`\`

2. **Environment Variables**
   Set up any required environment variables in Vercel dashboard

3. **Deploy**
   \`\`\`bash
   vercel --prod
   \`\`\`

### Other Platforms
The application can be deployed to any platform supporting Next.js:
- Netlify
- Railway
- DigitalOcean App Platform
- AWS Amplify

## 🔧 Configuration

### Environment Variables
\`\`\`env
# Optional: Add any API keys or configuration
NEXT_PUBLIC_APP_URL=https://your-domain.com
\`\`\`

### Database Integration
To connect a real database (Supabase recommended):

1. **Install Supabase**
   \`\`\`bash
   npm install @supabase/supabase-js @supabase/ssr
   \`\`\`

2. **Update Authentication**
   Replace mock auth service with Supabase Auth

3. **Run Database Scripts**
   Execute SQL scripts in `scripts/` folder

## 📱 Mobile Support

- Fully responsive design
- Touch-friendly interfaces
- Mobile navigation patterns
- Optimized performance

## 🧪 Testing

### Manual Testing Checklist
- [ ] User registration with all roles
- [ ] Authentication flow (sign in/out)
- [ ] Role-based route access
- [ ] Chat interface functionality
- [ ] Resource browsing and search
- [ ] Admin resource management
- [ ] Mobile responsiveness
- [ ] Error handling

### Automated Testing (Future)
Consider adding:
- Jest + React Testing Library
- Cypress for E2E testing
- Playwright for cross-browser testing

## 🤝 Contributing

### Development Workflow
1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

### Code Standards
- TypeScript for type safety
- ESLint + Prettier for code formatting
- Consistent component patterns
- Accessible UI components

## 📄 License

This project is licensed under the MIT License - see the LICENSE file for details.

## 🆘 Support

### Getting Help
- Check the documentation above
- Review error messages in development mode
- Open an issue for bugs or feature requests

### Crisis Resources
This platform is for general mental health support. For immediate crisis support:
- **US**: 988 Suicide & Crisis Lifeline
- **UK**: 116 123 Samaritans
- **Emergency**: Call local emergency services

## 🔮 Future Enhancements

### Planned Features
- Real-time messaging between users and professionals
- Video call integration
- Advanced analytics dashboard
- Mobile app (React Native)
- Multi-language support
- Integration with wearable devices
- Appointment scheduling system
- Group therapy sessions

### Technical Improvements
- Real database integration (Supabase/PostgreSQL)
- Advanced AI integration (OpenAI, Anthropic)
- Push notifications
- Offline support (PWA)
- Advanced caching strategies
- Performance monitoring
- Automated testing suite

---

**Built with ❤️ for mental health awareness and support**
