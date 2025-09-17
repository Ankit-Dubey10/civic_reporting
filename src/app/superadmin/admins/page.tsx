'use client';

import React, { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/Card';
import { Badge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { Select } from '@/components/ui/Select';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/Table';
import { Modal } from '@/components/ui/Modal';
import { 
  Users, 
  Plus, 
  Edit, 
  Trash2, 
  Shield,
  Building,
  Mail,
  Calendar,
  TrendingUp
} from 'lucide-react';
import { getAdmins, createAdmin, updateUserRole, getDepartments } from '@/lib/api';
import { User, Department } from '@/types';

export default function SuperadminAdmins() {
  const [admins, setAdmins] = useState<User[]>([]);
  const [departments, setDepartments] = useState<Department[]>([]);
  const [loading, setLoading] = useState(true);
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [newAdmin, setNewAdmin] = useState({
    name: '',
    email: '',
    department: '',
    role: 'admin' as const
  });

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [adminsResponse, departmentsResponse] = await Promise.all([
          getAdmins(),
          getDepartments()
        ]);

        if (adminsResponse.success) {
          setAdmins(adminsResponse.data);
        }
        if (departmentsResponse.success) {
          setDepartments(departmentsResponse.data);
        }
      } catch (error) {
        console.error('Failed to fetch data:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  const handleCreateAdmin = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const response = await createAdmin(newAdmin);
      if (response.success) {
        setAdmins(prev => [...prev, response.data]);
        setIsAddModalOpen(false);
        setNewAdmin({ name: '', email: '', department: '', role: 'admin' });
      }
    } catch (error) {
      console.error('Failed to create admin:', error);
    }
  };

  const handleRoleUpdate = async (adminId: string, newRole: string) => {
    try {
      const response = await updateUserRole(adminId, newRole);
      if (response.success) {
        setAdmins(prev => prev.map(admin => 
          admin.id === adminId ? { ...admin, role: newRole as any } : admin
        ));
      }
    } catch (error) {
      console.error('Failed to update role:', error);
    }
  };

  const getRoleColor = (role: string) => {
    switch (role) {
      case 'superadmin': return 'destructive';
      case 'admin': return 'default';
      default: return 'secondary';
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
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Admin Management</h1>
          <p className="text-gray-700">Manage administrators and their roles</p>
        </div>
        <Button onClick={() => setIsAddModalOpen(true)}>
          <Plus className="h-4 w-4 mr-2" />
          Add Admin
        </Button>
      </div>

      {/* Department Stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {departments.map((dept) => (
          <Card key={dept.id}>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-500">{dept.name}</p>
                  <p className="text-2xl font-semibold text-gray-900">{dept.adminCount}</p>
                  <p className="text-xs text-gray-500">Admins</p>
                </div>
                <Building className="h-8 w-8 text-blue-500" />
              </div>
              <div className="mt-4 space-y-2">
                <div className="flex justify-between text-sm">
                  <span className="text-gray-500">Total Issues:</span>
                  <span className="font-medium">{dept.totalIssues}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-gray-500">Resolved:</span>
                  <span className="font-medium text-green-600">{dept.resolvedIssues}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-gray-500">Pending:</span>
                  <span className="font-medium text-orange-600">{dept.pendingIssues}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-gray-500">Avg Response:</span>
                  <span className="font-medium">{dept.avgResponseTime}h</span>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Admins Table */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center">
            <Users className="h-5 w-5 mr-2" />
            Administrators ({admins.length})
          </CardTitle>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Name</TableHead>
                <TableHead>Email</TableHead>
                <TableHead>Department</TableHead>
                <TableHead>Role</TableHead>
                <TableHead>Created</TableHead>
                <TableHead>Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {admins.map((admin) => (
                <TableRow key={admin.id}>
                  <TableCell>
                    <div className="flex items-center space-x-3">
                      <div className="flex-shrink-0">
                        <div className="h-8 w-8 rounded-full bg-blue-100 flex items-center justify-center">
                          <span className="text-sm font-medium text-blue-600">
                            {admin.name.charAt(0)}
                          </span>
                        </div>
                      </div>
                      <div>
                        <div className="font-medium">{admin.name}</div>
                        <div className="text-sm text-gray-500">ID: {admin.id}</div>
                      </div>
                    </div>
                  </TableCell>
                  <TableCell>
                    <div className="flex items-center space-x-1">
                      <Mail className="h-3 w-3 text-gray-400" />
                      <span className="text-sm">{admin.email}</span>
                    </div>
                  </TableCell>
                  <TableCell>
                    <div className="flex items-center space-x-1">
                      <Building className="h-3 w-3 text-gray-400" />
                      <span className="text-sm">{admin.department || 'N/A'}</span>
                    </div>
                  </TableCell>
                  <TableCell>
                    <Badge variant={getRoleColor(admin.role) as any}>
                      {admin.role}
                    </Badge>
                  </TableCell>
                  <TableCell>
                    <div className="flex items-center space-x-1">
                      <Calendar className="h-3 w-3 text-gray-400" />
                      <span className="text-sm text-gray-500">
                        {new Date(admin.createdAt).toLocaleDateString()}
                      </span>
                    </div>
                  </TableCell>
                  <TableCell>
                    <div className="flex space-x-2">
                      <Select
                        value={admin.role}
                        onChange={(e) => handleRoleUpdate(admin.id, e.target.value)}
                        options={[
                          { value: 'admin', label: 'Admin' },
                          { value: 'superadmin', label: 'Superadmin' },
                        ]}
                        className="w-32"
                      />
                    </div>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>

      {/* Add Admin Modal */}
      <Modal
        isOpen={isAddModalOpen}
        onClose={() => setIsAddModalOpen(false)}
        title="Add New Admin"
        size="md"
      >
        <form onSubmit={handleCreateAdmin} className="space-y-4">
          <Input
            label="Full Name"
            value={newAdmin.name}
            onChange={(e) => setNewAdmin(prev => ({ ...prev, name: e.target.value }))}
            placeholder="John Doe"
            required
          />
          
          <Input
            label="Email"
            type="email"
            value={newAdmin.email}
            onChange={(e) => setNewAdmin(prev => ({ ...prev, email: e.target.value }))}
            placeholder="admin@city.gov"
            required
          />
          
          <Select
            label="Department"
            value={newAdmin.department}
            onChange={(e) => setNewAdmin(prev => ({ ...prev, department: e.target.value }))}
            options={[
              { value: '', label: 'Select Department' },
              ...departments.map(dept => ({
                value: dept.name,
                label: dept.name
              }))
            ]}
            required
          />
          
          <Select
            label="Role"
            value={newAdmin.role}
            onChange={(e) => setNewAdmin(prev => ({ ...prev, role: e.target.value as any }))}
            options={[
              { value: 'admin', label: 'Admin' },
              { value: 'superadmin', label: 'Superadmin' },
            ]}
            required
          />
          
          <div className="flex justify-end space-x-2 pt-4">
            <Button variant="outline" onClick={() => setIsAddModalOpen(false)}>
              Cancel
            </Button>
            <Button type="submit">
              Add Admin
            </Button>
          </div>
        </form>
      </Modal>
    </div>
  );
}
