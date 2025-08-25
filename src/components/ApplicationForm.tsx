import React, { useState } from 'react';
import { Upload, User, Mail, Linkedin, FileText, Send, Globe, MessageSquare, Heart } from 'lucide-react';
import { supabase } from '../lib/supabase';
import toast from 'react-hot-toast';

const countries = [
  'Afghanistan', 'Albania', 'Algeria', 'Andorra', 'Angola', 'Argentina', 'Armenia', 'Australia',
  'Austria', 'Azerbaijan', 'Bahamas', 'Bahrain', 'Bangladesh', 'Barbados', 'Belarus', 'Belgium',
  'Belize', 'Benin', 'Bhutan', 'Bolivia', 'Bosnia and Herzegovina', 'Botswana', 'Brazil', 'Brunei',
  'Bulgaria', 'Burkina Faso', 'Burundi', 'Cambodia', 'Cameroon', 'Canada', 'Cape Verde',
  'Central African Republic', 'Chad', 'Chile', 'China', 'Colombia', 'Comoros', 'Congo', 'Costa Rica',
  'Croatia', 'Cuba', 'Cyprus', 'Czech Republic', 'Denmark', 'Djibouti', 'Dominica', 'Dominican Republic',
  'Ecuador', 'Egypt', 'El Salvador', 'Equatorial Guinea', 'Eritrea', 'Estonia', 'Ethiopia', 'Fiji',
  'Finland', 'France', 'Gabon', 'Gambia', 'Georgia', 'Germany', 'Ghana', 'Greece', 'Grenada',
  'Guatemala', 'Guinea', 'Guinea-Bissau', 'Guyana', 'Haiti', 'Honduras', 'Hungary', 'Iceland',
  'India', 'Indonesia', 'Iran', 'Iraq', 'Ireland', 'Israel', 'Italy', 'Jamaica', 'Japan', 'Jordan',
  'Kazakhstan', 'Kenya', 'Kiribati', 'Kuwait', 'Kyrgyzstan', 'Laos', 'Latvia', 'Lebanon', 'Lesotho',
  'Liberia', 'Libya', 'Liechtenstein', 'Lithuania', 'Luxembourg', 'Madagascar', 'Malawi', 'Malaysia',
  'Maldives', 'Mali', 'Malta', 'Marshall Islands', 'Mauritania', 'Mauritius', 'Mexico', 'Micronesia',
  'Moldova', 'Monaco', 'Mongolia', 'Montenegro', 'Morocco', 'Mozambique', 'Myanmar', 'Namibia',
  'Nauru', 'Nepal', 'Netherlands', 'New Zealand', 'Nicaragua', 'Niger', 'Nigeria', 'North Korea',
  'North Macedonia', 'Norway', 'Oman', 'Pakistan', 'Palau', 'Panama', 'Papua New Guinea', 'Paraguay',
  'Peru', 'Philippines', 'Poland', 'Portugal', 'Qatar', 'Romania', 'Russia', 'Rwanda', 'Saint Kitts and Nevis',
  'Saint Lucia', 'Saint Vincent and the Grenadines', 'Samoa', 'San Marino', 'Sao Tome and Principe',
  'Saudi Arabia', 'Senegal', 'Serbia', 'Seychelles', 'Sierra Leone', 'Singapore', 'Slovakia', 'Slovenia',
  'Solomon Islands', 'Somalia', 'South Africa', 'South Korea', 'South Sudan', 'Spain', 'Sri Lanka',
  'Sudan', 'Suriname', 'Sweden', 'Switzerland', 'Syria', 'Taiwan', 'Tajikistan', 'Tanzania', 'Thailand',
  'Timor-Leste', 'Togo', 'Tonga', 'Trinidad and Tobago', 'Tunisia', 'Turkey', 'Turkmenistan', 'Tuvalu',
  'Uganda', 'Ukraine', 'United Arab Emirates', 'United Kingdom', 'United States', 'Uruguay', 'Uzbekistan',
  'Vanuatu', 'Vatican City', 'Venezuela', 'Vietnam', 'Yemen', 'Zambia', 'Zimbabwe'
];

const sapPositions = [
  'SAP ABAP Developer',
  'SAP ABAP Cloud Developer',
  'SAP BASIS Administrator',
  'SAP Security Consultant',
  'SAP HANA Database Administrator',
  'SAP Integration Consultant (CPI/PI/PO)',
  'SAP Solution Architect',
  'SAP Technical Consultant',
  'SAP Fiori Developer',
  'SAP UI5 Developer',
  'SAP Fiori Consultant',
  'SAP UX Designer',
  'SAP FI Consultant',
  'SAP CO Consultant',
  'SAP FICO Consultant',
  'SAP Treasury Consultant',
  'SAP Financial Planning & Analysis Consultant',
  'SAP MM Consultant (Materials Management)',
  'SAP SD Consultant (Sales & Distribution)',
  'SAP PP Consultant (Production Planning)',
  'SAP WM Consultant (Warehouse Management)',
  'SAP EWM Consultant (Extended Warehouse Management)',
  'SAP TM Consultant (Transportation Management)',
  'SAP HCM Consultant',
  'SAP Payroll Consultant',
  'SAP SuccessFactors Consultant',
  'SAP CRM Consultant',
  'SAP C/4HANA Consultant',
  'SAP Sales Cloud Consultant',
  'SAP Service Cloud Consultant',
  'SAP BW Consultant',
  'SAP BW/4HANA Consultant',
  'SAP Analytics Cloud Consultant',
  'SAP BPC Consultant (Business Planning & Consolidation)',
  'SAP IS-U Consultant (Utilities)',
  'SAP IS-R Consultant (Retail)',
  'SAP IS-H Consultant (Healthcare)',
  'SAP Oil & Gas Consultant',
  'SAP Project Manager',
  'SAP Program Manager',
  'SAP Functional Consultant',
  'SAP Solution Manager Consultant',
  'SAP Change Manager',
  'SAP BTP Consultant',
  'SAP Cloud Integration Consultant',
  'SAP S/4HANA Migration Consultant',
  'SAP DevOps Engineer',
  'SAP AI/ML Specialist'
];

export default function ApplicationForm() {
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    linkedin: '',
    country: '',
    sapPosition: '',
    whyJoin: '',
    favoriteHobby: '',
  });
  const [cvFile, setCvFile] = useState<File | null>(null);
  const [coverLetterFile, setCoverLetterFile] = useState<File | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});

  const validateForm = () => {
    const newErrors: Record<string, string> = {};

    if (!formData.firstName.trim()) {
      newErrors.firstName = 'First name is required';
    }

    if (!formData.lastName.trim()) {
      newErrors.lastName = 'Last name is required';
    }

    if (!formData.email.trim()) {
      newErrors.email = 'Email is required';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = 'Please enter a valid email address';
    }

    if (!formData.phone.trim()) {
      newErrors.phone = 'Phone number is required';
    }

    if (!formData.country) {
      newErrors.country = 'Country is required';
    }

    if (!formData.sapPosition) {
      newErrors.sapPosition = 'SAP Position is required';
    }

    if (!formData.whyJoin.trim()) {
      newErrors.whyJoin = 'Please tell us why you would like to join us';
    }

    if (!formData.favoriteHobby.trim()) {
      newErrors.favoriteHobby = 'Please tell us about your favorite hobby';
    }

    if (formData.linkedin && !/^https?:\/\/(www\.)?linkedin\.com\/.*/.test(formData.linkedin)) {
      newErrors.linkedin = 'Please enter a valid LinkedIn URL';
    }

    if (!cvFile) {
      newErrors.cv = 'CV file is required';
    } else if (cvFile.type !== 'application/pdf') {
      newErrors.cv = 'CV must be a PDF file';
    } else if (cvFile.size > 5 * 1024 * 1024) {
      newErrors.cv = 'CV file size must be less than 5MB';
    }

    if (coverLetterFile && coverLetterFile.type !== 'application/pdf') {
      newErrors.coverLetter = 'Cover letter must be a PDF file';
    } else if (coverLetterFile && coverLetterFile.size > 5 * 1024 * 1024) {
      newErrors.coverLetter = 'Cover letter file size must be less than 5MB';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleInputChange = (field: string, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors(prev => ({ ...prev, [field]: '' }));
    }
  };

  const handleFileChange = (file: File | null) => {
    setCvFile(file);
    if (errors.cv) {
      setErrors(prev => ({ ...prev, cv: '' }));
    }
  };

  const handleCoverLetterChange = (file: File | null) => {
    setCoverLetterFile(file);
    if (errors.coverLetter) {
      setErrors(prev => ({ ...prev, coverLetter: '' }));
    }
  };

  const uploadCV = async (file: File): Promise<string> => {
    const fileName = `${Date.now()}-${file.name}`;
    const { data, error } = await supabase.storage
      .from('cvs')
      .upload(fileName, file);

    if (error) {
      if (error.message.includes('Bucket not found')) {
        throw new Error('Storage bucket not configured. Please contact support or check the setup instructions.');
      }
      throw new Error(`Failed to upload CV: ${error.message}`);
    }

    const { data: publicUrl } = supabase.storage
      .from('cvs')
      .getPublicUrl(data.path);

    return publicUrl.publicUrl;
  };

  const uploadCoverLetter = async (file: File): Promise<string> => {
    const fileName = `cover-letter-${Date.now()}-${file.name}`;
    const { data, error } = await supabase.storage
      .from('cvs')
      .upload(fileName, file);

    if (error) {
      if (error.message.includes('Bucket not found')) {
        throw new Error('Storage bucket not configured. Please contact support or check the setup instructions.');
      }
      throw new Error(`Failed to upload cover letter: ${error.message}`);
    }

    const { data: publicUrl } = supabase.storage
      .from('cvs')
      .getPublicUrl(data.path);

    return publicUrl.publicUrl;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!validateForm()) {
      toast.error('Please fix the errors in the form');
      return;
    }

    setIsSubmitting(true);

    try {
      // Upload CV file
      const cvUrl = await uploadCV(cvFile!);
      
      // Upload cover letter file
      const coverLetterUrl = coverLetterFile ? await uploadCoverLetter(coverLetterFile) : null;

      // Save application to database
      const applicationData = {
        first_name: formData.firstName,
        last_name: formData.lastName,
        email: formData.email,
        phone: formData.phone,
        linkedin: formData.linkedin || null,
        country: formData.country,
        sap_position: formData.sapPosition,
        why_join: formData.whyJoin,
        favorite_hobby: formData.favoriteHobby,
        cv_url: cvUrl,
        cv_filename: cvFile!.name,
        cover_letter_url: coverLetterUrl,
        cover_letter_filename: coverLetterFile?.name || null,
      };

      const { error } = await supabase
        .from('applications')
        .insert([applicationData]);

      if (error) {
        throw new Error('Failed to submit application');
      }

      toast.success('Application submitted successfully!');
      
      // Reset form
      setFormData({
        firstName: '',
        lastName: '',
        email: '',
        phone: '',
        linkedin: '',
        country: '',
        sapPosition: '',
        whyJoin: '',
        favoriteHobby: '',
      });
      setCvFile(null);
      setCoverLetterFile(null);

    } catch (error) {
      console.error('Submission error:', error);
      toast.error('Failed to submit application. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-green-50 py-12 px-4">
      <div className="max-w-2xl mx-auto">
        <div className="text-center mb-8">
          <div className="inline-flex items-center justify-center w-16 h-16 bg-blue-600 rounded-full mb-4">
            <User className="w-8 h-8 text-white" />
          </div>
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Join Our Team</h1>
        </div>

        <form onSubmit={handleSubmit} className="bg-white rounded-2xl shadow-xl p-8 space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                First Name *
              </label>
              <div className="relative">
                <User className="absolute left-3 top-3 w-5 h-5 text-gray-400" />
                <input
                  type="text"
                  value={formData.firstName}
                  onChange={(e) => handleInputChange('firstName', e.target.value)}
                  className={`w-full pl-10 pr-4 py-3 rounded-lg border-2 transition-colors focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent ${
                    errors.firstName ? 'border-red-300 bg-red-50' : 'border-gray-200 hover:border-gray-300'
                  }`}
                  placeholder="Enter your first name"
                />
              </div>
              {errors.firstName && (
                <p className="mt-1 text-sm text-red-600">{errors.firstName}</p>
              )}
            </div>

            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                Last Name *
              </label>
              <div className="relative">
                <User className="absolute left-3 top-3 w-5 h-5 text-gray-400" />
                <input
                  type="text"
                  value={formData.lastName}
                  onChange={(e) => handleInputChange('lastName', e.target.value)}
                  className={`w-full pl-10 pr-4 py-3 rounded-lg border-2 transition-colors focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent ${
                    errors.lastName ? 'border-red-300 bg-red-50' : 'border-gray-200 hover:border-gray-300'
                  }`}
                  placeholder="Enter your last name"
                />
              </div>
              {errors.lastName && (
                <p className="mt-1 text-sm text-red-600">{errors.lastName}</p>
              )}
            </div>
          </div>

          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">
              Your E-mail *
            </label>
            <div className="relative">
              <Mail className="absolute left-3 top-3 w-5 h-5 text-gray-400" />
              <input
                type="email"
                value={formData.email}
                onChange={(e) => handleInputChange('email', e.target.value)}
                className={`w-full pl-10 pr-4 py-3 rounded-lg border-2 transition-colors focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent ${
                  errors.email ? 'border-red-300 bg-red-50' : 'border-gray-200 hover:border-gray-300'
                }`}
                placeholder="your.email@example.com"
              />
            </div>
            {errors.email && (
              <p className="mt-1 text-sm text-red-600">{errors.email}</p>
            )}
          </div>

          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">
              Phone Number *
            </label>
            <div className="relative">
              <input
                type="tel"
                value={formData.phone}
                onChange={(e) => handleInputChange('phone', e.target.value)}
                className={`w-full px-4 py-3 rounded-lg border-2 transition-colors focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent ${
                  errors.phone ? 'border-red-300 bg-red-50' : 'border-gray-200 hover:border-gray-300'
                }`}
                placeholder="Enter your phone number"
              />
            </div>
            {errors.phone && (
              <p className="mt-1 text-sm text-red-600">{errors.phone}</p>
            )}
          </div>

          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">
              LinkedIn Profile
            </label>
            <div className="relative">
              <Linkedin className="absolute left-3 top-3 w-5 h-5 text-gray-400" />
              <input
                type="url"
                value={formData.linkedin}
                onChange={(e) => handleInputChange('linkedin', e.target.value)}
                className={`w-full pl-10 pr-4 py-3 rounded-lg border-2 transition-colors focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent ${
                  errors.linkedin ? 'border-red-300 bg-red-50' : 'border-gray-200 hover:border-gray-300'
                }`}
                placeholder="https://linkedin.com/in/your-profile"
              />
            </div>
            {errors.linkedin && (
              <p className="mt-1 text-sm text-red-600">{errors.linkedin}</p>
            )}
          </div>

          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">
              Country *
            </label>
            <div className="relative">
              <Globe className="absolute left-3 top-3 w-5 h-5 text-gray-400" />
              <select
                value={formData.country}
                onChange={(e) => handleInputChange('country', e.target.value)}
                className={`w-full pl-10 pr-4 py-3 rounded-lg border-2 transition-colors focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent ${
                  errors.country ? 'border-red-300 bg-red-50' : 'border-gray-200 hover:border-gray-300'
                }`}
              >
                <option value="">Select your country</option>
                {countries.map((country) => (
                  <option key={country} value={country}>
                    {country}
                  </option>
                ))}
              </select>
            </div>
            {errors.country && (
              <p className="mt-1 text-sm text-red-600">{errors.country}</p>
            )}
          </div>

          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">
              SAP Position *
            </label>
            <div className="relative">
              <select
                value={formData.sapPosition}
                onChange={(e) => handleInputChange('sapPosition', e.target.value)}
                className={`w-full px-4 py-3 rounded-lg border-2 transition-colors focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent ${
                  errors.sapPosition ? 'border-red-300 bg-red-50' : 'border-gray-200 hover:border-gray-300'
                }`}
              >
                <option value="">Select SAP Position</option>
                {sapPositions.map((position) => (
                  <option key={position} value={position}>
                    {position}
                  </option>
                ))}
              </select>
            </div>
            {errors.sapPosition && (
              <p className="mt-1 text-sm text-red-600">{errors.sapPosition}</p>
            )}
          </div>

          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">
              Why would you like to join us? *
            </label>
            <div className="relative">
              <MessageSquare className="absolute left-3 top-3 w-5 h-5 text-gray-400" />
              <textarea
                value={formData.whyJoin}
                onChange={(e) => handleInputChange('whyJoin', e.target.value)}
                rows={4}
                className={`w-full pl-10 pr-4 py-3 rounded-lg border-2 transition-colors focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent resize-vertical ${
                  errors.whyJoin ? 'border-red-300 bg-red-50' : 'border-gray-200 hover:border-gray-300'
                }`}
                placeholder="Tell us what motivates you to join our team..."
              />
            </div>
            {errors.whyJoin && (
              <p className="mt-1 text-sm text-red-600">{errors.whyJoin}</p>
            )}
          </div>

          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">
              What is your favorite hobby in your off time? *
            </label>
            <div className="relative">
              <Heart className="absolute left-3 top-3 w-5 h-5 text-gray-400" />
              <textarea
                value={formData.favoriteHobby}
                onChange={(e) => handleInputChange('favoriteHobby', e.target.value)}
                rows={3}
                className={`w-full pl-10 pr-4 py-3 rounded-lg border-2 transition-colors focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent resize-vertical ${
                  errors.favoriteHobby ? 'border-red-300 bg-red-50' : 'border-gray-200 hover:border-gray-300'
                }`}
                placeholder="Share your favorite hobby or activity outside of work..."
              />
            </div>
            {errors.favoriteHobby && (
              <p className="mt-1 text-sm text-red-600">{errors.favoriteHobby}</p>
            )}
          </div>

          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">
              CV (PDF Only, Max 5MB) *
            </label>
            <div className={`relative border-2 border-dashed rounded-lg p-6 transition-colors ${
              errors.cv ? 'border-red-300 bg-red-50' : 'border-gray-300 hover:border-blue-400 hover:bg-blue-50'
            }`}>
              <div className="text-center">
                <Upload className="mx-auto w-12 h-12 text-gray-400 mb-4" />
                <p className="text-gray-600 mb-2">
                  {cvFile ? cvFile.name : 'Click to upload your CV or drag and drop'}
                </p>
                <p className="text-sm text-gray-500">PDF files only, up to 5MB</p>
                <input
                  type="file"
                  accept=".pdf"
                  onChange={(e) => handleFileChange(e.target.files?.[0] || null)}
                  className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
                />
              </div>
            </div>
            {errors.cv && (
              <p className="mt-1 text-sm text-red-600">{errors.cv}</p>
            )}
          </div>

          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">
              Cover Letter (PDF Only, Max 5MB)
            </label>
            <div className={`relative border-2 border-dashed rounded-lg p-6 transition-colors ${
              errors.coverLetter ? 'border-red-300 bg-red-50' : 'border-gray-300 hover:border-blue-400 hover:bg-blue-50'
            }`}>
              <div className="text-center">
                <FileText className="mx-auto w-12 h-12 text-gray-400 mb-4" />
                <p className="text-gray-600 mb-2">
                  {coverLetterFile ? coverLetterFile.name : 'Click to upload your cover letter or drag and drop'}
                </p>
                <p className="text-sm text-gray-500">PDF files only, up to 5MB (Optional)</p>
                <input
                  type="file"
                  accept=".pdf"
                  onChange={(e) => handleCoverLetterChange(e.target.files?.[0] || null)}
                  className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
                />
              </div>
            </div>
            {errors.coverLetter && (
              <p className="mt-1 text-sm text-red-600">{errors.coverLetter}</p>
            )}
          </div>

          <button
            type="submit"
            disabled={isSubmitting}
            className="w-full bg-blue-600 hover:bg-blue-700 disabled:bg-gray-400 text-white font-semibold py-3 px-6 rounded-lg transition-colors duration-200 flex items-center justify-center space-x-2"
          >
            {isSubmitting ? (
              <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
            ) : (
              <>
                <Send className="w-5 h-5" />
                <span>Submit Application</span>
              </>
            )}
          </button>
        </form>
      </div>
    </div>
  );
}