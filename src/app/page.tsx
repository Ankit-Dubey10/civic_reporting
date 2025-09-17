'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { useSession } from 'next-auth/react';
import { useRouter } from 'next/navigation';
import { Button } from '@/components/ui/Button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/Card';
import { Modal } from '@/components/ui/Modal';
import { Input } from '@/components/ui/Input';
import { 
  AlertTriangle, 
  CheckCircle, 
  Clock, 
  MapPin, 
  Users, 
  TrendingUp,
  FileText,
  Search,
  ArrowRight,
  Shield,
  Zap,
  Target
} from 'lucide-react';
import { getDashboardStats } from '@/lib/api';

export default function Home() {
  const { data: session } = useSession();
  const router = useRouter();
  const [stats, setStats] = useState({
    totalIssues: 0,
    resolvedIssues: 0,
    avgResponseTime: 0,
    activeIssues: 0
  });
  const [isTrackModalOpen, setIsTrackModalOpen] = useState(false);
  const [trackingId, setTrackingId] = useState('');

  // Redirect logged-in users to their appropriate dashboard
  useEffect(() => {
    if (session?.user?.role === 'superadmin') {
      router.push('/superadmin/dashboard');
    } else if (session?.user?.role === 'admin') {
      router.push('/admin/dashboard');
    }
  }, [session, router]);

  useEffect(() => {
    const fetchStats = async () => {
      try {
        const response = await getDashboardStats();
        if (response.success) {
          setStats({
            totalIssues: response.data.totalIssues,
            resolvedIssues: response.data.resolvedIssues,
            avgResponseTime: response.data.avgResponseTime,
            activeIssues: response.data.activeIssues
          });
        }
      } catch (error) {
        console.error('Failed to fetch stats:', error);
      }
    };

    fetchStats();
  }, []);

  const handleTrackIssue = () => {
    if (trackingId.trim()) {
      // In a real app, this would redirect to a tracking page
      alert(`Tracking issue: ${trackingId}`);
      setIsTrackModalOpen(false);
      setTrackingId('');
    }
  };

  const resolutionRate = stats.totalIssues > 0 ? Math.round((stats.resolvedIssues / stats.totalIssues) * 100) : 0;

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-orange-500 to-orange-600 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
          <div className="text-center">
            <h1 className="text-4xl md:text-6xl font-bold mb-6">
              Smart NagarSeva
              <span className="block text-orange-100">Report & Track Issues</span>
            </h1>
            <p className="text-xl md:text-2xl text-orange-50 mb-8 max-w-3xl mx-auto">
              Empower your community with Smart NagarSeva - report civic issues and track their resolution. 
              Together, we build a better city.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link href="/report">
                <Button size="lg" className="bg-white text-orange-600 hover:bg-gray-100">
                  <FileText className="h-5 w-5 mr-2" />
                  Report an Issue
                </Button>
              </Link>
              <Button 
                size="lg" 
                variant="outline" 
                className="border-white text-white hover:bg-white hover:text-orange-600"
                onClick={() => setIsTrackModalOpen(true)}
              >
                <Search className="h-5 w-5 mr-2" />
                Track Issue
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Live Stats Section */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-center mb-12 text-gray-900">
            Live Community Stats
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            <Card>
              <CardContent className="p-6 text-center">
                <AlertTriangle className="h-8 w-8 text-orange-500 mx-auto mb-2" />
                <div className="text-3xl font-bold text-gray-900">{stats.totalIssues}</div>
                <div className="text-sm text-gray-600">Total Issues Reported</div>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="p-6 text-center">
                <CheckCircle className="h-8 w-8 text-green-600 mx-auto mb-2" />
                <div className="text-3xl font-bold text-gray-900">{resolutionRate}%</div>
                <div className="text-sm text-gray-600">Issues Resolved</div>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="p-6 text-center">
                <Clock className="h-8 w-8 text-orange-500 mx-auto mb-2" />
                <div className="text-3xl font-bold text-gray-900">{stats.avgResponseTime}h</div>
                <div className="text-sm text-gray-600">Avg Response Time</div>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="p-6 text-center">
                <Users className="h-8 w-8 text-green-500 mx-auto mb-2" />
                <div className="text-3xl font-bold text-gray-900">{stats.activeIssues}</div>
                <div className="text-sm text-gray-600">Active Issues</div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* How It Works Section */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-center mb-12 text-gray-900">
            How It Works
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div className="text-center">
              <div className="bg-orange-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <FileText className="h-8 w-8 text-orange-600" />
              </div>
              <h3 className="text-xl font-semibold mb-2">1. Report</h3>
              <p className="text-gray-600">
                Submit detailed information about the civic issue you've encountered.
              </p>
            </div>
            <div className="text-center">
              <div className="bg-white border-2 border-orange-200 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <Shield className="h-8 w-8 text-orange-600" />
              </div>
              <h3 className="text-xl font-semibold mb-2">2. Review</h3>
              <p className="text-gray-600">
                Our team reviews and assigns the issue to the appropriate department.
              </p>
            </div>
            <div className="text-center">
              <div className="bg-green-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <Zap className="h-8 w-8 text-green-600" />
              </div>
              <h3 className="text-xl font-semibold mb-2">3. Action</h3>
              <p className="text-gray-600">
                The assigned department takes action to resolve the issue.
              </p>
            </div>
            <div className="text-center">
              <div className="bg-orange-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <Target className="h-8 w-8 text-orange-600" />
              </div>
              <h3 className="text-xl font-semibold mb-2">4. Resolve</h3>
              <p className="text-gray-600">
                Track progress and get notified when the issue is resolved.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-blue-600 text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold mb-4">
            Ready to Make a Difference?
          </h2>
          <p className="text-xl text-blue-50 mb-8">
            Join thousands of citizens using Smart NagarSeva to actively improve their community.
          </p>
          <Link href="/report">
            <Button size="lg" className="bg-white text-blue-600 hover:bg-gray-100">
              Report Your First Issue
              <ArrowRight className="h-5 w-5 ml-2" />
            </Button>
          </Link>
        </div>
      </section>

      {/* Track Issue Modal */}
      <Modal
        isOpen={isTrackModalOpen}
        onClose={() => setIsTrackModalOpen(false)}
        title="Track Your Issue"
        size="sm"
      >
        <div className="space-y-4">
          <Input
            label="Issue Tracking ID"
            placeholder="Enter your tracking ID"
            value={trackingId}
            onChange={(e) => setTrackingId(e.target.value)}
          />
          <div className="flex justify-end space-x-2">
            <Button variant="outline" onClick={() => setIsTrackModalOpen(false)}>
              Cancel
            </Button>
            <Button onClick={handleTrackIssue}>
              Track Issue
            </Button>
          </div>
        </div>
      </Modal>
    </div>
  );
}
