import React from 'react';
import { motion } from 'framer-motion';
import { Users, Target, Zap } from 'lucide-react';

const About = () => {
  return (
    <div className="bg-white min-h-screen">
      {/* Hero */}
      <div className="bg-[#0055A4] text-white py-20">
        <div className="container mx-auto px-6 text-center">
          <motion.h1 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-4xl md:text-6xl font-black mb-6"
          >
            Pioneering the AI Revolution
          </motion.h1>
          <p className="text-xl opacity-90 max-w-3xl mx-auto">
            We are a team of visionaries, engineers, and educators dedicated to bridging the gap between theoretical AI and real-world application.
          </p>
        </div>
      </div>

      {/* Mission/Vision */}
      <div className="container mx-auto px-6 py-20">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
          {[
            { icon: Target, title: 'Our Mission', desc: 'To democratize access to advanced AI technologies and education.' },
            { icon: Zap, title: 'Our Vision', desc: 'A future where AI empowers every individual and organization to achieve their full potential.' },
            { icon: Users, title: 'Our Culture', desc: 'Innovation, collaboration, and continuous learning are at the heart of everything we do.' }
          ].map((item, i) => (
            <motion.div 
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.2 }}
              className="text-center"
            >
              <div className="w-20 h-20 bg-[#F5F7FA] rounded-full flex items-center justify-center text-[#0055A4] mx-auto mb-6">
                <item.icon size={40} />
              </div>
              <h3 className="text-2xl font-bold text-[#002244] mb-4">{item.title}</h3>
              <p className="text-gray-600 leading-relaxed">{item.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default About;
