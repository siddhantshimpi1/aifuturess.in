import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Star, Quote, X, ExternalLink, ArrowRight } from 'lucide-react';

const SuccessStories = () => {
  const stories = [
    {
      name: 'Siddhant Shimpi',
      role: 'Founder & CEO',
      image: 'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&q=80&w=300&h=300',
      quote: "Siddhant is a young founder with a bold vision and an unstoppable drive to create impact through AI technology. Coming from a middle-class background, he lived life as an ordinary boy but always carried extraordinary ambitions. From starting with nothing to building solutions from scratch, he represents a true zero-to-hero journey. Today, he’s focused on turning ideas into innovation and laying the foundation for an empire built on hard work, resilience, and purpose.",
      fullStory: "Siddhant is a passionate young founder driven by curiosity, resilience, and an unshakable belief in the power of technology to create real-world impact. Coming from a humble middle-class background, he grew up understanding the value of hard work, discipline, and persistence. He lived life as an ordinary boy with simple beginnings, but his dreams were always bigger than his circumstances. Instead of waiting for opportunities, he chose to build them himself.\n\nOver the past four years, Siddhant has gained hands-on experience and made a significant impact across AI, software development, marketing, and the finance industry. He has worked on building smart systems, scalable solutions, and AI-driven tools that help businesses operate faster and more efficiently. What started as small experiments and self-learning sessions gradually turned into powerful innovations and real products. Every challenge he faced became a lesson, and every failure shaped his growth. His journey truly reflects a “zero to hero” mindset built on consistency and courage.\n\nBeyond business and technology, Siddhant strongly believes in giving back to society. As part of his personal mission, he donates 10% of his monthly income to Bezubaan, supporting the care and protection of stray animals. For him, success is not just about building an empire but also about creating compassion and responsibility toward the world around him. Today, he continues to build from scratch, innovate with purpose, and inspire others from similar backgrounds to dream bigger. More than just a founder, Siddhant is a builder, a problem-solver, and a young visionary determined to leave a meaningful and lasting legacy.",
      type: 'Founder'
    },
    {
      name: 'Priya Sharma',
      role: 'AI Engineer at TechCorp',
      image: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=150&h=150',
      quote: "The internship program gave me the real-world experience I needed. Building a RAG application from scratch was the highlight!",
      type: 'Internship Alumni'
    },
    {
      name: 'Rahul Verma',
      role: 'CTO, Innovative Solutions',
      image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=150&h=150',
      quote: "Their team delivered a custom AI agent that automated 60% of our customer support queries. Simply outstanding work.",
      type: 'Client'
    },
    {
      name: 'Anita Desai',
      role: 'Data Scientist',
      image: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&q=80&w=150&h=150',
      quote: "The mentorship and hands-on projects were invaluable. I learned more in 3 months here than in my 4 years of college.",
      type: 'Internship Alumni'
    }
  ];

  const [selectedStory, setSelectedStory] = useState(null);

  return (
    <div className="bg-[#F5F7FA] min-h-screen py-20">
      <div className="container mx-auto px-6">
        <motion.div 
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-16"
        >
          <h1 className="text-4xl md:text-5xl font-black text-[#002244] mb-4">Success Stories</h1>
          <p className="text-xl text-[#4F5468]">Hear from our alumni and partners.</p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {stories.map((story, i) => (
            <motion.div 
              key={i}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              className="bg-white p-8 rounded-2xl shadow-lg relative flex flex-col h-full"
            >
              <Quote className="absolute top-6 right-6 text-[#E0E0E0]" size={40} />
              <div className="flex items-center gap-4 mb-6">
                <img src={story.image} alt={story.name} className="w-16 h-16 rounded-full object-cover border-2 border-[#0055A4]" />
                <div>
                  <h3 className="font-bold text-[#002244]">{story.name}</h3>
                  <p className="text-sm text-[#0055A4] font-medium">{story.role}</p>
                </div>
              </div>
              <p className="text-gray-600 italic mb-6">"{story.quote}"</p>
              
              <div className="mt-auto flex flex-col items-start gap-4">
                {story.fullStory && (
                  <button 
                    onClick={() => setSelectedStory(story)}
                    className="flex items-center gap-2 text-[#0055A4] font-bold hover:gap-3 transition-all duration-300"
                  >
                    Learn More <ArrowRight size={18} />
                  </button>
                )}
                <div className="inline-block px-3 py-1 bg-gray-100 rounded-full text-xs font-semibold text-gray-500">
                  {story.type}
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        <AnimatePresence>
          {selectedStory && (
            <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
              <motion.div 
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                onClick={() => setSelectedStory(null)}
                className="absolute inset-0 bg-black/60 backdrop-blur-sm"
              />
              <motion.div 
                initial={{ opacity: 0, scale: 0.9, y: 20 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.9, y: 20 }}
                className="bg-white rounded-3xl shadow-2xl w-full max-w-2xl max-h-[90vh] overflow-y-auto relative z-10"
              >
                <button 
                  onClick={() => setSelectedStory(null)}
                  className="absolute top-6 right-6 p-2 hover:bg-gray-100 rounded-full transition-colors"
                >
                  <X size={24} />
                </button>

                <div className="p-8 md:p-12">
                  <div className="flex items-center gap-6 mb-8">
                    <img 
                      src={selectedStory.image} 
                      alt={selectedStory.name} 
                      className="w-24 h-24 rounded-2xl object-cover border-4 border-[#0055A4]/10" 
                    />
                    <div>
                      <h2 className="text-3xl font-black text-[#002244]">{selectedStory.name}</h2>
                      <p className="text-[#0055A4] font-semibold text-lg">{selectedStory.role}</p>
                    </div>
                  </div>

                  <div className="prose prose-blue max-w-none">
                    {selectedStory.fullStory.split('\n\n').map((paragraph, idx) => (
                      <p key={idx} className="text-gray-600 text-lg leading-relaxed mb-6 last:mb-0">
                        {paragraph}
                      </p>
                    ))}
                  </div>

                  <div className="mt-10 pt-8 border-t border-gray-100 flex justify-between items-center">
                    <span className="px-4 py-2 bg-[#0055A4]/10 text-[#0055A4] rounded-xl text-sm font-bold">
                      {selectedStory.type}
                    </span>
                    <button 
                      onClick={() => setSelectedStory(null)}
                      className="bg-[#002244] text-white px-8 py-3 rounded-xl font-bold hover:bg-[#003366] transition-all"
                    >
                      Close Story
                    </button>
                  </div>
                </div>
              </motion.div>
            </div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
};

export default SuccessStories;
