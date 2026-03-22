import React from 'react';
import { motion } from 'framer-motion';
import { Server, MessageCircle, Bot, Layout, Globe, Code2 } from 'lucide-react';
import { Link } from 'react-router-dom';

const Services = () => {
  const services = [
    {
      icon: Server,
      title: 'AI RAG Applications',
      desc: 'Retrieval-Augmented Generation that connects LLMs to your private data for accurate, context-aware responses.',
      color: 'bg-blue-50 text-[#0055A4]'
    },
    {
      icon: MessageCircle,
      title: 'AI Chatbots',
      desc: 'Intelligent conversational interfaces that handle support, lead generation, and user engagement 24/7.',
      color: 'bg-cyan-50 text-[#0088CC]'
    },
    {
      icon: Bot,
      title: 'AI Agents',
      desc: 'Autonomous agents that can plan, execute, and verify complex workflows, saving you hours of manual work.',
      color: 'bg-purple-50 text-purple-600'
    },
    {
      icon: Layout,
      title: 'Full Stack Web Apps',
      desc: 'End-to-end application development using React, Node.js, and modern databases for scalable solutions.',
      color: 'bg-green-50 text-green-600'
    },
    {
      icon: Globe,
      title: 'Website Development',
      desc: 'Corporate websites, landing pages, and portfolios designed to convert visitors into customers.',
      color: 'bg-orange-50 text-orange-600'
    },
    {
      icon: Code2,
      title: 'Custom AI Solutions',
      desc: 'Tailored AI integration for your specific business needs, from predictive analytics to computer vision.',
      color: 'bg-red-50 text-[#BD2426]'
    }
  ];

  return (
    <div className="py-20 bg-white">
      <div className="container mx-auto px-6">
        <motion.div 
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-16"
        >
          <h1 className="text-4xl md:text-5xl font-black text-[#002244] mb-4">Our Services</h1>
          <p className="text-xl text-[#4F5468] max-w-2xl mx-auto">
            Leveraging cutting-edge AI and web technologies to drive digital transformation.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="border border-gray-100 rounded-2xl p-8 hover:shadow-2xl transition-all group"
            >
              <div className={`w-16 h-16 rounded-xl ${service.color} flex items-center justify-center mb-6 group-hover:scale-110 transition-transform`}>
                <service.icon size={32} />
              </div>
              <h3 className="text-2xl font-bold text-[#002244] mb-3 group-hover:text-[#0055A4] transition-colors">
                {service.title}
              </h3>
              <p className="text-gray-500 mb-6 leading-relaxed">
                {service.desc}
              </p>
              <Link to="/contact" className="text-[#0055A4] font-bold hover:underline">
                Learn more &rarr;
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Services;
