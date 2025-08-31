import { motion, useAnimation } from "framer-motion";
import { FiArrowRight, FiGithub, FiLinkedin, FiMail, FiCode, FiCpu } from "react-icons/fi";
import { useEffect } from "react";
import { useInView } from "react-intersection-observer";

const HeroSection = () => {
    const techStack = ["React", "Next.js", "TypeScript", "Tailwind", "Node.js", "GraphQL"];
    const controls = useAnimation();
    const [ref, inView] = useInView({ threshold: 0.1 });

    useEffect(() => {
        if (inView) {
            controls.start("visible");
        }
    }, [controls, inView]);

    const containerVariants = {
        hidden: { opacity: 0 },
        visible: {
            opacity: 1,
            transition: {
                staggerChildren: 0.1,
                delayChildren: 0.3
            }
        }
    };

    const itemVariants = {
        hidden: { y: 20, opacity: 0 },
        visible: {
            y: 0,
            opacity: 1,
            transition: { type: "spring", stiffness: 100 }
        }
    };

    const gradientVariants = {
        hidden: { backgroundPosition: "0% 50%" },
        visible: {
            backgroundPosition: "100% 50%",
            transition: {
                duration: 8,
                repeat: Infinity,
                repeatType: "reverse",
                ease: "linear"
            }
        }
    };

    return (
        <div className="relative overflow-hidden min-h-screen flex items-center rounded-lg">
            {/* Animated gradient background */}
            <motion.div
                initial="hidden"
                animate="visible"
                className="absolute inset-0 bg-[length:400%_400%]"
            />

            {/* Floating tech icons */}
            {[1, 2, 3, 4, 5, 6].map((i) => (
                <motion.div
                    key={i}
                    initial={{ opacity: 1, y: 100 }}
                    animate={{
                        opacity: [0, 1, 0],
                        y: [100, -100],
                        x: Math.random() * 200 - 100
                    }}
                    transition={{
                        duration: 15 + Math.random() * 10,
                        delay: Math.random() * 3,
                        repeat: Infinity,
                        ease: "linear"
                    }}
                    className="absolute text-purple-900 text-4xl"
                    style={{
                        left: `${Math.random() * 100}%`,
                        top: `${Math.random() * 100}%`
                    }}
                >
                    <FiCode />
                </motion.div>
            ))}

            <motion.div
                ref={ref}
                initial="hidden"
                animate={controls}
                variants={containerVariants}
                className="max-w-7xl mx-auto px-6 py-24 md:py-32 relative z-10 w-full"
            >
                {/* Role badge */}
                <motion.div
                    className="inline-flex items-center gap-2 mb-6 px-4 py-2 bg-white bg-opacity-80 rounded-full shadow-sm backdrop-blur-sm"
                    whileHover={{ scale: 1.05 }}
                >
                    <motion.div
                        animate={{ rotate: [0, 10, -10, 0] }}
                        transition={{ repeat: Infinity, duration: 2 }}
                    >
                        <FiCode className="text-blue-600" />
                    </motion.div>
                    <span className="text-sm font-medium text-gray-700">Frontend Developer</span>
                </motion.div>

                {/* Main headline */}
                <motion.h1
                    className="text-5xl md:text-7xl lg:text-8xl font-bold text-gray-900 mb-6 leading-tight"
                >
                    <motion.span
                        className="block"
                        whileHover={{ x: 5 }}
                    >
                        Sumangal Dey
                    </motion.span>
                    <motion.span
                        className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-purple-600 block"
                        animate={{
                            backgroundPosition: ["0% 50%", "100% 50%"]
                        }}
                        transition={{
                            duration: 8,
                            repeat: Infinity,
                            repeatType: "reverse",
                            ease: "linear"
                        }}
                    >
                        Digital Craftsmanship
                    </motion.span>
                </motion.h1>

                {/* Description */}
                <motion.p
                    className="text-xl md:text-2xl text-gray-600 max-w-3xl mb-10"
                >
                    Building <motion.span
                        className="font-semibold text-blue-600 inline-block"
                        animate={{ y: [0, -5, 0] }}
                        transition={{ repeat: Infinity, duration: 3 }}
                    >
                        immersive
                    </motion.span> web experiences with cutting-edge technologies and pixel-perfect execution.
                </motion.p>

                {/* CTA buttons */}
                <motion.div
                    className="flex flex-col sm:flex-row gap-4 mb-16"
                >
                    <motion.a
                        href="#projects"
                        className="px-8 py-4 bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-lg font-medium flex items-center gap-2 shadow-lg relative overflow-hidden group"
                        whileHover={{ y: -2 }}
                        whileTap={{ scale: 0.98 }}
                    >
                        <span className="relative z-10">Explore My Work</span>
                        <motion.span
                            className="relative z-10"
                            animate={{ x: [0, 4, 0] }}
                            transition={{ repeat: Infinity, duration: 2 }}
                        >
                            <FiArrowRight />
                        </motion.span>
                        <motion.span
                            className="absolute inset-0 bg-gradient-to-r from-blue-700 to-purple-700 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                            initial={{ x: "-100%" }}
                            whileHover={{ x: "0%" }}
                            transition={{ duration: 0.6 }}
                        />
                    </motion.a>

                    <motion.a
                        href="#contact"
                        className="px-8 py-4 border-2 border-gray-200 text-gray-700 rounded-lg font-medium flex items-center gap-2 relative overflow-hidden group"
                        whileHover={{ y: -2 }}
                        whileTap={{ scale: 0.98 }}
                    >
                        <span className="relative z-10">Let's Collaborate</span>
                        <motion.span
                            className="absolute inset-0 bg-gray-100 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                            initial={{ x: "-100%" }}
                            whileHover={{ x: "0%" }}
                            transition={{ duration: 0.6 }}
                        />
                    </motion.a>
                </motion.div>

                {/* Tech stack */}
                <motion.div
                    className="flex flex-wrap gap-4 mb-12"
                >
                    {techStack.map((tech) => (
                        <motion.div
                            key={tech}
                            className="px-4 py-2 bg-white bg-opacity-80 backdrop-blur-sm border border-gray-200 rounded-full flex items-center gap-2 shadow-sm hover:shadow-md transition-all"
                            whileHover={{ y: -3, scale: 1.05 }}
                            whileTap={{ scale: 0.95 }}
                        >
                            <motion.div
                                animate={{ rotate: [0, 10, -10, 0] }}
                                transition={{ repeat: Infinity, duration: 4 }}
                            >
                                <FiCpu className="text-blue-500" />
                            </motion.div>
                            <span className="font-medium text-gray-700">{tech}</span>
                        </motion.div>
                    ))}
                </motion.div>

                {/* Social links */}
                <motion.div
                    className="flex gap-6"
                >
                    {[
                        { icon: <FiGithub />, label: "GitHub" },
                        { icon: <FiLinkedin />, label: "LinkedIn" },
                        { icon: <FiMail />, label: "Email" }
                    ].map((social) => (
                        <motion.a
                            key={social.label}
                            href="#"
                            className="group flex items-center gap-2 text-gray-700 hover:text-blue-600 transition-colors"
                            whileHover={{ y: -3 }}
                            whileTap={{ scale: 0.95 }}
                        >
                            <motion.span
                                className="p-3 bg-white rounded-full shadow-sm group-hover:shadow-md transition-all"
                                whileHover={{ rotate: 15 }}
                            >
                                {social.icon}
                            </motion.span>
                            <span className="font-medium hidden md:inline-block">{social.label}</span>
                        </motion.a>
                    ))}
                </motion.div>
            </motion.div>
        </div>
    );
};

export default HeroSection;