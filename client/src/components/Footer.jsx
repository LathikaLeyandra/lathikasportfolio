import { FiGithub, FiLinkedin, FiMail } from 'react-icons/fi';

const Footer = () => {
    const currentYear = new Date().getFullYear();

    return (
        <footer className="glass py-8 mt-auto border-t border-glass-border">
            <div className="container mx-auto px-6 lg:px-12 flex flex-col md:flex-row justify-between items-center">
                <div className="mb-4 md:mb-0">
                    <h2 className="text-xl font-bold font-poppins text-gradient">Lathika Leyandra</h2>
                    <p className="text-sm mt-1 opacity-80">Full Stack Developer & Problem Solver</p>
                </div>

                <div className="flex space-x-6">
                    <a
                        href="https://github.com/Lathika"
                        target="_blank"
                        rel="noreferrer"
                        className="text-text-color hover:text-primary-light dark:hover:text-primary-dark transition-colors"
                    >
                        <FiGithub size={24} />
                    </a>
                    <a
                        href="https://www.linkedin.com/in/lathika-leyandra-m-b186532a1"
                        target="_blank"
                        rel="noreferrer"
                        className="text-text-color hover:text-primary-light dark:hover:text-primary-dark transition-colors"
                    >
                        <FiLinkedin size={24} />
                    </a>
                    <a
                        href="mailto:lathikaleyandra295@gmail.com"
                        className="text-text-color hover:text-primary-light dark:hover:text-primary-dark transition-colors"
                    >
                        <FiMail size={24} />
                    </a>
                </div>
            </div>
            <div className="text-center text-sm opacity-70 mt-8">
                &copy; {currentYear} Lathika Leyandra M. All rights reserved.
            </div>
        </footer>
    );
};

export default Footer;
