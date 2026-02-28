import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { FiDownload, FiMail } from 'react-icons/fi';

const Home = () => {
    const [text, setText] = useState('');
    const [isDeleting, setIsDeleting] = useState(false);
    const [loopNum, setLoopNum] = useState(0);
    const [typingSpeed, setTypingSpeed] = useState(150);

    const roles = ["Full Stack Developer", "Problem Solver", "Tech Enthusiast"];

    useEffect(() => {
        let ticker = setInterval(() => {
            tick();
        }, typingSpeed);

        return () => clearInterval(ticker);
    });

    const tick = () => {
        let i = loopNum % roles.length;
        let fullText = roles[i];
        let updatedText = isDeleting
            ? fullText.substring(0, text.length - 1)
            : fullText.substring(0, text.length + 1);

        setText(updatedText);

        if (isDeleting) {
            setTypingSpeed((prevSpeed) => prevSpeed / 2);
        }

        if (!isDeleting && updatedText === fullText) {
            setIsDeleting(true);
            setTypingSpeed(1000); // Pause before deleting
        } else if (isDeleting && updatedText === '') {
            setIsDeleting(false);
            setLoopNum(loopNum + 1);
            setTypingSpeed(150); // Reset speed for next text
        }
    };

    return (
        <div className="container mx-auto px-6 lg:px-12 flex flex-col md:flex-row items-center justify-center min-h-[calc(100vh-160px)]">
            {/* Text Section */}
            <motion.div
                initial={{ opacity: 0, x: -50 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.8 }}
                className="w-full md:w-1/2 flex flex-col items-start justify-center pt-24 md:pt-0"
            >
                <h2 className="text-xl md:text-2xl font-medium mb-2 text-text-color opacity-80">Hello, I'm</h2>
                <h1 className="text-4xl md:text-6xl font-bold font-poppins mb-6">
                    <span className="text-gradient">Lathika Leyandra M</span>
                </h1>

                <h3 className="text-2xl md:text-3xl font-medium mb-8 h-10">
                    <span className="text-text-color">{text}</span>
                    <span className="animate-ping">|</span>
                </h3>

                <div className="flex flex-wrap gap-4 mt-4">
                    <a
                        href="/resume.pdf"
                        download
                        className="flex items-center gap-2 px-6 py-3 bg-gradient-custom text-white font-medium rounded-full hover:shadow-lg hover:shadow-primary-light/50 transition-all transform hover:-translate-y-1"
                    >
                        <FiDownload /> Download Resume
                    </a>
                    <Link
                        to="/contact"
                        className="flex items-center gap-2 px-6 py-3 glass text-text-color font-medium rounded-full hover:bg-card-bg transition-all transform hover:-translate-y-1"
                    >
                        <FiMail /> Contact Me
                    </Link>
                </div>
            </motion.div>

            {/* Image Section */}
            <motion.div
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.8, delay: 0.2 }}
                className="w-full md:w-1/2 flex justify-center mt-16 md:mt-0"
            >
                <div className="relative w-64 h-64 md:w-80 md:h-80">
                    <div className="absolute inset-0 bg-gradient-custom rounded-full animate-blob blur-xl opacity-70"></div>
                    <div className="absolute inset-2 glass rounded-full flex items-center justify-center overflow-hidden border-4 border-white dark:border-slate-800">
                        {/* Using a placeholder for the profile image, user can replace this later */}
                        <div className="w-full h-full bg-slate-200 dark:bg-slate-700 flex items-center justify-center">
                            <span className="text-6xl">👩‍💻</span>
                        </div>
                    </div>
                </div>
            </motion.div>
        </div>
    );
};

export default Home;
