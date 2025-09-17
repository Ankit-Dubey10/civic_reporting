'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/Card';
import { Badge } from '@/components/ui/Badge';
import { ArrowLeft, Search, MapPin, Calendar, User, AlertTriangle } from 'lucide-react';
import { getIssueById } from '@/lib/api';

export default function TrackPage() {
  const [trackingId, setTrackingId] = useState('');
  const [issue, setIssue] = useState<any>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleTrack = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!trackingId.trim()) return;

    setLoading(true);
    setError('');
    
    try {
      const response = await getIssueById(trackingId);
      if (response.success) {
        setIssue(response.data);
      } else {
        setError('Issue not found. Please check your tracking ID.');
      }
    } catch (error) {
      setError('Failed to fetch issue details. Please try again.');
    } finally {
      setLoading(false);
    }
  };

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

  return (
    <div className="min-h-screen bg-gray-50 py-12">
      <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-8">
          <Link href="/" className="inline-flex items-center text-blue-600 hover:text-blue-500 mb-4">
            <ArrowLeft className="h-4 w-4 mr-2" />
            Back to Home
          </Link>
          <h1 className="text-3xl font-bold text-gray-900">Track Your Issue</h1>
          <p className="mt-2 text-gray-700">
            Enter your tracking ID to check the status of your reported issue.
          </p>
        </div>

        <Card>
          <CardHeader>
            <CardTitle className="flex items-center">
              <Search className="h-5 w-5 mr-2" />
              Issue Tracking
            </CardTitle>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleTrack} className="space-y-4">
              <Input
                label="Tracking ID"
                value={trackingId}
                onChange={(e) => setTrackingId(e.target.value)}
                placeholder="Enter your tracking ID"
                required
              />
              
              {error && (
                <div className="bg-red-50 border border-red-200 text-red-600 px-4 py-3 rounded-md text-sm">
                  {error}
                </div>
              )}
              
              <Button type="submit" disabled={loading} className="w-full">
                {loading ? 'Searching...' : 'Track Issue'}
              </Button>
            </form>
          </CardContent>
        </Card>

        {issue && (
          <Card className="mt-6">
            <CardHeader>
              <CardTitle className="flex items-center">
                <AlertTriangle className="h-5 w-5 mr-2" />
                Issue Details
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <h3 className="text-lg font-semibold">{issue.title}</h3>
                <p className="text-gray-600 mt-1">{issue.description}</p>
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="flex items-center space-x-2">
                  <Badge variant={getPriorityColor(issue.priority) as any}>
                    {issue.priority} Priority
                  </Badge>
                </div>
                <div className="flex items-center space-x-2">
                  <Badge variant={getStatusColor(issue.status) as any}>
                    {issue.status.replace('_', ' ')}
                  </Badge>
                </div>
              </div>
              
              <div className="space-y-3">
                <div className="flex items-center space-x-2">
                  <MapPin className="h-4 w-4 text-gray-500" />
                  <span className="text-sm">{issue.location.address}</span>
                </div>
                
                <div className="flex items-center space-x-2">
                  <User className="h-4 w-4 text-gray-500" />
                  <span className="text-sm">Reported by: {issue.reporterName}</span>
                </div>
                
                <div className="flex items-center space-x-2">
                  <Calendar className="h-4 w-4 text-gray-500" />
                  <span className="text-sm">Reported on: {new Date(issue.createdAt).toLocaleDateString()}</span>
                </div>
                
                {issue.assignedAdminName && (
                  <div className="flex items-center space-x-2">
                    <User className="h-4 w-4 text-gray-500" />
                    <span className="text-sm">Assigned to: {issue.assignedAdminName}</span>
                  </div>
                )}
                
                {issue.resolvedAt && (
                  <div className="flex items-center space-x-2">
                    <Calendar className="h-4 w-4 text-gray-500" />
                    <span className="text-sm">Resolved on: {new Date(issue.resolvedAt).toLocaleDateString()}</span>
                  </div>
                )}
              </div>
              
              {issue.notes && (
                <div className="bg-blue-50 border border-blue-200 rounded-md p-4">
                  <h4 className="font-medium text-blue-900 mb-2">Notes</h4>
                  <p className="text-blue-800 text-sm">{issue.notes}</p>
                </div>
              )}
            </CardContent>
          </Card>
        )}
      </div>
    </div>
  );
}
