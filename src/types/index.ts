export type UserRole = 'citizen' | 'admin' | 'superadmin';

export interface User {
  id: string;
  email: string;
  name: string;
  role: UserRole;
  department?: string;
  createdAt: Date;
  updatedAt: Date;
}

export interface Issue {
  id: string;
  title: string;
  description: string;
  category: string;
  priority: 'low' | 'medium' | 'high' | 'urgent';
  status: 'pending' | 'in_progress' | 'resolved' | 'closed';
  location: {
    address: string;
    coordinates: {
      lat: number;
      lng: number;
    };
  };
  reporterId: string;
  reporterName: string;
  reporterEmail: string;
  assignedAdminId?: string;
  assignedAdminName?: string;
  department: string;
  createdAt: Date;
  updatedAt: Date;
  resolvedAt?: Date;
  notes?: string;
  evidence?: string[];
}

export interface Department {
  id: string;
  name: string;
  description: string;
  adminCount: number;
  totalIssues: number;
  resolvedIssues: number;
  pendingIssues: number;
  avgResponseTime: number; // in hours
}

export interface DashboardStats {
  totalIssues: number;
  activeIssues: number;
  resolvedIssues: number;
  avgResponseTime: number;
  issuesByStatus: {
    pending: number;
    in_progress: number;
    resolved: number;
    closed: number;
  };
  issuesByDepartment: {
    [department: string]: number;
  };
  recentIssues: Issue[];
}

export interface AdminStats {
  assignedIssues: number;
  pendingIssues: number;
  inProgressIssues: number;
  resolvedIssues: number;
  avgResponseTime: number;
  departmentIssues: Issue[];
}

export interface HeatmapData {
  lat: number;
  lng: number;
  count: number;
  severity: 'low' | 'medium' | 'high';
}

export interface FilterOptions {
  status?: string[];
  department?: string[];
  priority?: string[];
  dateRange?: {
    start: Date;
    end: Date;
  };
}

export interface ApiResponse<T> {
  data: T;
  success: boolean;
  message?: string;
}

export interface PaginatedResponse<T> {
  data: T[];
  total: number;
  page: number;
  limit: number;
  totalPages: number;
}

