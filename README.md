# Smart NagarSeva - Civic Issue Reporting Platform

A full-stack Next.js application for reporting and managing civic issues with role-based dashboards for citizens, admins, and superadmins.

## 🚀 Features

### Public Features
- **Landing Page**: Hero section, live stats, how it works guide
- **Issue Reporting**: Comprehensive form for citizens to report issues
- **Issue Tracking**: Track issue status with tracking ID
- **Live Statistics**: Real-time community stats display

### Authentication & Authorization
- **NextAuth Integration**: Secure role-based authentication
- **Three User Roles**:
  - **Citizen**: Can report and track issues
  - **Admin**: Manages department-specific issues
  - **Superadmin**: Full system access and admin management

### Admin Dashboard Features
- **Dashboard Overview**: Assigned issues, performance metrics
- **Issue Management**: Update status, add notes, manage assignments
- **Reports & Analytics**: Department performance insights, recurring problem areas

### Superadmin Dashboard Features
- **System Overview**: Global statistics, heatmap visualization
- **Issue Management**: All issues across departments, assignment controls
- **Admin Management**: Add/remove admins, role management, department stats

## 🛠️ Tech Stack

- **Framework**: Next.js 14 (App Router)
- **Language**: TypeScript
- **Styling**: TailwindCSS
- **Authentication**: NextAuth.js
- **Icons**: Lucide React
- **Charts**: Recharts (ready for integration)
- **UI Components**: Custom reusable components

## 📁 Project Structure

```
src/
├── app/                    # Next.js App Router pages
│   ├── admin/             # Admin dashboard pages
│   ├── superadmin/        # Superadmin dashboard pages
│   ├── auth/              # Authentication pages
│   ├── report/            # Issue reporting page
│   └── track/             # Issue tracking page
├── components/            # Reusable UI components
│   ├── ui/               # Base UI components
│   └── layout/           # Layout components
├── lib/                  # Utilities and configurations
│   ├── api.ts            # Mock API layer
│   ├── auth.ts           # NextAuth configuration
│   └── utils.ts          # Utility functions
└── types/                # TypeScript type definitions
```

## 🚀 Getting Started

### Prerequisites
- Node.js 18+ 
- npm or yarn

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd civic-issue-platform
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Set up environment variables**
   ```bash
   cp .env.example .env.local
   ```
   
   Update `.env.local` with your values:
   ```env
   NEXTAUTH_URL=http://localhost:3000
   NEXTAUTH_SECRET=your-secret-key-here
   ```

4. **Run the development server**
   ```bash
   npm run dev
   ```

5. **Open your browser**
   Navigate to [http://localhost:3000](http://localhost:3000)

## 🔐 Demo Credentials

### Superadmin
- **Email**: `superadmin@city.gov`
- **Password**: `password`

### Admin
- **Email**: `admin@city.gov`
- **Password**: `password`

## 📱 Pages Overview

### Public Pages
- **`/`** - Landing page with hero, stats, and CTAs
- **`/report`** - Issue reporting form
- **`/track`** - Issue tracking by ID
- **`/auth/login`** - Admin/Superadmin login

### Admin Pages (`/admin/`)
- **`/dashboard`** - Overview of assigned issues
- **`/problems`** - Manage department issues
- **`/reports`** - Analytics and performance metrics

### Superadmin Pages (`/superadmin/`)
- **`/dashboard`** - System-wide overview with heatmap
- **`/problems`** - Manage all issues across departments
- **`/admins`** - Admin management and department stats

## 🔧 API Integration

The application currently uses a mock API layer (`src/lib/api.ts`) that simulates real API calls. This makes it easy to integrate with your FastAPI backend later:

### Key API Functions
- `getIssues()` - Fetch issues with optional filters
- `getDashboardStats()` - Get dashboard statistics
- `getAdminStats()` - Get admin-specific statistics
- `updateIssue()` - Update issue status/assignments
- `getAdmins()` - Fetch admin users
- `createAdmin()` - Add new admin users

### Integration Steps
1. Replace mock data in `src/lib/api.ts` with actual API calls
2. Update API endpoints to match your FastAPI routes
3. Adjust data structures if needed
4. Add error handling for network requests

## 🎨 UI Components

### Reusable Components
- **Button** - Multiple variants and sizes
- **Card** - Content containers with header/footer
- **Table** - Data tables with sorting/filtering
- **Modal** - Overlay dialogs
- **Badge** - Status indicators
- **Input/Select** - Form controls

### Layout Components
- **Navbar** - Navigation with role-based links
- **Footer** - Site footer with links
- **Sidebar** - Dashboard navigation

## 🔒 Security Features

- **Route Protection**: Middleware-based access control
- **Role-based Access**: Different dashboards per user role
- **Session Management**: Secure JWT-based authentication
- **Input Validation**: Form validation and sanitization

## 📊 Analytics & Reporting

### Admin Analytics
- Issue resolution rates
- Response time trends
- Category-wise breakdowns
- Recurring problem areas

### Superadmin Analytics
- System-wide statistics
- Department performance comparison
- Issue heatmap visualization
- Admin management metrics

## 🚀 Deployment

### Build for Production
```bash
npm run build
npm start
```

### Environment Variables for Production
```env
NEXTAUTH_URL=https://yourdomain.com
NEXTAUTH_SECRET=your-production-secret
```

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## 📝 License

This project is licensed under the MIT License.

## 🆘 Support

For support or questions, please contact the development team or create an issue in the repository.

---

**Smart NagarSeva - Built with ❤️ for better communities**