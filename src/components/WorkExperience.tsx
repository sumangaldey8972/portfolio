"use client"

import { motion } from "framer-motion"
import { FiBriefcase, FiCalendar, FiMapPin, FiCode, FiUsers } from "react-icons/fi"

const experiences = [
    {
        id: 1,
        designation: "Sr. Software Engineer",
        companyName: "Satadru Technology Pvt LTD",
        from: "Sep 2024",
        to: "Present",
        description: "Leading HRMS development in React. Currently building a CRM with Next.js as Team Lead.",
        mode: "Remote",
        location: "Kolkata",
        tech: ["React", "Next.js", "Node.js", "MongoDB"],
        accentColor: "text-purple-600"
    },
    {
        id: 2,
        designation: "Jr. Software Engineer",
        companyName: "Digital Sherpa",
        from: "Jan 2024",
        to: "Sep 2024",
        description: "Redesigned projects in Angular and developed new features.",
        mode: "Office",
        location: "Kolkata",
        tech: ["Angular", "TypeScript", "RxJS", "SCSS"],
        accentColor: "text-pink-600"
    },
    {
        id: 3,
        designation: "Frontend Developer",
        companyName: "Technokart Consultancy Services LLP",
        from: "Feb 2023",
        to: "Dec 2023",
        description: "Built React frontends and learned fullstack with Node.js & MongoDB.",
        mode: "Office",
        location: "Mumbai",
        tech: ["React", "Node.js", "Express", "MongoDB"],
        accentColor: "text-blue-600"
    }
]

const WorkExperience = () => {
    return (
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5 }}
                className="text-center mb-12"
            >
                <h2 className="text-3xl font-bold text-gray-900 mb-3">Work Experience</h2>
                <div className="w-16 h-1 bg-gradient-to-r from-purple-500 to-blue-500 mx-auto rounded-full" />
            </motion.div>

            <div className="space-y-8">
                {experiences.map((exp, i) => (
                    <motion.div
                        key={exp.id}
                        initial={{ opacity: 0, x: i % 2 === 0 ? 20 : -20 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true, margin: "-50px" }}
                        transition={{ duration: 0.5, delay: i * 0.1 }}
                        className="relative"
                    >
                        {/* Timeline dot */}
                        <div className="absolute left-0 top-6 -ml-3 w-6 h-6 rounded-full bg-gradient-to-br from-purple-500 to-blue-500 shadow-md flex items-center justify-center text-white">
                            <FiBriefcase className="text-xs" />
                        </div>

                        <div className="ml-8 pl-4 border-l-2 border-gray-200 pb-8 relative">
                            {/* Date badge */}
                            <div className="absolute -top-3 left-0 transform translate-x-4 bg-white px-3 py-1 rounded-full shadow-sm border border-gray-200 text-sm font-medium">
                                {exp.from} — {exp.to}
                            </div>

                            {/* Experience card */}
                            <div className="bg-white p-6 rounded-lg border border-gray-200 shadow-sm hover:shadow-md transition-shadow">
                                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-4">
                                    <div>
                                        <h3 className="text-xl font-bold text-gray-900">{exp.designation}</h3>
                                        <h4 className={`text-lg font-semibold ${exp.accentColor}`}>{exp.companyName}</h4>
                                    </div>
                                    <div className="flex items-center gap-2 text-sm text-gray-600">
                                        <FiMapPin className="text-gray-500" />
                                        <span>{exp.location}</span>
                                        <span className="mx-1">•</span>
                                        {exp.mode === 'Remote' ? (
                                            <FiCode className="text-gray-500" />
                                        ) : (
                                            <FiUsers className="text-gray-500" />
                                        )}
                                        <span>{exp.mode}</span>
                                    </div>
                                </div>

                                <p className="text-gray-600 mb-4">{exp.description}</p>

                                <div className="flex flex-wrap gap-2">
                                    {exp.tech.map((tech) => (
                                        <motion.span
                                            key={tech}
                                            whileHover={{ scale: 1.05 }}
                                            className="px-3 py-1 bg-gray-100 text-gray-800 rounded-full text-xs font-medium"
                                        >
                                            {tech}
                                        </motion.span>
                                    ))}
                                </div>
                            </div>
                        </div>
                    </motion.div>
                ))}
            </div>
        </div>

    )
}

export default WorkExperience