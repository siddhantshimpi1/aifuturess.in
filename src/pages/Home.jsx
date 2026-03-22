import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Cpu, Globe, MessageSquare, Code, Users } from 'lucide-react';
import { Link } from 'react-router-dom';

const Home = () => {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0 }
  };

  return (
    <div className="overflow-hidden">
      {/* Hero Section */}
      <section className="relative min-h-[90vh] flex items-center justify-center bg-[#002244] text-white overflow-hidden">
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute -top-[20%] -left-[10%] w-[50%] h-[50%] bg-[#0055A4] rounded-full blur-[100px] opacity-30 animate-pulse"></div>
          <div className="absolute -bottom-[20%] -right-[10%] w-[50%] h-[50%] bg-[#84CFEB] rounded-full blur-[100px] opacity-20 animate-pulse" style={{ animationDelay: '2s' }}></div>
        </div>

        <div className="container mx-auto px-6 relative z-10 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <h1 className="text-5xl md:text-7xl font-black mb-6 leading-tight">
              Building the <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#84CFEB] via-white to-[#84CFEB] animate-gradient-x">AI FUTURESS</span> Together
            </h1>
            <p className="text-xl md:text-2xl text-gray-300 mb-10 max-w-3xl mx-auto">
              We craft state-of-the-art AI solutions and empower the next generation of tech leaders through our exclusive internship collaboration modules.
            </p>
            <div className="flex flex-col md:flex-row gap-4 justify-center">
              <Link to="/services" className="px-8 py-4 bg-[#0055A4] rounded-full font-bold text-lg hover:bg-[#004482] transition-transform hover:-translate-y-1 shadow-lg shadow-blue-900/50">
                Explore Solutions
              </Link>
              <Link to="/internship" className="px-8 py-4 bg-transparent border-2 border-white rounded-full font-bold text-lg hover:bg-white hover:text-[#002244] transition-all">
                Join Internship Program
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Internship Promo Banner */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-6">
          <motion.div 
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={containerVariants}
            className="bg-gradient-to-r from-[#0055A4] to-[#4097CF] rounded-3xl p-10 md:p-16 text-white text-center shadow-2xl relative overflow-hidden"
          >
            <div className="relative z-10">
              <motion.span variants={itemVariants} className="inline-block py-1 px-3 rounded-full bg-white/20 text-sm font-semibold mb-4">Limited Availability</motion.span>
              <motion.h2 variants={itemVariants} className="text-3xl md:text-5xl font-bold mb-6">Launch Your AI Career</motion.h2>
              <motion.p variants={itemVariants} className="text-xl mb-8 max-w-2xl mx-auto">
                Get hands-on experience with real-world AI projects. Earn certificates, monetary stipends, and an experience letter.
              </motion.p>
              <motion.div variants={itemVariants} className="text-4xl font-black mb-8">
                Only <span className="text-[#84CFEB]">₹1,999</span> / month
              </motion.div>
              <motion.div variants={itemVariants}>
                <Link to="/register" className="inline-flex items-center gap-2 bg-white text-[#0055A4] px-8 py-4 rounded-full font-bold text-lg hover:bg-gray-100 transition-colors">
                  Apply Now <ArrowRight size={20} />
                </Link>
              </motion.div>
            </div>
            
            {/* Decorative circles */}
            <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full -mr-32 -mt-32"></div>
            <div className="absolute bottom-0 left-0 w-48 h-48 bg-white/10 rounded-full -ml-24 -mb-24"></div>
          </motion.div>
        </div>
      </section>

      {/* Services Preview */}
      <section className="py-20 bg-[#F5F7FA]">
        <div className="container mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-[#002244] mb-4">Our Expertise</h2>
            <p className="text-[#4F5468] text-lg">Delivering cutting-edge technology solutions for modern businesses.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              { icon: Cpu, title: 'AI RAG Applications', desc: 'Custom Retrieval-Augmented Generation systems for intelligent data querying.' },
              { icon: MessageSquare, title: 'AI Chatbots', desc: 'Smart conversational agents that enhance customer support and engagement.' },
              { icon: Users, title: 'AI Agents', desc: 'Autonomous agents capable of performing complex tasks and workflows.' },
              { icon: Globe, title: 'Full Stack Web Apps', desc: 'Scalable, high-performance web applications built with modern frameworks.' },
              { icon: Code, title: 'Website Development', desc: 'Visually stunning and responsive websites tailored to your brand.' },
              { icon: Users, title: 'Collaboration Modules', desc: 'Partner with us to train and recruit top-tier tech talent.' },
            ].map((service, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="bg-white p-8 rounded-xl shadow-lg hover:shadow-2xl transition-all border-t-4 border-[#0055A4]"
              >
                <div className="w-14 h-14 bg-[#0055A4]/10 rounded-lg flex items-center justify-center text-[#0055A4] mb-6">
                  <service.icon size={32} />
                </div>
                <h3 className="text-xl font-bold text-[#002244] mb-3">{service.title}</h3>
                <p className="text-[#4F5468]">{service.desc}</p>
              </motion.div>
            ))}
          </div>
          
          <div className="text-center mt-12">
            <Link to="/services" className="text-[#0055A4] font-bold inline-flex items-center gap-2 hover:gap-4 transition-all">
              View All Services <ArrowRight size={20} />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
