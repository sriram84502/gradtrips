import React from 'react';
import { Trip } from '../types';
import { motion } from 'framer-motion';
import { ArrowUpRight, MapPin, Calendar, Tag } from 'lucide-react';

const trips: Trip[] = [
  {
    id: '1',
    title: 'AI & Robotics Mastery',
    location: 'Tokyo, Japan',
    date: 'Jun 12 - Jun 26',
    price: '$4,200',
    category: 'AI',
    image: 'https://images.unsplash.com/photo-1540959733332-eab4deabeeaf?q=80&w=2994&auto=format&fit=crop',
  },
  {
    id: '2',
    title: 'Nordic Design Principles',
    location: 'Copenhagen, Denmark',
    date: 'Jul 05 - Jul 19',
    price: '$3,800',
    category: 'Design',
    image: 'https://images.unsplash.com/photo-1513635269975-59663e0ac1ad?q=80&w=2940&auto=format&fit=crop',
  },
  {
    id: '3',
    title: 'Silicon Valley Insider',
    location: 'San Francisco, USA',
    date: 'Aug 10 - Aug 24',
    price: '$5,500',
    category: 'Tech',
    image: 'https://images.unsplash.com/photo-1449034446853-66c86144b0ad?q=80&w=2940&auto=format&fit=crop',
  },
  {
    id: '4',
    title: 'Sustainable Tech Futures',
    location: 'Berlin, Germany',
    date: 'Sep 01 - Sep 14',
    price: '$3,600',
    category: 'Business',
    image: 'https://images.unsplash.com/photo-1460353581641-37baddab0fa2?q=80&w=2942&auto=format&fit=crop',
  },
];

const TripCard: React.FC<{ trip: Trip; index: number }> = ({ trip, index }) => {
    return (
        <motion.div 
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6, delay: index * 0.1 }}
            className="group relative flex flex-col gap-4 cursor-pointer"
        >
            {/* Image Container */}
            <div className="relative aspect-[4/5] md:aspect-[3/4] overflow-hidden rounded-2xl md:rounded-3xl">
                <div className="absolute inset-0 bg-black/20 group-hover:bg-transparent transition-colors duration-500 z-10" />
                <motion.img 
                    whileHover={{ scale: 1.05 }}
                    transition={{ duration: 0.7, ease: [0.33, 1, 0.68, 1] }}
                    src={trip.image} 
                    alt={trip.title} 
                    className="object-cover w-full h-full"
                />
                
                {/* Floating Badge */}
                <div className="absolute top-4 left-4 z-20">
                    <span className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-black/50 backdrop-blur-md rounded-full border border-white/10 text-xs font-medium text-white">
                        <Tag className="w-3 h-3" />
                        {trip.category}
                    </span>
                </div>

                {/* Hover Overlay Button */}
                <div className="absolute top-4 right-4 z-20 opacity-0 group-hover:opacity-100 transition-opacity duration-300 transform translate-y-2 group-hover:translate-y-0">
                    <div className="w-10 h-10 rounded-full bg-white text-black flex items-center justify-center">
                        <ArrowUpRight className="w-5 h-5" />
                    </div>
                </div>
            </div>

            {/* Content */}
            <div className="flex flex-col gap-1 px-1">
                <div className="flex justify-between items-start">
                    <h3 className="text-2xl font-display font-medium text-white group-hover:text-indigo-300 transition-colors">
                        {trip.title}
                    </h3>
                    <span className="text-white/80 font-medium">{trip.price}</span>
                </div>
                <div className="flex items-center gap-4 text-sm text-secondary">
                    <span className="flex items-center gap-1.5">
                        <MapPin className="w-3.5 h-3.5" />
                        {trip.location}
                    </span>
                    <span className="flex items-center gap-1.5">
                        <Calendar className="w-3.5 h-3.5" />
                        {trip.date}
                    </span>
                </div>
            </div>
        </motion.div>
    )
}

export const TripGrid: React.FC = () => {
  return (
    <section id="bootcamps" className="py-32 bg-[#050505] relative z-10">
      <div className="max-w-[1920px] mx-auto px-4 md:px-8">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-20 gap-8">
            <div className="max-w-2xl">
                <h2 className="text-5xl md:text-7xl font-display font-medium text-white mb-6">
                    Choose Your <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 to-purple-400">Path.</span>
                </h2>
                <p className="text-xl text-secondary font-light">
                    Meticulously curated bootcamps designed to immerse you in the local ecosystem while you master new skills.
                </p>
            </div>
            <a href="/all-trips" className="hidden md:inline-flex items-center gap-2 text-white border-b border-white/30 pb-1 hover:border-white transition-colors">
                View all experiences <ArrowUpRight className="w-4 h-4" />
            </a>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-x-6 gap-y-16">
            {trips.map((trip, index) => (
                <TripCard key={trip.id} trip={trip} index={index} />
            ))}
        </div>

         <div className="mt-12 md:hidden">
            <a href="/all-trips" className="inline-flex items-center gap-2 text-white border-b border-white/30 pb-1">
                View all experiences <ArrowUpRight className="w-4 h-4" />
            </a>
         </div>
      </div>
    </section>
  );
};