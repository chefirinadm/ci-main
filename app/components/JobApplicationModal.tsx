'use client'
import { useState, useRef, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { FaTimes, FaUser, FaEnvelope, FaPhone, FaFileAlt, FaPaperPlane, FaArrowRight, FaArrowLeft } from 'react-icons/fa'

interface JobApplicationModalProps {
  isOpen: boolean
  onClose: () => void
  position: string
}

export default function JobApplicationModal({ isOpen, onClose, position }: JobApplicationModalProps) {
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    phone: '+971',
    cv: null as File | null,
    coverLetter: ''
  })
  const [currentStep, setCurrentStep] = useState(1)
  const [isDragging, setIsDragging] = useState(false)
  const [showSuccess, setShowSuccess] = useState(false)
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [error, setError] = useState('')
  const [stepError, setStepError] = useState('')
  const modalRef = useRef<HTMLDivElement>(null)

  // Reset to first step when opening modal
  useEffect(() => {
    if (isOpen) {
      setCurrentStep(1)
      setError('')
      setStepError('')
    }
  }, [isOpen])

  // Handle click outside to close
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (modalRef.current && !modalRef.current.contains(event.target as Node)) {
        onClose()
      }
    }

    if (isOpen) {
      document.addEventListener('mousedown', handleClickOutside)
    }
    
    return () => {
      document.removeEventListener('mousedown', handleClickOutside)
    }
  }, [isOpen, onClose])

  const goToNextStep = () => {
    // Validate first step fields
    if (currentStep === 1) {
      if (!formData.firstName.trim() || !formData.lastName.trim() || !formData.email.trim() || !formData.phone.trim()) {
        setStepError('Please fill out all fields to continue')
        return
      } else if (!isValidEmail(formData.email)) {
        setStepError('Please enter a valid email address')
        return
      } else if (!isValidPhone(formData.phone)) {
        setStepError('Please enter a complete UAE phone number')
        return
      }
    }
    
    setStepError('')
    setCurrentStep(2)
  }

  const goToPreviousStep = () => {
    setCurrentStep(1)
    setStepError('')
  }

  const isValidEmail = (email: string) => {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)
  }

  const isValidPhone = (phone: string) => {
    // Check if phone follows pattern: +971 XX XXX XXXX
    return /^\+971 \d{2} \d{3} \d{4}$/.test(phone);
  }

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault()
    setIsDragging(true)
  }

  const handleDragLeave = () => {
    setIsDragging(false)
  }

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault()
    setIsDragging(false)
    const file = e.dataTransfer.files[0]
    if (file && file.type === 'application/pdf') {
      setFormData(prev => ({ ...prev, cv: file }))
      setError('')
    } else {
      setError('Please upload a PDF file only')
    }
  }

  const handleFileInput = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (file && file.type === 'application/pdf') {
      setFormData(prev => ({ ...prev, cv: file }))
      setError('')
    } else {
      setError('Please upload a PDF file only')
    }
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    
    // Final validation before submission
    if (!formData.cv) {
      setError('Please upload your CV/Resume')
      return
    }
    
    if (!formData.coverLetter.trim()) {
      setError('Please provide a cover letter')
      return
    }
    
    setIsSubmitting(true)
    setError('')

    try {
      // First, convert CV to base64
      const cvBase64 = formData.cv ? await convertFileToBase64(formData.cv) : null

      const data = {
        name: `${formData.firstName} ${formData.lastName}`.trim(),
        email: formData.email,
        phone: formData.phone,
        position,
        coverLetter: formData.coverLetter,
        cv: cvBase64,
        cvFileName: formData.cv?.name
      }

      const response = await fetch('/api/apply', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(data),
      })

      const result = await response.json()

      if (result.success) {
        setShowSuccess(true)
        setTimeout(() => {
          onClose()
          setShowSuccess(false)
          setFormData({
            firstName: '',
            lastName: '',
            email: '',
            phone: '+971',
            cv: null,
            coverLetter: ''
          })
          setCurrentStep(1)
        }, 3000)
      } else {
        throw new Error(result.error || 'Failed to submit application')
      }
    } catch (error) {
      console.error('Error submitting application:', error)
      setError('Failed to submit application. Please try again.')
    } finally {
      setIsSubmitting(false)
    }
  }

  const convertFileToBase64 = (file: File): Promise<string> => {
    return new Promise((resolve, reject) => {
      const reader = new FileReader()
      reader.readAsDataURL(file)
      reader.onload = () => resolve(reader.result as string)
      reader.onerror = error => reject(error)
    })
  }

  const handlePhoneChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    let value = e.target.value;
    
    // Ensure the country code is present
    if (!value.startsWith('+971')) {
      value = '+971' + value.substring(4);
    }
    
    // Strip all non-digit characters except the leading '+'
    const digitsOnly = '+' + value.substring(1).replace(/\D/g, '');
    
    // Only proceed if we have a valid format with digits
    if (/^\+\d+$/.test(digitsOnly)) {
      // Format the number with proper spacing
      let formattedNumber = '';
      
      // Country code is always +971
      formattedNumber = '+971';
      
      // Get the digits after country code (971)
      const nationalNumber = digitsOnly.substring(4);
      
      if (nationalNumber.length > 0) {
        // Add space after country code
        formattedNumber += ' ';
        
        // Add first 2 digits
        formattedNumber += nationalNumber.substring(0, Math.min(2, nationalNumber.length));
        
        // Add space and next 3 digits if available
        if (nationalNumber.length > 2) {
          formattedNumber += ' ' + nationalNumber.substring(2, Math.min(5, nationalNumber.length));
          
          // Add space and remaining digits if available
          if (nationalNumber.length > 5) {
            formattedNumber += ' ' + nationalNumber.substring(5, Math.min(9, nationalNumber.length));
          }
        }
      }
      
      // Limit to country code + 9 digits (standard UAE number)
      if (digitsOnly.length <= 13) {
        setFormData(prev => ({ ...prev, phone: formattedNumber }));
      }
    }
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm"
        >
          <motion.div
            ref={modalRef}
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: 20, opacity: 0 }}
            className="bg-white rounded-xl shadow-2xl w-full max-w-md overflow-hidden"
          >
            {showSuccess ? (
              <div className="p-8 text-center">
                <motion.div
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4"
                >
                  <svg className="w-8 h-8 text-green-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7" />
                  </svg>
                </motion.div>
                <h3 className="text-2xl font-bold text-gray-900 mb-2">Application Submitted!</h3>
                <p className="text-gray-600">Thank you for your interest. We'll be in touch soon.</p>
              </div>
            ) : (
              <>
                {/* Header with progress indicator */}
                <div className="bg-gradient-to-r from-primary to-primary/90 p-5 text-white relative">
                  <button
                    onClick={onClose}
                    className="absolute right-4 top-4 text-white/80 hover:text-white transition-colors"
                    aria-label="Close modal"
                  >
                    <FaTimes className="w-5 h-5" />
                  </button>
                  <h2 className="text-2xl font-bold">Apply for {position}</h2>
                  <p className="text-white/80 mt-1">Step {currentStep} of 2</p>
                  
                  {/* Progress bar */}
                  <div className="mt-3 bg-white/20 h-1.5 rounded-full overflow-hidden">
                    <div 
                      className="h-full bg-white transition-all duration-300 ease-in-out" 
                      style={{ width: `${(currentStep / 2) * 100}%` }}
                    ></div>
                  </div>
                </div>

                {/* Form body - Step 1: Personal Info */}
                {currentStep === 1 && (
                  <div className="p-6">
                    <div className="mb-4">
                      <h3 className="text-lg font-semibold text-gray-800">Personal Information</h3>
                      <p className="text-gray-500 text-sm">Please provide your contact details</p>
                    </div>
                    
                    <form className="space-y-4">
                      {/* Name row */}
                      <div className="space-y-4">
                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-1">First Name</label>
                          <div className="relative">
                            <div className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400">
                              <FaUser size={14} />
                            </div>
                            <input
                              type="text"
                              required
                              value={formData.firstName}
                              onChange={e => setFormData(prev => ({ ...prev, firstName: e.target.value }))}
                              className="w-full pl-9 pr-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary/20 focus:border-primary"
                              placeholder="John"
                            />
                          </div>
                        </div>
                        
                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-1">Last Name</label>
                          <input
                            type="text"
                            required
                            value={formData.lastName}
                            onChange={e => setFormData(prev => ({ ...prev, lastName: e.target.value }))}
                            className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary/20 focus:border-primary"
                            placeholder="Doe"
                          />
                        </div>
                      </div>

                      {/* Email and Phone */}
                      <div className="space-y-4">
                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-1">Email</label>
                          <div className="relative">
                            <div className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400">
                              <FaEnvelope size={14} />
                            </div>
                            <input
                              type="email"
                              required
                              value={formData.email}
                              onChange={e => setFormData(prev => ({ ...prev, email: e.target.value }))}
                              className="w-full pl-9 pr-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary/20 focus:border-primary"
                              placeholder="your@email.com"
                            />
                          </div>
                        </div>
                        
                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-1">Phone Number</label>
                          <div className="relative">
                            <div className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400">
                              <FaPhone size={14} />
                            </div>
                            <input
                              type="tel"
                              required
                              value={formData.phone}
                              onChange={handlePhoneChange}
                              className="w-full pl-9 pr-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary/20 focus:border-primary"
                              placeholder="+971 XX XXX XXXX"
                            />
                          </div>
                        </div>
                      </div>
                      
                      {stepError && (
                        <div className="bg-red-50 text-red-600 text-sm p-3 rounded-lg border border-red-100">
                          {stepError}
                        </div>
                      )}

                      {/* Next Button */}
                      <div className="pt-2">
                        <button
                          type="button"
                          onClick={goToNextStep}
                          className="w-full py-3 px-4 bg-primary text-white rounded-lg font-medium hover:bg-primary/90 
                            transition-colors flex items-center justify-center gap-2"
                        >
                          <span>Continue</span>
                          <FaArrowRight size={14} />
                        </button>
                      </div>
                    </form>
                  </div>
                )}

                {/* Form body - Step 2: Cover Letter & CV */}
                {currentStep === 2 && (
                  <div className="p-6">
                    <div className="mb-4">
                      <h3 className="text-lg font-semibold text-gray-800">Application Details</h3>
                      <p className="text-gray-500 text-sm">Tell us why you're a great fit</p>
                    </div>
                    
                    <form onSubmit={handleSubmit} className="space-y-4">
                      {/* Cover Letter */}
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">Cover Letter</label>
                        <div className="relative">
                          <div className="absolute left-3 top-3 text-gray-400">
                            <FaFileAlt size={14} />
                          </div>
                          <textarea
                            required
                            value={formData.coverLetter}
                            onChange={e => setFormData(prev => ({ ...prev, coverLetter: e.target.value }))}
                            rows={4}
                            className="w-full pl-9 pr-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary/20 focus:border-primary resize-none"
                            placeholder="Tell us why you'd be a great fit..."
                          />
                        </div>
                      </div>

                      {/* CV Upload */}
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">CV/Resume (PDF only)</label>
                        <div
                          onDragOver={handleDragOver}
                          onDragLeave={handleDragLeave}
                          onDrop={handleDrop}
                          className={`border-2 border-dashed rounded-lg p-4 text-center transition-colors duration-200 ${
                            isDragging 
                              ? 'border-primary bg-primary/5' 
                              : formData.cv 
                                ? 'border-green-300 bg-green-50' 
                                : 'border-gray-300 hover:border-gray-400'
                          }`}
                        >
                          <input
                            type="file"
                            accept=".pdf"
                            onChange={handleFileInput}
                            className="hidden"
                            id="cv-upload"
                          />
                          <label
                            htmlFor="cv-upload"
                            className="cursor-pointer text-sm flex flex-col items-center justify-center py-2"
                          >
                            {formData.cv ? (
                              <div className="flex items-center text-green-600">
                                <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7" />
                                </svg>
                                <span className="truncate max-w-xs">{formData.cv.name}</span>
                              </div>
                            ) : (
                              <>
                                <svg className="w-8 h-8 text-gray-400 mb-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" 
                                    d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12" />
                                </svg>
                                <span className="text-primary font-medium">Click to upload</span>
                                <span className="text-gray-500 text-xs mt-1">or drag and drop (PDF, max. 5MB)</span>
                              </>
                            )}
                          </label>
                        </div>
                        {error && <p className="mt-1 text-sm text-red-600">{error}</p>}
                      </div>

                      {/* Navigation Buttons */}
                      <div className="grid grid-cols-2 gap-3 pt-2">
                        <button
                          type="button"
                          onClick={goToPreviousStep}
                          className="py-3 px-4 bg-gray-100 text-gray-700 rounded-lg font-medium hover:bg-gray-200 
                            transition-colors flex items-center justify-center gap-2"
                        >
                          <FaArrowLeft size={14} />
                          <span>Back</span>
                        </button>
                        
                        <button
                          type="submit"
                          disabled={isSubmitting}
                          className="py-3 px-4 bg-primary text-white rounded-lg font-medium hover:bg-primary/90 
                            transition-colors flex items-center justify-center gap-2 disabled:opacity-70 disabled:cursor-not-allowed"
                        >
                          {isSubmitting ? (
                            <>
                              <svg className="animate-spin h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                              </svg>
                              <span>Submitting...</span>
                            </>
                          ) : (
                            <>
                              <FaPaperPlane size={16} />
                              <span>Submit</span>
                            </>
                          )}
                        </button>
                      </div>
                    </form>
                  </div>
                )}
              </>
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
} 