import { useState } from 'react';
import { QRCodeSVG } from 'qrcode.react';
import toast from 'react-hot-toast';
import { User, Mail, BookOpen, GraduationCap, CheckCircle, Download, Loader } from 'lucide-react';

const departments = [
  'Computer Science & Engineering',
  'Electronics & Communication',
  'Mechanical Engineering',
  'Civil Engineering',
  'Information Technology',
  'Electrical Engineering',
  'Biotechnology',
  'Chemical Engineering',
  'Aerospace Engineering',
  'Management Studies',
  'Other',
];

const years = ['1st Year', '2nd Year', '3rd Year', '4th Year', 'Postgraduate'];

export default function RegistrationForm({ event }) {
  const [form, setForm] = useState({ name: '', email: '', department: '', year: '' });
  const [errors, setErrors] = useState({});
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [qrData, setQrData] = useState('');

  const validate = () => {
    const errs = {};
    if (!form.name.trim()) errs.name = 'Name is required';
    else if (form.name.trim().length < 2) errs.name = 'Name must be at least 2 characters';

    if (!form.email.trim()) errs.email = 'Email is required';
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email))
      errs.email = 'Enter a valid email address';

    if (!form.department) errs.department = 'Please select your department';
    if (!form.year) errs.year = 'Please select your year of study';
    return errs;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm(prev => ({ ...prev, [name]: value }));
    if (errors[name]) setErrors(prev => ({ ...prev, [name]: undefined }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const errs = validate();
    if (Object.keys(errs).length > 0) {
      setErrors(errs);
      toast.error('Please fix the errors before submitting.', {
        style: { fontFamily: 'DM Sans, sans-serif' }
      });
      return;
    }

    setLoading(true);
    // Simulate API delay
    await new Promise(r => setTimeout(r, 1000));

    const registrationData = {
      event: event.name,
      eventId: event.id,
      name: form.name,
      email: form.email,
      department: form.department,
      year: form.year,
      registeredAt: new Date().toISOString(),
      ticketId: `EVH-${event.id}-${Date.now().toString(36).toUpperCase()}`,
    };

    setQrData(JSON.stringify(registrationData));
    setSubmitted(true);
    setLoading(false);

    toast.success('🎉 Registration Successful!', {
      duration: 4000,
      style: {
        background: 'linear-gradient(135deg, #ff2daa, #6353f5)',
        color: 'white',
        fontFamily: 'DM Sans, sans-serif',
        fontWeight: '600',
        borderRadius: '12px',
        padding: '12px 20px',
      },
      iconTheme: { primary: 'white', secondary: '#ff2daa' }
    });
  };

  if (submitted) {
    const parsed = JSON.parse(qrData);
    return (
      <div className="animate-slide-up">
        <div className="glass-card rounded-2xl p-6 text-center">
          {/* Success header */}
          <div className="flex flex-col items-center mb-6">
            <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-green-400 to-emerald-500 flex items-center justify-center mb-4 shadow-lg shadow-green-500/30 animate-float">
              <CheckCircle size={32} className="text-white" />
            </div>
            <h3 className="font-display font-bold text-2xl text-gray-900 dark:text-white mb-1">
              You're Registered! 🎉
            </h3>
            <p className="text-sm text-gray-500 dark:text-gray-400">
              Your ticket has been confirmed for <strong className="text-brand-500">{event.name}</strong>
            </p>
          </div>

          {/* QR Code */}
          <div className="flex flex-col items-center mb-6">
            <div className="p-4 bg-white rounded-2xl shadow-lg shadow-black/10 mb-3">
              <QRCodeSVG
                value={qrData}
                size={200}
                level="H"
                includeMargin={false}
                fgColor="#0d0a14"
              />
            </div>
            <p className="text-xs text-gray-400 dark:text-gray-500 font-mono">
              Ticket ID: <span className="text-brand-500 font-bold">{parsed.ticketId}</span>
            </p>
          </div>

          {/* Registration details */}
          <div className="text-left space-y-2 bg-white/50 dark:bg-white/5 rounded-xl p-4 mb-5 border border-white/60 dark:border-white/10">
            {[
              { label: 'Name', value: parsed.name },
              { label: 'Email', value: parsed.email },
              { label: 'Department', value: parsed.department },
              { label: 'Year', value: parsed.year },
              { label: 'Event', value: event.name },
            ].map(({ label, value }) => (
              <div key={label} className="flex justify-between items-start gap-4">
                <span className="text-xs text-gray-400 dark:text-gray-500 font-mono w-24 flex-shrink-0">{label}</span>
                <span className="text-xs text-gray-800 dark:text-gray-200 font-medium text-right">{value}</span>
              </div>
            ))}
          </div>

          <p className="text-xs text-gray-400 dark:text-gray-500 mb-4">
            📸 Screenshot this QR code — you'll need it at the entrance!
          </p>

          <button
            onClick={() => { setSubmitted(false); setForm({ name: '', email: '', department: '', year: '' }); }}
            className="btn-secondary w-full"
          >
            Register Another Person
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="glass-card rounded-2xl p-6 animate-fade-in">
      <h3 className="font-display font-bold text-xl text-gray-900 dark:text-white mb-1">
        Register for this Event
      </h3>
      <p className="text-sm text-gray-500 dark:text-gray-400 mb-6">
        Fill in your details to secure your spot
      </p>

      <form onSubmit={handleSubmit} noValidate className="space-y-4">
        {/* Name */}
        <div>
          <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1.5">
            Full Name *
          </label>
          <div className="relative">
            <User size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400" />
            <input
              type="text"
              name="name"
              value={form.name}
              onChange={handleChange}
              placeholder="Enter your full name"
              className={`input-field pl-10 ${errors.name ? 'border-red-400 focus:ring-red-400' : ''}`}
            />
          </div>
          {errors.name && <p className="text-xs text-red-400 mt-1">{errors.name}</p>}
        </div>

        {/* Email */}
        <div>
          <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1.5">
            Email Address *
          </label>
          <div className="relative">
            <Mail size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400" />
            <input
              type="email"
              name="email"
              value={form.email}
              onChange={handleChange}
              placeholder="you@college.edu"
              className={`input-field pl-10 ${errors.email ? 'border-red-400 focus:ring-red-400' : ''}`}
            />
          </div>
          {errors.email && <p className="text-xs text-red-400 mt-1">{errors.email}</p>}
        </div>

        {/* Department */}
        <div>
          <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1.5">
            Department *
          </label>
          <div className="relative">
            <BookOpen size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none" />
            <select
              name="department"
              value={form.department}
              onChange={handleChange}
              className={`input-field pl-10 appearance-none cursor-pointer ${errors.department ? 'border-red-400 focus:ring-red-400' : ''}`}
            >
              <option value="">Select your department</option>
              {departments.map(d => <option key={d} value={d}>{d}</option>)}
            </select>
          </div>
          {errors.department && <p className="text-xs text-red-400 mt-1">{errors.department}</p>}
        </div>

        {/* Year */}
        <div>
          <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1.5">
            Year of Study *
          </label>
          <div className="relative">
            <GraduationCap size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none" />
            <select
              name="year"
              value={form.year}
              onChange={handleChange}
              className={`input-field pl-10 appearance-none cursor-pointer ${errors.year ? 'border-red-400 focus:ring-red-400' : ''}`}
            >
              <option value="">Select your year</option>
              {years.map(y => <option key={y} value={y}>{y}</option>)}
            </select>
          </div>
          {errors.year && <p className="text-xs text-red-400 mt-1">{errors.year}</p>}
        </div>

        <button
          type="submit"
          disabled={loading}
          className="btn-primary w-full flex items-center justify-center gap-2 py-3 mt-2"
        >
          {loading ? (
            <>
              <Loader size={16} className="animate-spin" />
              Registering...
            </>
          ) : (
            'Register Now 🚀'
          )}
        </button>
      </form>
    </div>
  );
}
