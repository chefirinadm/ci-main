import { motion, AnimatePresence } from 'framer-motion';
import { TbLoader2, TbExternalLink } from 'react-icons/tb';
import Image from 'next/image';

interface RedirectModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function RedirectModal({ isOpen, onClose }: RedirectModalProps) {
  if (!isOpen) return null;

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={onClose}
        className="fixed inset-0 bg-black/50 backdrop-blur-sm z-[100] flex items-center justify-center p-4 overflow-y-auto min-h-[100vh] min-h-[100dvh]"
      >
        <motion.div
          initial={{ scale: 0.95, opacity: 0, y: 20 }}
          animate={{ scale: 1, opacity: 1, y: 0 }}
          exit={{ scale: 0.95, opacity: 0, y: 20 }}
          onClick={(e) => e.stopPropagation()}
          className="bg-white rounded-2xl p-8 max-w-md w-full shadow-2xl relative overflow-hidden my-auto mx-auto"
        >
          {/* Background Pattern */}
          <div className="absolute inset-0 opacity-5">
            <div className="absolute inset-0 bg-gradient-to-br from-primary via-transparent to-primary/20" />
          </div>

          {/* Content */}
          <div className="relative z-10">
            {/* Logo */}
            <div className="flex justify-center mb-6">
              <Image
                src="/images/logo-ci.png"
                alt="Chef Irina Logo"
                width={150}
                height={50}
                className="h-12 w-auto object-contain"
                priority
              />
            </div>

            <div className="text-center space-y-6">
              {/* Loading Animation */}
              <div className="relative">
                <motion.div
                  animate={{ rotate: 360 }}
                  transition={{ duration: 1.5, repeat: Infinity, ease: "linear" }}
                  className="inline-block text-primary"
                >
                  <TbLoader2 className="w-10 h-10" />
                </motion.div>
                <motion.div
                  initial={{ scale: 0.8, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  transition={{ delay: 0.2 }}
                  className="absolute inset-0 flex items-center justify-center"
                >
                  <div className="w-2 h-2 bg-primary rounded-full" />
                </motion.div>
              </div>

              {/* Title */}
              <div className="space-y-2">
                <h3 className="text-2xl font-bold text-primary">
                  Redirecting to Menu
                </h3>
                <p className="text-gray-600">
                  Taking you to our delicious offerings...
                </p>
              </div>

              {/* URL Display */}
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 }}
                className="bg-green-50 p-4 rounded-xl border border-green-100"
              >
                <div className="flex items-center justify-between gap-4">
                  <p className="text-green-700 font-medium text-sm break-all">
                    https://order.chefirina.kitchen/
                  </p>
                  <TbExternalLink className="w-5 h-5 text-green-600 flex-shrink-0" />
                </div>
              </motion.div>

              {/* Progress Bar */}
              <motion.div
                className="h-1 w-full bg-gray-100 rounded-full overflow-hidden"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.4 }}
              >
                <motion.div
                  className="h-full bg-primary rounded-full"
                  initial={{ width: "0%" }}
                  animate={{ width: "100%" }}
                  transition={{ duration: 2, ease: "easeInOut" }}
                />
              </motion.div>
            </div>
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
} 