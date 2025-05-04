'use client'
import { motion, AnimatePresence } from 'framer-motion'
import { FaTimes, FaBriefcase, FaMapMarkerAlt, FaCalendarAlt, FaCheckCircle } from 'react-icons/fa'

interface JobDetailSidebarProps {
  isOpen: boolean
  onClose: () => void
  position: {
    title: string
    department: string
    type: string
    location: string
    description: string
    requirements: string[]
    status: string
  } | null
  onApply: (title: string) => void
}

export default function JobDetailSidebar({ isOpen, onClose, position, onApply }: JobDetailSidebarProps) {
  if (!position) return null;

  // Process description to handle different formats
  const processDescription = () => {
    // Split by paragraphs
    const paragraphs = position.description.split('\n\n').filter(p => p.trim().length > 0);
    
    return paragraphs.map((paragraph, index) => {
      // Check if this paragraph contains bullet points
      if (paragraph.includes('•')) {
        // This is a section with bullet points
        // First, check if there's a heading before the bullets
        const lines = paragraph.split('\n');
        let heading = '';
        let bulletPoints: string[] = [];
        
        // If first line doesn't have a bullet, it might be a heading
        if (!lines[0].trim().startsWith('•')) {
          heading = lines[0];
          bulletPoints = lines.slice(1);
        } else {
          bulletPoints = lines;
        }
        
        return (
          <div key={index} className="mb-4">
            {heading && <p className="text-gray-700 font-medium mb-2">{heading}</p>}
            <ul className="space-y-2 pl-1">
              {bulletPoints.map((point, i) => {
                // Extract the text after the bullet point
                const text = point.trim().startsWith('•') 
                  ? point.trim().substring(1).trim() 
                  : point.trim();
                
                if (!text) return null;
                
                return (
                  <li key={i} className="flex items-start gap-2">
                    <span className="text-primary flex-shrink-0 mt-1">•</span>
                    <span className="text-gray-600">{text}</span>
                  </li>
                );
              })}
            </ul>
          </div>
        );
      }
      
      // Regular paragraph
      return (
        <p key={index} className="text-gray-600 leading-relaxed mb-4">
          {paragraph}
        </p>
      );
    });
  };
  
  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/40 backdrop-blur-sm z-40"
            onClick={onClose}
          />
          
          {/* Sidebar */}
          <motion.div
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'tween', duration: 0.3 }}
            className="fixed top-0 right-0 h-full w-full md:w-[520px] bg-white shadow-xl z-50 overflow-y-auto"
          >
            {/* Header */}
            <div className="bg-gradient-to-r from-primary to-primary/90 p-6 text-white relative">
              <button
                onClick={onClose}
                className="absolute top-6 right-6 text-white/80 hover:text-white transition-colors"
                aria-label="Close sidebar"
              >
                <FaTimes className="w-5 h-5" />
              </button>
              
              <h2 className="text-2xl font-bold mb-1">{position.title}</h2>
              
              <div className="mt-3 flex flex-wrap gap-2">
                <span className={`inline-flex items-center px-3 py-1 rounded-full text-sm font-medium 
                  ${position.status === 'Open' 
                    ? 'bg-green-500/20 text-green-100 border border-green-500/30' 
                    : 'bg-red-500/20 text-red-100 border border-red-500/30'
                  }`}
                >
                  {position.status}
                </span>
                <span className="inline-flex items-center px-3 py-1 bg-white/20 text-white rounded-full text-sm font-medium">
                  {position.department}
                </span>
              </div>
            </div>
            
            {/* Content */}
            <div className="p-6">
              {/* Job Details */}
              <div className="mb-8 grid grid-cols-2 gap-4">
                <div className="bg-gray-50 p-4 rounded-lg">
                  <div className="flex items-center text-gray-600 mb-1">
                    <FaBriefcase className="mr-2 text-primary" />
                    <span className="text-sm font-medium">Type</span>
                  </div>
                  <p className="text-gray-800">{position.type}</p>
                </div>
                
                <div className="bg-gray-50 p-4 rounded-lg">
                  <div className="flex items-center text-gray-600 mb-1">
                    <FaMapMarkerAlt className="mr-2 text-primary" />
                    <span className="text-sm font-medium">Location</span>
                  </div>
                  <p className="text-gray-800">{position.location}</p>
                </div>
              </div>
              
              {/* Full Description */}
              <div className="mb-8">
                <h3 className="text-lg font-semibold text-gray-800 mb-4 pb-2 border-b border-gray-200">
                  Job Description
                </h3>
                <div>
                  {processDescription()}
                </div>
              </div>
              
              {/* Requirements */}
              <div className="mb-8">
                <h3 className="text-lg font-semibold text-gray-800 mb-4 pb-2 border-b border-gray-200">
                  Requirements
                </h3>
                <ul className="space-y-3">
                  {position.requirements.map((req, idx) => (
                    <li key={idx} className="flex items-start gap-3 text-gray-600">
                      <FaCheckCircle className="text-primary flex-shrink-0 mt-1" />
                      <span>{req}</span>
                    </li>
                  ))}
                </ul>
              </div>
              
              {/* Apply Button */}
              <div className="pt-4">
                {position.status === 'Open' ? (
                  <button
                    onClick={() => onApply(position.title)}
                    className="w-full py-3 px-6 bg-primary text-white rounded-lg font-medium hover:bg-primary/90 
                      transition-colors flex items-center justify-center"
                  >
                    Apply for this Position
                  </button>
                ) : (
                  <div className="bg-gray-100 text-gray-500 p-4 rounded-lg text-center">
                    <p className="font-medium">This position is currently closed for applications.</p>
                  </div>
                )}
              </div>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
} 