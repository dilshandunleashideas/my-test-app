'use client';

import React, { useState } from 'react';

type Errors = {
  firstName?: string;
  lastName?: string;
  company?: string;
  email?: string;
  country?: string;
  contactReason?: string;
  message?: string;
};

export default function Contact() {
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    company: '',
    email: '',
    country: 'Sri Lanka',
    phone: '',
    contactReason: '',
    message: '',
  });

  const [errors, setErrors] = useState<Errors>({});
  const [loading, setLoading] = useState(false);

  const validateEmail = (email: string) => {
    const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return re.test(email);
  };

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));

    // Clear error for this field on change
    setErrors((prev) => ({ ...prev, [name]: '' }));

    if (name === 'email') {
      if (value.trim() === '') {
        setErrors((prev) => ({ ...prev, email: 'Email is required' }));
      } else if (!validateEmail(value)) {
        setErrors((prev) => ({ ...prev, email: 'Please enter a valid email address' }));
      } else {
        setErrors((prev) => ({ ...prev, email: '' }));
      }
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    const newErrors: Errors = {};

    if (!formData.firstName.trim()) newErrors.firstName = 'First name is required';
    if (!formData.lastName.trim()) newErrors.lastName = 'Last name is required';
    if (!formData.company.trim()) newErrors.company = 'Company is required';
    if (!formData.email.trim() || !validateEmail(formData.email)) newErrors.email = 'Valid email is required';
    if (!formData.contactReason.trim()) newErrors.contactReason = 'Please select a contact reason';
    if (!formData.message.trim()) newErrors.message = 'Message is required';

    setErrors(newErrors);

    if (Object.keys(newErrors).length > 0) return;

    setLoading(true);
    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });

      if (response.ok) {
        alert('Message sent successfully!');
        setFormData({
          firstName: '',
          lastName: '',
          company: '',
          email: '',
          country: 'Sri Lanka',
          phone: '',
          contactReason: '',
          message: '',
        });
      } else {
        alert('Something went wrong. Try again later.');
      }
    } catch (error) {
      alert('Server error. Please try again later.');
    }
    setLoading(false);
  };


    return (
        <div className="min-h-screen bg-gray-100 py-10 px-4 flex items-center justify-center">
            <div className="w-full max-w-7xl bg-white rounded-none shadow-lg flex flex-col md:flex-row">
                {/* Left - Form */}
                <div className="w-full md:w-2/3 p-8 border-r border-gray-200">
                    <form onSubmit={handleSubmit} className="space-y-6" noValidate>
                        {/* First + Last Name */}
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            <div>
                                <label className="block text-sm font-medium" style={{ color: '#093B3A' }}>
                                    First Name<span className="text-red-500">*</span>
                                </label>
                                <input
                                    name="firstName"
                                    type="text"
                                    value={formData.firstName}
                                    onChange={handleChange}
                                    className="mt-1 w-full border p-2"
                                    style={{ borderColor: errors.firstName ? '#dc2626' : '#979797', borderRadius: 0 }}
                                />
                                {errors.firstName && (
                                    <p className="text-sm mt-1 text-red-600">{errors.firstName}</p>
                                )}
                            </div>
                            <div>
                                <label className="block text-sm font-medium" style={{ color: '#093B3A' }}>
                                    Last Name<span className="text-red-500">*</span>
                                </label>
                                <input
                                    name="lastName"
                                    type="text"
                                    value={formData.lastName}
                                    onChange={handleChange}
                                    className="mt-1 w-full border p-2"
                                    style={{ borderColor: errors.lastName ? '#dc2626' : '#979797', borderRadius: 0 }}
                                />
                                {errors.lastName && (
                                    <p className="text-sm mt-1 text-red-600">{errors.lastName}</p>
                                )}
                            </div>
                        </div>

                        {/* Company + Email */}
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            <div>
                                <label className="block text-sm font-medium" style={{ color: '#093B3A' }}>
                                    Company<span className="text-red-500">*</span>
                                </label>
                                <input
                                    name="company"
                                    type="text"
                                    value={formData.company}
                                    onChange={handleChange}
                                    className="mt-1 w-full border p-2"
                                    style={{ borderColor: errors.company ? '#dc2626' : '#979797', borderRadius: 0 }}
                                />
                                {errors.company && (
                                    <p className="text-sm mt-1 text-red-600">{errors.company}</p>
                                )}
                            </div>
                            <div>
                                <label className="block text-sm font-medium" style={{ color: '#093B3A' }}>
                                    Email<span className="text-red-500">*</span>
                                </label>
                                <input
                                    name="email"
                                    type="email"
                                    value={formData.email}
                                    onChange={handleChange}
                                    className="mt-1 w-full border p-2"
                                    style={{ borderColor: errors.email ? '#dc2626' : '#979797', borderRadius: 0 }}
                                />
                                {errors.email && (
                                    <p className="text-sm mt-1 text-red-600">{errors.email}</p>
                                )}
                            </div>
                        </div>

                        {/* Country + Phone */}
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            <div>
                                <label className="block text-sm font-medium" style={{ color: '#093B3A' }}>
                                    Country<span className="text-red-500">*</span>
                                </label>
                                <select
                                    name="country"
                                    value={formData.country}
                                    onChange={handleChange}
                                    className="mt-1 w-full border p-2"
                                    style={{ borderColor: errors.country ? '#dc2626' : '#979797', borderRadius: 0 }}
                                >
                                    <option value="Sri Lanka">Sri Lanka</option>
                                    <option value="India">India</option>
                                    <option value="United States">United States</option>
                                    <option value="United Kingdom">United Kingdom</option>
                                    <option value="Other">Other</option>
                                </select>
                                {errors.country && (
                                    <p className="text-sm mt-1 text-red-600">{errors.country}</p>
                                )}
                            </div>
                            <div>
                                <label className="block text-sm font-medium" style={{ color: '#093B3A' }}>
                                    Phone
                                </label>
                                <input
                                    name="phone"
                                    type="text"
                                    value={formData.phone}
                                    onChange={handleChange}
                                    className="mt-1 w-full border p-2"
                                    style={{ borderColor: '#979797', borderRadius: 0 }}
                                />
                            </div>
                        </div>

                        {/* Contact Reason */}
                        <div>
                            <label className="block text-sm font-medium" style={{ color: '#093B3A' }}>
                                Contact Reason<span className="text-red-500">*</span>
                            </label>
                            <select
                                name="contactReason"
                                value={formData.contactReason}
                                onChange={handleChange}
                                className="mt-1 w-full border p-2"
                                style={{ borderColor: errors.contactReason ? '#dc2626' : '#979797', borderRadius: 0 }}
                            >
                                <option value="">Select...</option>
                                <option value="Sales Inquiry">Sales Inquiry</option>
                                <option value="Support Request">Support Request</option>
                                <option value="Partnership">Partnership</option>
                                <option value="Other">Other</option>
                            </select>
                            {errors.contactReason && (
                                <p className="text-sm mt-1 text-red-600">{errors.contactReason}</p>
                            )}
                        </div>

                        {/* Message */}
                        <div>
                            <label className="block text-sm font-medium" style={{ color: '#093B3A' }}>
                                Message<span className="text-red-500">*</span>
                            </label>
                            <textarea
                                name="message"
                                rows={5}
                                value={formData.message}
                                onChange={handleChange}
                                className="mt-1 w-full border p-2"
                                style={{ borderColor: errors.message ? '#dc2626' : '#979797', borderRadius: 0 }}
                            />
                            {errors.message && (
                                <p className="text-sm mt-1 text-red-600">{errors.message}</p>
                            )}
                        </div>

                        {/* Submit */}
                        <button
                            type="submit"
                            className="w-full bg-red-600 hover:bg-red-700 text-white py-2 px-4"
                            style={{ borderRadius: 0 }}
                        >
                            Submit
                        </button>

                        <p className="text-sm text-gray-500">
                            By submitting, I agree to the processing of my personal data in accordance with Databricks’{' '}
                            <a href="#" className="text-blue-600 underline">
                                Privacy Policy
                            </a>
                            .
                        </p>
                    </form>
                </div>

                {/* Right - Help Section (Vertically centered) */}
                <div className="w-full md:w-1/3 p-8 bg-gray-50 flex items-center justify-center">
                    <div>
                        <h2 className="text-lg font-semibold mb-4 text-gray-800">
                            Need help with something specific?
                        </h2>
                        <ul className="space-y-4 text-sm">
                            <li>
                                <a href="#" className="text-blue-600 font-medium hover:underline">
                                    Help Center for Customers →
                                </a>
                                <p className="text-gray-600">Get support for billing and technical issues</p>
                            </li>
                            <li>
                                <a href="#" className="text-blue-600 font-medium hover:underline">
                                    Training →
                                </a>
                                <p className="text-gray-600">
                                    Master the Databricks Platform with instructor-led and self-paced training
                                </p>
                            </li>
                            <li>
                                <a href="#" className="text-blue-600 font-medium hover:underline">
                                    Documentation →
                                </a>
                                <p className="text-gray-600">
                                    Read technical documentation for Databricks on AWS, Azure or Google Cloud
                                </p>
                            </li>
                            <li>
                                <a href="#" className="text-blue-600 font-medium hover:underline">
                                    Office Locations →
                                </a>
                                <p className="text-gray-600">See all our office locations worldwide</p>
                            </li>
                        </ul>
                    </div>
                </div>
            </div>
        </div>
    );
}
