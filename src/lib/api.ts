import { 
  Issue, 
  User, 
  Department, 
  DashboardStats, 
  AdminStats, 
  HeatmapData, 
  FilterOptions, 
  ApiResponse, 
  PaginatedResponse 
} from '@/types';

// Mock data
const mockUsers: User[] = [
  {
    id: '1',
    email: 'admin@city.gov',
    name: 'John Admin',
    role: 'admin',
    department: 'Public Works',
    createdAt: new Date('2024-01-01'),
    updatedAt: new Date('2024-01-01'),
  },
  {
    id: '2',
    email: 'superadmin@city.gov',
    name: 'Jane Superadmin',
    role: 'superadmin',
    department: 'City Management',
    createdAt: new Date('2024-01-01'),
    updatedAt: new Date('2024-01-01'),
  },
  {
    id: '3',
    email: 'admin2@city.gov',
    name: 'Bob Admin',
    role: 'admin',
    department: 'Transportation',
    createdAt: new Date('2024-01-01'),
    updatedAt: new Date('2024-01-01'),
  },
];

const mockIssues: Issue[] = [
  {
    id: '1',
    title: 'Pothole on Main Street',
    description: 'Large pothole causing traffic issues',
    category: 'Road Maintenance',
    priority: 'high',
    status: 'pending',
    location: {
      address: '123 Main Street, City',
      coordinates: { lat: 40.7128, lng: -74.0060 }
    },
    reporterId: 'citizen1',
    reporterName: 'John Citizen',
    reporterEmail: 'john@email.com',
    assignedAdminId: '1',
    assignedAdminName: 'John Admin',
    department: 'Public Works',
    createdAt: new Date('2024-01-15'),
    updatedAt: new Date('2024-01-15'),
    notes: 'Reported by citizen',
  },
  {
    id: '2',
    title: 'Broken Traffic Light',
    description: 'Traffic light not working at intersection',
    category: 'Traffic Management',
    priority: 'urgent',
    status: 'in_progress',
    location: {
      address: '456 Oak Avenue, City',
      coordinates: { lat: 40.7589, lng: -73.9851 }
    },
    reporterId: 'citizen2',
    reporterName: 'Jane Citizen',
    reporterEmail: 'jane@email.com',
    assignedAdminId: '3',
    assignedAdminName: 'Bob Admin',
    department: 'Transportation',
    createdAt: new Date('2024-01-14'),
    updatedAt: new Date('2024-01-16'),
    notes: 'Technician dispatched',
  },
  {
    id: '3',
    title: 'Street Light Out',
    description: 'Street light not working on residential street',
    category: 'Public Utilities',
    priority: 'medium',
    status: 'resolved',
    location: {
      address: '789 Pine Street, City',
      coordinates: { lat: 40.7505, lng: -73.9934 }
    },
    reporterId: 'citizen3',
    reporterName: 'Mike Citizen',
    reporterEmail: 'mike@email.com',
    assignedAdminId: '1',
    assignedAdminName: 'John Admin',
    department: 'Public Works',
    createdAt: new Date('2024-01-10'),
    updatedAt: new Date('2024-01-12'),
    resolvedAt: new Date('2024-01-12'),
    notes: 'Light replaced successfully',
  },
];

const mockDepartments: Department[] = [
  {
    id: '1',
    name: 'Public Works',
    description: 'Roads, utilities, and infrastructure',
    adminCount: 2,
    totalIssues: 45,
    resolvedIssues: 38,
    pendingIssues: 7,
    avgResponseTime: 24,
  },
  {
    id: '2',
    name: 'Transportation',
    description: 'Traffic management and public transit',
    adminCount: 1,
    totalIssues: 32,
    resolvedIssues: 28,
    pendingIssues: 4,
    avgResponseTime: 18,
  },
  {
    id: '3',
    name: 'Parks & Recreation',
    description: 'Public parks and recreational facilities',
    adminCount: 1,
    totalIssues: 18,
    resolvedIssues: 15,
    pendingIssues: 3,
    avgResponseTime: 36,
  },
];

// API functions
export const api = {
  // Auth functions
  async login(email: string, password: string): Promise<ApiResponse<User>> {
    // Simulate API delay
    await new Promise(resolve => setTimeout(resolve, 1000));
    
    const user = mockUsers.find(u => u.email === email);
    if (user) {
      return { data: user, success: true };
    }
    return { data: null as any, success: false, message: 'Invalid credentials' };
  },

  // Issue functions
  async getIssues(filters?: FilterOptions): Promise<ApiResponse<Issue[]>> {
    await new Promise(resolve => setTimeout(resolve, 500));
    
    let filteredIssues = [...mockIssues];
    
    if (filters?.status?.length) {
      filteredIssues = filteredIssues.filter(issue => 
        filters.status!.includes(issue.status)
      );
    }
    
    if (filters?.department?.length) {
      filteredIssues = filteredIssues.filter(issue => 
        filters.department!.includes(issue.department)
      );
    }
    
    if (filters?.priority?.length) {
      filteredIssues = filteredIssues.filter(issue => 
        filters.priority!.includes(issue.priority)
      );
    }
    
    return { data: filteredIssues, success: true };
  },

  async getIssueById(id: string): Promise<ApiResponse<Issue>> {
    await new Promise(resolve => setTimeout(resolve, 300));
    
    const issue = mockIssues.find(i => i.id === id);
    if (issue) {
      return { data: issue, success: true };
    }
    return { data: null as any, success: false, message: 'Issue not found' };
  },

  async createIssue(issue: Omit<Issue, 'id' | 'createdAt' | 'updatedAt'>): Promise<ApiResponse<Issue>> {
    await new Promise(resolve => setTimeout(resolve, 800));
    
    const newIssue: Issue = {
      ...issue,
      id: (mockIssues.length + 1).toString(),
      createdAt: new Date(),
      updatedAt: new Date(),
    };
    
    mockIssues.push(newIssue);
    return { data: newIssue, success: true };
  },

  async updateIssue(id: string, updates: Partial<Issue>): Promise<ApiResponse<Issue>> {
    await new Promise(resolve => setTimeout(resolve, 500));
    
    const index = mockIssues.findIndex(i => i.id === id);
    if (index !== -1) {
      mockIssues[index] = { ...mockIssues[index], ...updates, updatedAt: new Date() };
      return { data: mockIssues[index], success: true };
    }
    return { data: null as any, success: false, message: 'Issue not found' };
  },

  // User/Admin functions
  async getUsers(): Promise<ApiResponse<User[]>> {
    await new Promise(resolve => setTimeout(resolve, 300));
    return { data: mockUsers, success: true };
  },

  async getAdmins(): Promise<ApiResponse<User[]>> {
    await new Promise(resolve => setTimeout(resolve, 300));
    const admins = mockUsers.filter(u => u.role === 'admin' || u.role === 'superadmin');
    return { data: admins, success: true };
  },

  async createAdmin(admin: Omit<User, 'id' | 'createdAt' | 'updatedAt'>): Promise<ApiResponse<User>> {
    await new Promise(resolve => setTimeout(resolve, 800));
    
    const newAdmin: User = {
      ...admin,
      id: (mockUsers.length + 1).toString(),
      createdAt: new Date(),
      updatedAt: new Date(),
    };
    
    mockUsers.push(newAdmin);
    return { data: newAdmin, success: true };
  },

  async updateUserRole(id: string, role: string): Promise<ApiResponse<User>> {
    await new Promise(resolve => setTimeout(resolve, 500));
    
    const index = mockUsers.findIndex(u => u.id === id);
    if (index !== -1) {
      mockUsers[index] = { ...mockUsers[index], role: role as any, updatedAt: new Date() };
      return { data: mockUsers[index], success: true };
    }
    return { data: null as any, success: false, message: 'User not found' };
  },

  // Department functions
  async getDepartments(): Promise<ApiResponse<Department[]>> {
    await new Promise(resolve => setTimeout(resolve, 300));
    return { data: mockDepartments, success: true };
  },

  // Dashboard functions
  async getDashboardStats(): Promise<ApiResponse<DashboardStats>> {
    await new Promise(resolve => setTimeout(resolve, 500));
    
    const stats: DashboardStats = {
      totalIssues: mockIssues.length,
      activeIssues: mockIssues.filter(i => i.status === 'pending' || i.status === 'in_progress').length,
      resolvedIssues: mockIssues.filter(i => i.status === 'resolved' || i.status === 'closed').length,
      avgResponseTime: 22,
      issuesByStatus: {
        pending: mockIssues.filter(i => i.status === 'pending').length,
        in_progress: mockIssues.filter(i => i.status === 'in_progress').length,
        resolved: mockIssues.filter(i => i.status === 'resolved').length,
        closed: mockIssues.filter(i => i.status === 'closed').length,
      },
      issuesByDepartment: mockIssues.reduce((acc, issue) => {
        acc[issue.department] = (acc[issue.department] || 0) + 1;
        return acc;
      }, {} as { [key: string]: number }),
      recentIssues: mockIssues
        .sort((a, b) => b.createdAt.getTime() - a.createdAt.getTime())
        .slice(0, 5),
    };
    
    return { data: stats, success: true };
  },

  async getAdminStats(adminId: string): Promise<ApiResponse<AdminStats>> {
    await new Promise(resolve => setTimeout(resolve, 500));
    
    const adminIssues = mockIssues.filter(i => i.assignedAdminId === adminId);
    
    const stats: AdminStats = {
      assignedIssues: adminIssues.length,
      pendingIssues: adminIssues.filter(i => i.status === 'pending').length,
      inProgressIssues: adminIssues.filter(i => i.status === 'in_progress').length,
      resolvedIssues: adminIssues.filter(i => i.status === 'resolved' || i.status === 'closed').length,
      avgResponseTime: 18,
      departmentIssues: adminIssues,
    };
    
    return { data: stats, success: true };
  },

  async getHeatmapData(): Promise<ApiResponse<HeatmapData[]>> {
    await new Promise(resolve => setTimeout(resolve, 500));
    
    const heatmapData: HeatmapData[] = mockIssues.map(issue => ({
      lat: issue.location.coordinates.lat,
      lng: issue.location.coordinates.lng,
      count: 1,
      severity: issue.priority === 'urgent' || issue.priority === 'high' ? 'high' : 
                issue.priority === 'medium' ? 'medium' : 'low',
    }));
    
    return { data: heatmapData, success: true };
  },
};

// Export individual functions for easier imports
export const {
  login,
  getIssues,
  getIssueById,
  createIssue,
  updateIssue,
  getUsers,
  getAdmins,
  createAdmin,
  updateUserRole,
  getDepartments,
  getDashboardStats,
  getAdminStats,
  getHeatmapData,
} = api;

