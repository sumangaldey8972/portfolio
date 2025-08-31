"use client"

import { motion } from "framer-motion"
import { FiAward, FiCode, FiUsers, FiGitPullRequest } from "react-icons/fi"

const AboutSection = () => {
    const stats = [
        { icon: <FiAward className="text-blue-500" />, value: "2+", label: "Years Experience" },
        { icon: <FiCode className="text-blue-500" />, value: "5+", label: "Projects Completed" },
        { icon: <FiGitPullRequest className="text-blue-500" />, value: "3+", label: "Open Source Projects" },
        { icon: <FiUsers className="text-blue-500" />, value: "3+", label: "Happy Clients" }
    ]

    const skills = [
        { name: "React", level: 70 },
        { name: "Next.js", level: 75 },
        { name: "TypeScript", level: 80 },
        { name: "Tailwind CSS", level: 95 },
        { name: "Node.js", level: 50 },
        { name: "Express", level: 50 }
    ]

    return (
        <section className="py-16 md:py-24 px-6 bg-white">
            <div className="max-w-7xl mx-auto">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                    className="text-center mb-16"
                >
                    <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
                        About Me
                    </h2>
                    <motion.div
                        initial={{ scaleX: 0 }}
                        whileInView={{ scaleX: 1 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.8, delay: 0.2 }}
                        className="w-24 h-1 bg-gradient-to-r from-blue-500 to-purple-500 mx-auto rounded-full"
                    />
                </motion.div>

                <div className="grid md:grid-cols-2 gap-12 items-center">
                    <motion.div
                        initial={{ opacity: 0, x: -20 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6, delay: 0.2 }}
                        className="space-y-6"
                    >
                        <h3 className="text-2xl font-semibold text-gray-800">
                            Curious about me? Here you go!
                        </h3>

                        <p className="text-gray-600 leading-relaxed">
                            I'm a passionate frontend developer with expertise in React, Next.js, and modern
                            JavaScript frameworks. With a background in design, I bring both technical skills
                            and aesthetic sensibility to every project.
                        </p>

                        <p className="text-gray-600 leading-relaxed">
                            When I'm not coding, you'll find me exploring new technologies, contributing to
                            open-source projects, or sharing knowledge through blog posts and tutorials.
                        </p>

                        <div className="pt-4">
                            <h4 className="font-medium text-gray-800 mb-4">My Skills</h4>
                            <div className="space-y-3">
                                {skills.map((skill) => (
                                    <div key={skill.name} className="relative">
                                        <div className="flex justify-between mb-1">
                                            <span className="text-sm font-medium text-gray-700">{skill.name}</span>
                                            <span className="text-sm text-gray-500">{skill.level}%</span>
                                        </div>
                                        <div className="w-full bg-gray-200 rounded-full h-2">
                                            <motion.div
                                                initial={{ width: 0 }}
                                                whileInView={{ width: `${skill.level}%` }}
                                                viewport={{ once: true }}
                                                transition={{ duration: 1, delay: 0.3 }}
                                                className="h-2 rounded-full bg-gradient-to-r from-blue-500 to-purple-500"
                                            />
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </motion.div>

                    <motion.div
                        initial={{ opacity: 0, x: 20 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6, delay: 0.2 }}
                        className="grid grid-cols-2 gap-4"
                    >
                        {stats.map((stat, index) => (
                            <motion.div
                                key={stat.label}
                                whileHover={{ y: -8, scale: 1.02 }}
                                whileTap={{ scale: 0.98 }}
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ duration: 0.5, delay: 0.1 * index }}
                                className="bg-gray-50 p-6 rounded-xl shadow-sm hover:shadow-md transition-all border border-gray-100"
                            >
                                <div className="flex items-center gap-3">
                                    <motion.div
                                        whileHover={{ rotate: [0, 10, -10, 0] }}
                                        transition={{ duration: 0.6 }}
                                    >
                                        {stat.icon}
                                    </motion.div>
                                    <div className="text-blue-600 text-3xl font-bold">{stat.value}</div>
                                </div>
                                <motion.div
                                    className="text-gray-600 mt-2"
                                    whileHover={{ x: 3 }}
                                >
                                    {stat.label}
                                </motion.div>
                            </motion.div>
                        ))}
                    </motion.div>
                </div>
            </div>
        </section>
    )
}

export default AboutSection