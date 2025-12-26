import React from 'react'
import Title from './Title'
import { teamData } from '../assets/assets'
import { motion } from 'motion/react'
const Ourteam = () => {
  const containerVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.12,
    },
  },
};

const logoVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.4, ease: "easeOut" },
  },
};

  return (
    <>
    <motion.div
     variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
    className='flex flex-col items-center gap-7 px-4 sm:px-12 lg:px-24 xl:px-40 pt-30 text-gray-800 dark:text-white'>
      <Title title="Meet the Team" desc="A passionate team of digital experts dedicated to your brands success."/>


      <div className='grid grid-cols-2 md:grid-cols-3 xl:grid-cols-4 gap-5'>
            {teamData.map((member, index)=>(
                <motion.div 
                variants={logoVariants}
                key={index} className='flex max-sm:flex-col items-center gap-5 p-4 rounded-xl border border-gray-100 dark:border-gray-700 bg-white dark:bg-gray-900 shadow-xl shadow-gray-100 dark:shadow-white/5 hover:scale-103 transition-all duration-400'>
                    <img src={member.image} alt="" className='h-12 w-12 rounded-full' />
                    <div className='flex-1'>
                            <h3 className='font-bold text-sm'>{member.name}</h3>
                            <p className='text-xs opacity-60'>{member.title}</p>
                    </div>
                </motion.div>
            ))}
      </div>
    </motion.div>
    </>
  )
}

export default Ourteam
