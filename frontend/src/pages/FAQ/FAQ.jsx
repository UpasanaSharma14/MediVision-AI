import { useState } from "react";
import DashboardLayout from "../../components/layout/DashboardLayout";
import { ChevronDown, HelpCircle, Mail } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

function FAQ() {
  const [openIndex, setOpenIndex] = useState(null);

  const faqs = [
    {
      question: "How does the AI diagnosis work?",
      answer: "Our system uses a Deep Learning model (ResNet50) trained on thousands of medical X-ray images. It analyzes the visual patterns in your uploaded X-ray and provides a prediction indicating whether the scan appears normal or shows signs of Pneumonia, along with a confidence score.",
    },
    {
      question: "Is my medical data secure?",
      answer: "Yes, absolutely. We take data privacy seriously. All uploaded scans and patient information are encrypted both in transit and at rest. We adhere to standard medical data privacy guidelines to ensure your data is never shared with third parties.",
    },
    {
      question: "How accurate is the AI prediction?",
      answer: "Our model has achieved over 95% accuracy in testing. However, this tool is meant to assist medical professionals, not replace them. Always consult with a certified healthcare provider for a final clinical diagnosis.",
    },
    {
      question: "What types of X-rays can I upload?",
      answer: "Currently, the system is specifically trained to analyze Chest X-Rays (PA/AP views) for detecting Pneumonia. Uploading other types of X-rays or non-medical images will result in inaccurate predictions.",
    },
    {
      question: "How do I view my past scan results?",
      answer: "You can navigate to the 'History' section using the sidebar menu. There, you'll find a complete log of all your past uploads, the date they were analyzed, and their respective AI predictions.",
    },
  ];

  return (
    <DashboardLayout>
      <div className="max-w-4xl mx-auto py-8 space-y-10">
        
        {/* Header */}
        <div className="text-center space-y-4">
          <div className="w-16 h-16 bg-cyan-100 dark:bg-cyan-900/30 text-cyan-600 dark:text-cyan-400 rounded-full flex items-center justify-center mx-auto mb-4">
            <HelpCircle size={32} />
          </div>
          <h1 className="text-4xl font-extrabold text-slate-800 dark:text-white">
            Help & FAQ
          </h1>
          <p className="text-lg text-slate-500 dark:text-slate-400 max-w-2xl mx-auto">
            Find answers to common questions and learn how to make the most of the MediVision AI platform.
          </p>
        </div>

        {/* FAQ Accordion */}
        <div className="bg-white dark:bg-slate-900 rounded-3xl shadow-sm border border-slate-200 dark:border-slate-800 p-4 md:p-8">
          <div className="space-y-4">
            {faqs.map((faq, index) => (
              <div 
                key={index}
                className="border border-slate-200 dark:border-slate-700 rounded-2xl overflow-hidden transition-all duration-300"
              >
                <button
                  onClick={() => setOpenIndex(openIndex === index ? null : index)}
                  className="w-full flex items-center justify-between p-5 bg-slate-50 dark:bg-slate-800 hover:bg-slate-100 dark:hover:bg-slate-700/70 transition"
                >
                  <span className="font-semibold text-left text-slate-800 dark:text-white">
                    {faq.question}
                  </span>
                  <motion.div
                    animate={{ rotate: openIndex === index ? 180 : 0 }}
                    transition={{ duration: 0.3 }}
                  >
                    <ChevronDown className="text-slate-500 dark:text-slate-400" />
                  </motion.div>
                </button>
                
                <AnimatePresence>
                  {openIndex === index && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3 }}
                    >
                      <div className="p-5 text-slate-600 dark:text-slate-300 leading-relaxed bg-white dark:bg-slate-900">
                        {faq.answer}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            ))}
          </div>
        </div>

        {/* Support Card */}
        <div className="bg-gradient-to-r from-cyan-600 to-blue-700 rounded-3xl p-8 text-white flex flex-col md:flex-row items-center justify-between gap-6 shadow-xl">
          <div>
            <h2 className="text-2xl font-bold mb-2">Still need help?</h2>
            <p className="text-cyan-100 max-w-md">
              If you couldn't find the answer to your question, our support team is ready to assist you.
            </p>
          </div>
          <button className="flex items-center gap-2 bg-white text-cyan-700 px-6 py-3 rounded-xl font-bold hover:bg-cyan-50 transition shadow-lg shrink-0">
            <Mail size={20} />
            Contact Support
          </button>
        </div>

      </div>
    </DashboardLayout>
  );
}

export default FAQ;
