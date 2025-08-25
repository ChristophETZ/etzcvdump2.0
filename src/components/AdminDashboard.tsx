import React, { useState, useEffect } from 'react';
import { supabase } from '../lib/supabase';
import { Download, User, Mail, Globe, FileText, Heart, MessageSquare } from 'lucide-react';

interface Application {
  id: string;
  first_name: string;
  last_name: string;
  email: string;
  phone: string;
  linkedin?: string;
  country: string;
  sap_position: string;
  cv_url: string;
  cv_filename: string;
  cover_letter_url?: string;
  cover_letter_filename?: string;
  why_join: string;
  favorite_hobby: string;
  created_at: string;
}

export default function AdminDashboard() {
  const [applications, setApplications] = useState<Application[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    fetchApplications();
  }, []);

  const fetchApplications = async () => {
    try {
      const { data, error } = await supabase
        .from('applications')
        .select('*')
        .order('created_at', { ascending: false });

      if (error) throw error;
      setApplications(data || []);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'An error occurred');
    } finally {
      setLoading(false);
    }
  };

  const downloadFile = async (url: string, filename: string) => {
    try {
      const { data, error } = await supabase.storage
        .from('applications')
        .download(url);

      if (error) throw error;

      const blob = new Blob([data]);
      const downloadUrl = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = downloadUrl;
      a.download = filename;
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      URL.revokeObjectURL(downloadUrl);
    } catch (err) {
      console.error('Error downloading file:', err);
      alert('Error downloading file');
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-100 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4"></div>
          <p className="text-gray-600">Loading applications...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen bg-gray-100 flex items-center justify-center">
        <div className="text-center">
          <p className="text-red-600 mb-4">Error: {error}</p>
          <button
            onClick={fetchApplications}
            className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700"
          >
            Retry
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-100 p-8">
      <div className="max-w-7xl mx-auto">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Admin Dashboard</h1>
          <p className="text-gray-600">
            {applications.length} application{applications.length !== 1 ? 's' : ''} received
          </p>
        </div>

        {applications.length === 0 ? (
          <div className="bg-white rounded-lg shadow p-8 text-center">
            <User className="w-16 h-16 text-gray-400 mx-auto mb-4" />
            <h3 className="text-lg font-medium text-gray-900 mb-2">No applications yet</h3>
            <p className="text-gray-600">Applications will appear here once submitted.</p>
          </div>
        ) : (
          <div className="space-y-6">
            {applications.map((application) => (
              <div key={application.id} className="bg-white rounded-lg shadow-md p-6">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                  {/* Personal Information */}
                  <div className="space-y-4">
                    <div className="flex items-center space-x-2">
                      <User className="w-5 h-5 text-blue-600" />
                      <h3 className="text-xl font-semibold text-gray-900">
                        {application.first_name} {application.last_name}
                      </h3>
                    </div>

                    <div className="space-y-3">
                      <div className="flex items-center space-x-2">
                        <Mail className="w-4 h-4 text-gray-500" />
                        <span className="text-gray-700">{application.email}</span>
                      </div>

                      <div className="flex items-center space-x-2">
                        <span className="w-4 h-4 text-gray-500">📞</span>
                        <span className="text-gray-700">{application.phone}</span>
                      </div>

                      <div className="flex items-center space-x-2">
                        <Globe className="w-4 h-4 text-gray-500" />
                        <span className="text-gray-700">{application.country}</span>
                      </div>

                      <div className="flex items-center space-x-2">
                        <span className="w-4 h-4 text-blue-600 font-bold">SAP</span>
                        <span className="text-gray-700">{application.sap_position}</span>
                      </div>

                      {application.linkedin && (
                        <div className="flex items-center space-x-2">
                          <span className="text-blue-600 font-medium">LinkedIn:</span>
                          <a
                            href={application.linkedin}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-blue-600 hover:underline"
                          >
                            View Profile
                          </a>
                        </div>
                      )}

                      <div className="text-sm text-gray-500">
                        Applied: {new Date(application.created_at).toLocaleDateString()}
                      </div>
                    </div>
                  </div>

                  {/* Files and Actions */}
                  <div className="space-y-4">
                    <div className="flex flex-wrap gap-3">
                      <button
                        onClick={() => downloadFile(application.cv_url, application.cv_filename)}
                        className="flex items-center space-x-2 bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors"
                      >
                        <Download className="w-4 h-4" />
                        <span>Download CV</span>
                      </button>

                      {application.cover_letter_url && application.cover_letter_filename && (
                        <button
                          onClick={() => downloadFile(application.cover_letter_url!, application.cover_letter_filename!)}
                          className="flex items-center space-x-2 bg-green-600 text-white px-4 py-2 rounded-lg hover:bg-green-700 transition-colors"
                        >
                          <Download className="w-4 h-4" />
                          <span>Download Cover Letter</span>
                        </button>
                      )}
                    </div>
                  </div>
                </div>

                {/* Motivation and Hobby */}
                <div className="mt-6 grid grid-cols-1 lg:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <div className="flex items-center space-x-2">
                      <MessageSquare className="w-4 h-4 text-purple-600" />
                      <h4 className="font-medium text-gray-900">Why they want to join:</h4>
                    </div>
                    <p className="text-gray-700 bg-gray-50 p-3 rounded-lg">{application.why_join}</p>
                  </div>

                  <div className="space-y-2">
                    <div className="flex items-center space-x-2">
                      <Heart className="w-4 h-4 text-red-600" />
                      <h4 className="font-medium text-gray-900">Favorite hobby:</h4>
                    </div>
                    <p className="text-gray-700 bg-gray-50 p-3 rounded-lg">{application.favorite_hobby}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}