'use client';

import React, { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/Card';
import { Badge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';
import { Select } from '@/components/ui/Select';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/Table';
import { 
  AlertTriangle, 
  MapPin, 
  User, 
  Calendar,
  Filter,
  Search,
  Edit,
  CheckCircle
} from 'lucide-react';
import { getIssues, updateIssue, getAdmins } from '@/lib/api';
import { Issue, User as AdminUser } from '@/types';

export default function SuperadminProblems() {
  const [issues, setIssues] = useState<Issue[]>([]);
  const [admins, setAdmins] = useState<AdminUser[]>([]);
  const [loading, setLoading] = useState(true);
  const [filters, setFilters] = useState({
    status: '',
    department: '',
    priority: ''
  });

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [issuesResponse, adminsResponse] = await Promise.all([
          getIssues(),
          getAdmins()
        ]);

        if (issuesResponse.success) {
          setIssues(issuesResponse.data);
        }
        if (adminsResponse.success) {
          setAdmins(adminsResponse.data);
        }
      } catch (error) {
        console.error('Failed to fetch data:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  const handleStatusUpdate = async (issueId: string, newStatus: string) => {
    try {
      const response = await updateIssue(issueId, { 
        status: newStatus as any,
        ...(newStatus === 'resolved' && { resolvedAt: new Date() })
      });
      
      if (response.success) {
        setIssues(prev => prev.map(issue => 
          issue.id === issueId 
            ? { ...issue, status: newStatus as any, resolvedAt: newStatus === 'resolved' ? new Date() : issue.resolvedAt }
            : issue
        ));
      }
    } catch (error) {
      console.error('Failed to update issue:', error);
    }
  };

  const handleAssignAdmin = async (issueId: string, adminId: string) => {
    try {
      const admin = admins.find(a => a.id === adminId);
      const response = await updateIssue(issueId, { 
        assignedAdminId: adminId,
        assignedAdminName: admin?.name
      });
      
      if (response.success) {
        setIssues(prev => prev.map(issue => 
          issue.id === issueId 
            ? { ...issue, assignedAdminId: adminId, assignedAdminName: admin?.name }
            : issue
        ));
      }
    } catch (error) {
      console.error('Failed to assign admin:', error);
    }
  };

  const filteredIssues = issues.filter(issue => {
    if (filters.status && issue.status !== filters.status) return false;
    if (filters.department && issue.department !== filters.department) return false;
    if (filters.priority && issue.priority !== filters.priority) return false;
    return true;
  });

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case 'urgent': return 'destructive';
      case 'high': return 'warning';
      case 'medium': return 'default';
      case 'low': return 'secondary';
      default: return 'default';
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'resolved': return 'success';
      case 'in_progress': return 'warning';
      case 'pending': return 'default';
      case 'closed': return 'secondary';
      default: return 'default';
    }
  };

  if (loading) {
    return (
      <div className="space-y-6">
        <div className="animate-pulse">
          <div className="h-8 bg-gray-200 rounded w-1/4 mb-4"></div>
          <div className="h-64 bg-gray-200 rounded"></div>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-bold text-gray-900">Current Problems</h1>
        <p className="text-gray-700">Manage all reported civic issues across departments</p>
      </div>

      {/* Filters */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center">
            <Filter className="h-5 w-5 mr-2" />
            Filters
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <Select
              label="Status"
              value={filters.status}
              onChange={(e) => setFilters(prev => ({ ...prev, status: e.target.value }))}
              options={[
                { value: '', label: 'All Statuses' },
                { value: 'pending', label: 'Pending' },
                { value: 'in_progress', label: 'In Progress' },
                { value: 'resolved', label: 'Resolved' },
                { value: 'closed', label: 'Closed' },
              ]}
            />
            
            <Select
              label="Department"
              value={filters.department}
              onChange={(e) => setFilters(prev => ({ ...prev, department: e.target.value }))}
              options={[
                { value: '', label: 'All Departments' },
                { value: 'Public Works', label: 'Public Works' },
                { value: 'Transportation', label: 'Transportation' },
                { value: 'Parks & Recreation', label: 'Parks & Recreation' },
              ]}
            />
            
            <Select
              label="Priority"
              value={filters.priority}
              onChange={(e) => setFilters(prev => ({ ...prev, priority: e.target.value }))}
              options={[
                { value: '', label: 'All Priorities' },
                { value: 'low', label: 'Low' },
                { value: 'medium', label: 'Medium' },
                { value: 'high', label: 'High' },
                { value: 'urgent', label: 'Urgent' },
              ]}
            />
          </div>
        </CardContent>
      </Card>

      {/* Issues Table */}
      <Card>
        <CardHeader>
          <CardTitle>
            Issues ({filteredIssues.length})
          </CardTitle>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Title</TableHead>
                <TableHead>Department</TableHead>
                <TableHead>Priority</TableHead>
                <TableHead>Status</TableHead>
                <TableHead>Assigned Admin</TableHead>
                <TableHead>Location</TableHead>
                <TableHead>Created</TableHead>
                <TableHead>Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filteredIssues.map((issue) => (
                <TableRow key={issue.id}>
                  <TableCell>
                    <div>
                      <div className="font-medium">{issue.title}</div>
                      <div className="text-sm text-gray-500 truncate max-w-xs">
                        {issue.description}
                      </div>
                    </div>
                  </TableCell>
                  <TableCell>{issue.department}</TableCell>
                  <TableCell>
                    <Badge variant={getPriorityColor(issue.priority) as any}>
                      {issue.priority}
                    </Badge>
                  </TableCell>
                  <TableCell>
                    <Badge variant={getStatusColor(issue.status) as any}>
                      {issue.status.replace('_', ' ')}
                    </Badge>
                  </TableCell>
                  <TableCell>
                    {issue.assignedAdminName ? (
                      <div className="flex items-center space-x-1">
                        <User className="h-3 w-3 text-gray-400" />
                        <span className="text-sm">{issue.assignedAdminName}</span>
                      </div>
                    ) : (
                      <span className="text-sm text-gray-400">Unassigned</span>
                    )}
                  </TableCell>
                  <TableCell>
                    <div className="flex items-center space-x-1">
                      <MapPin className="h-3 w-3 text-gray-400" />
                      <span className="text-sm text-gray-600 truncate max-w-32">
                        {issue.location.address}
                      </span>
                    </div>
                  </TableCell>
                  <TableCell className="text-sm text-gray-500">
                    <div className="flex items-center space-x-1">
                      <Calendar className="h-3 w-3" />
                      <span>{new Date(issue.createdAt).toLocaleDateString()}</span>
                    </div>
                  </TableCell>
                  <TableCell>
                    <div className="flex space-x-2">
                      <Select
                        value={issue.status}
                        onChange={(e) => handleStatusUpdate(issue.id, e.target.value)}
                        options={[
                          { value: 'pending', label: 'Pending' },
                          { value: 'in_progress', label: 'In Progress' },
                          { value: 'resolved', label: 'Resolved' },
                          { value: 'closed', label: 'Closed' },
                        ]}
                        className="w-32"
                      />
                      <Select
                        value={issue.assignedAdminId || ''}
                        onChange={(e) => handleAssignAdmin(issue.id, e.target.value)}
                        options={[
                          { value: '', label: 'Unassigned' },
                          ...admins.map(admin => ({
                            value: admin.id,
                            label: admin.name
                          }))
                        ]}
                        className="w-40"
                      />
                    </div>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  );
}
