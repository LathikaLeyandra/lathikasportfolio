import { motion } from 'framer-motion';

const About = () => {
    const containerVariants = {
        hidden: { opacity: 0 },
        visible: {
            opacity: 1,
            transition: { staggerChildren: 0.2 },
        },
    };

    const itemVariants = {
        hidden: { y: 20, opacity: 0 },
        visible: { y: 0, opacity: 1, transition: { duration: 0.5 } },
    };

    const skills = [
        { name: 'Python', level: 90 },
        { name: 'JavaScript', level: 85 },
        { name: 'HTML/CSS', level: 95 },
        { name: 'React.js', level: 80 },
        { name: 'Node.js', level: 75 },
        { name: 'MongoDB', level: 80 },
    ];

    const softSkills = ['Communication', 'Problem Solving', 'Creativity', 'Adaptability'];

    return (
        <div className="container mx-auto px-6 lg:px-12 py-16 min-h-[calc(100vh-160px)]">
            <motion.div
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, amount: 0.1 }}
                variants={containerVariants}
            >
                <motion.h1
                    variants={itemVariants}
                    className="text-4xl font-bold font-poppins mb-12 text-center"
                >
                    <span className="text-gradient">About Me</span>
                </motion.h1>

                <div className="flex flex-col md:flex-row gap-12">
                    {/* Left Column - Objective & Education */}
                    <motion.div variants={itemVariants} className="flex-1 space-y-8">
                        <div className="glass p-8 rounded-2xl transform transition hover:-translate-y-2 hover:shadow-xl">
                            <h2 className="text-2xl font-semibold font-poppins mb-4 text-primary-light dark:text-primary-dark">Objective</h2>
                            <p className="text-text-color opacity-90 leading-relaxed text-lg">
                                To secure a challenging position in a reputable organization to expand my learnings, knowledge, and skills.
                                Secure a responsible career opportunity to fully utilize my training and skills, while making a significant
                                contribution to the success of the company.
                            </p>
                        </div>

                        <div className="glass p-8 rounded-2xl transform transition hover:-translate-y-2 hover:shadow-xl">
                            <h2 className="text-2xl font-semibold font-poppins mb-4 text-primary-light dark:text-primary-dark">Education</h2>
                            <div className="border-l-4 border-secondary-light dark:border-secondary-dark pl-4 ml-2">
                                <h3 className="text-xl font-bold">B.Tech Information Technology</h3>
                                <p className="text-lg font-medium opacity-80 mt-1">SRM Madurai College for Engineering and Technology</p>
                                <div className="inline-block mt-3 px-4 py-1 bg-gradient-custom text-white font-bold rounded-full text-sm">
                                    CGPA: 7.96
                                </div>
                            </div>
                        </div>
                    </motion.div>

                    {/* Right Column - Skills */}
                    <motion.div variants={itemVariants} className="flex-1 space-y-8">
                        <div className="glass p-8 rounded-2xl">
                            <h2 className="text-2xl font-semibold font-poppins mb-6 text-primary-light dark:text-primary-dark">Technical Skills</h2>
                            <div className="space-y-4">
                                {skills.map((skill, index) => (
                                    <div key={index}>
                                        <div className="flex justify-between mb-1">
                                            <span className="font-medium">{skill.name}</span>
                                            <span className="text-sm opacity-70">{skill.level}%</span>
                                        </div>
                                        <div className="w-full bg-slate-200 dark:bg-slate-700 rounded-full h-2.5">
                                            <motion.div
                                                initial={{ width: 0 }}
                                                whileInView={{ width: `${skill.level}%` }}
                                                viewport={{ once: true }}
                                                transition={{ duration: 1, delay: 0.5 + (index * 0.1) }}
                                                className="bg-gradient-custom h-2.5 rounded-full"
                                            ></motion.div>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>

                        <div className="glass p-8 rounded-2xl">
                            <h2 className="text-2xl font-semibold font-poppins mb-4 text-primary-light dark:text-primary-dark">Soft Skills</h2>
                            <div className="flex flex-wrap gap-3">
                                {softSkills.map((skill, index) => (
                                    <span
                                        key={index}
                                        className="px-4 py-2 border border-primary-light/50 dark:border-primary-dark/50 rounded-full text-sm font-medium hover:bg-primary-light hover:text-white dark:hover:bg-primary-dark transition-colors"
                                    >
                                        {skill}
                                    </span>
                                ))}
                            </div>
                        </div>

                        <div className="glass p-8 rounded-2xl">
                            <h2 className="text-2xl font-semibold font-poppins mb-4 text-primary-light dark:text-primary-dark">Co-curricular</h2>
                            <ul className="list-disc list-inside space-y-2 opacity-90">
                                <li>Active member of technical symposiums</li>
                                <li>Participated in regional coding hackathons</li>
                                <li>Event coordinator for departmental activities</li>
                            </ul>
                        </div>
                    </motion.div>
                </div>
            </motion.div>
        </div>
    );
};

export default About;
