import { useState, useEffect } from 'react';
import axios from 'axios';
import { motion } from 'framer-motion';
import { FiGithub, FiExternalLink } from 'react-icons/fi';

const Projects = () => {
    const [projects, setProjects] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');

    useEffect(() => {
        const fetchProjects = async () => {
            try {
                const { data } = await axios.get('http://localhost:5000/api/projects');
                setProjects(data);
            } catch (err) {
                setError('Failed to fetch projects. Please ensure the backend server is running.');
                console.error(err);
            } finally {
                setLoading(false);
            }
        };

        fetchProjects();
    }, []);

    const containerVariants = {
        hidden: { opacity: 0 },
        visible: { opacity: 1, transition: { staggerChildren: 0.2 } },
    };

    const itemVariants = {
        hidden: { y: 20, opacity: 0 },
        visible: { y: 0, opacity: 1 },
    };

    return (
        <div className="container mx-auto px-6 lg:px-12 py-16 min-h-[calc(100vh-160px)]">
            <motion.h1
                initial={{ y: -20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ duration: 0.5 }}
                className="text-4xl font-bold font-poppins mb-12 text-center"
            >
                <span className="text-gradient">Featured Projects</span>
            </motion.h1>

            {loading ? (
                <div className="flex justify-center items-center h-64">
                    <div className="animate-spin rounded-full h-16 w-16 border-t-2 border-b-2 border-primary-light"></div>
                </div>
            ) : error ? (
                <div className="glass bg-red-500/10 border-red-500/20 text-red-500 p-6 rounded-2xl text-center max-w-2xl mx-auto">
                    <h3 className="text-xl font-bold mb-2">Error</h3>
                    <p>{error}</p>
                </div>
            ) : projects.length === 0 ? (
                <p className="text-center text-xl opacity-80">No projects found.</p>
            ) : (
                <motion.div
                    variants={containerVariants}
                    initial="hidden"
                    animate="visible"
                    className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
                >
                    {projects.map((project) => (
                        <motion.div
                            key={project._id}
                            variants={itemVariants}
                            whileHover={{ y: -10 }}
                            className="glass rounded-2xl overflow-hidden flex flex-col hover:shadow-2xl hover:shadow-primary-light/20 transition-all border border-glass-border group"
                        >
                            <div className="h-48 overflow-hidden relative">
                                <div className="absolute inset-0 bg-gradient-custom opacity-20 group-hover:opacity-0 transition-opacity z-10"></div>
                                {/* Fallback pattern if image is not a valid URL (during testing) */}
                                <div className="w-full h-full bg-slate-200 dark:bg-slate-800 flex justify-center items-center">
                                    <span className="text-4xl">🚀</span>
                                </div>
                            </div>
                            <div className="p-6 flex flex-col flex-grow">
                                <h3 className="text-2xl font-bold font-poppins mb-2 text-text-color">{project.title}</h3>
                                <p className="text-sm opacity-80 mb-4 flex-grow line-clamp-3">
                                    {project.description}
                                </p>
                                <div className="flex flex-wrap gap-2 mb-6">
                                    {project.techStack.map((tech, index) => (
                                        <span
                                            key={index}
                                            className="text-xs font-semibold px-2 py-1 bg-primary-light/10 text-primary-light dark:bg-primary-dark/10 dark:text-primary-dark rounded-md"
                                        >
                                            {tech}
                                        </span>
                                    ))}
                                </div>
                                <div className="flex gap-4 mt-auto">
                                    {project.githubLink && (
                                        <a
                                            href={project.githubLink}
                                            target="_blank"
                                            rel="noreferrer"
                                            className="flex items-center gap-2 text-sm font-medium hover:text-primary-light transition-colors"
                                        >
                                            <FiGithub /> Required Repository
                                        </a>
                                    )}
                                    {project.liveDemo && (
                                        <a
                                            href={project.liveDemo}
                                            target="_blank"
                                            rel="noreferrer"
                                            className="flex items-center gap-2 text-sm font-medium hover:text-secondary-light transition-colors"
                                        >
                                            <FiExternalLink /> Live Demo
                                        </a>
                                    )}
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </motion.div>
            )}
        </div>
    );
};

export default Projects;
