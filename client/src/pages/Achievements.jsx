import { motion } from 'framer-motion';
import { FiAward, FiBriefcase } from 'react-icons/fi';

const Achievements = () => {
    const containerVariants = {
        hidden: { opacity: 0 },
        visible: {
            opacity: 1,
            transition: { staggerChildren: 0.3 },
        },
    };

    const itemVariants = {
        hidden: { x: -50, opacity: 0 },
        visible: { x: 0, opacity: 1, transition: { type: 'spring', stiffness: 100 } },
    };

    const timelineData = [
        {
            type: 'achievement',
            title: 'First Place',
            event: "Vortex'25",
            organization: 'NIT Trichy',
            date: '2025',
            icon: <FiAward />,
        },
        {
            type: 'achievement',
            title: 'Winner',
            event: "Reflechir'25",
            organization: 'College Symposium',
            date: '2025',
            icon: <FiAward />,
        },
        {
            type: 'achievement',
            title: 'First Place',
            event: "Techutsav'25",
            organization: 'Tech Fest',
            date: '2025',
            icon: <FiAward />,
        },
        {
            type: 'experience',
            title: 'Web Development Intern',
            event: '',
            organization: 'Caz Brain Pvt Ltd',
            date: 'Recent',
            icon: <FiBriefcase />,
        },
        {
            type: 'experience',
            title: 'Web Development Intern',
            event: '',
            organization: 'Tarcin Robotic LLP',
            date: 'Previous',
            icon: <FiBriefcase />,
        },
    ];

    return (
        <div className="container mx-auto px-6 lg:px-12 py-16 min-h-[calc(100vh-160px)]">
            <motion.h1
                initial={{ y: -20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ duration: 0.5 }}
                className="text-4xl font-bold font-poppins mb-16 text-center"
            >
                <span className="text-gradient">Achievements & Experience</span>
            </motion.h1>

            <div className="max-w-4xl mx-auto relative">
                {/* Timeline Line */}
                <div className="absolute left-4 md:left-1/2 top-0 bottom-0 w-1 bg-gradient-custom rounded-full transform md:-translate-x-1/2 opacity-30"></div>

                <motion.div
                    variants={containerVariants}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true, amount: 0.1 }}
                    className="space-y-12"
                >
                    {timelineData.map((item, index) => (
                        <motion.div
                            key={index}
                            variants={itemVariants}
                            className={`relative flex flex-col md:flex-row items-center ${index % 2 === 0 ? 'md:flex-row-reverse' : ''
                                }`}
                        >
                            {/* Center Dot */}
                            <div className="absolute left-4 md:left-1/2 w-8 h-8 rounded-full bg-gradient-custom flex items-center justify-center text-white transform md:-translate-x-1/2 -translate-y-1/2 md:-translate-y-0 z-10 shadow-[0_0_15px_rgba(79,70,229,0.5)]">
                                {item.icon}
                            </div>

                            {/* Content Card */}
                            <div className={`w-full md:w-1/2 pl-16 md:pl-0 ${index % 2 === 0 ? 'md:pr-12' : 'md:pl-12 text-left md:text-right'}`}>
                                <div className="glass p-6 rounded-2xl transform transition hover:-translate-y-2 hover:shadow-xl hover:border-primary-light/50">
                                    <div className={`inline-block px-3 py-1 mb-3 rounded-full text-xs font-bold ${item.type === 'achievement' ? 'bg-yellow-500/20 text-yellow-600 dark:text-yellow-400' : 'bg-blue-500/20 text-blue-600 dark:text-blue-400'
                                        }`}>
                                        {item.date}
                                    </div>
                                    <h3 className="text-xl font-bold font-poppins text-text-color">{item.title}</h3>
                                    {item.event && <h4 className="text-lg font-medium text-primary-light dark:text-primary-dark mt-1">{item.event}</h4>}
                                    <p className="opacity-80 mt-2 flex items-center gap-2 justify-start md:justify-end">
                                        {index % 2 !== 0 && <span className="hidden md:inline">🏛️</span>}
                                        {item.organization}
                                        {index % 2 === 0 && <span className="hidden md:inline">🏛️</span>}
                                    </p>
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </motion.div>
            </div>
        </div>
    );
};

export default Achievements;
