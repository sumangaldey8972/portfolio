"use client"

import { motion } from "framer-motion"
import { FiGithub, FiLinkedin, FiMail, FiPhone, FiFileText } from "react-icons/fi"


const ContactSection = () => {

    const socialLinks = [
        { icon: <FiGithub />, label: "GitHub", url: "https://github.com/sumangaldey8972" },
        { icon: <FiLinkedin />, label: "LinkedIn", url: "https://linkedin.com/in/sumangaldey8972" },
        { icon: <FiMail />, label: "Email", url: "mailto:sumangaldey8972@email.com" },
        { icon: <FiPhone />, label: "Phone", url: "tel:+91 8509529889" }
    ]

    return (
        <section className="py-16 md:py-24 px-6 bg-gray-50">
            <div className="max-w-4xl mx-auto">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                    className="text-center mb-16"
                >
                    <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
                        Get In Touch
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
                        transition={{ duration: 0.6 }}
                        className="space-y-8"
                    >
                        <div>
                            <h3 className="text-2xl font-semibold text-gray-800 mb-6">
                                Let's work together
                            </h3>
                            <p className="text-gray-600 leading-relaxed">
                                I'm currently available for freelance projects or full-time opportunities.
                                Reach out to discuss how I can help bring your ideas to life.
                            </p>
                        </div>

                        <div className="space-y-6">
                            {socialLinks.map((link, index) => (
                                <motion.a
                                    key={link.label}
                                    href={link.url}
                                    initial={{ opacity: 0, x: -20 }}
                                    whileInView={{ opacity: 1, x: 0 }}
                                    viewport={{ once: true }}
                                    transition={{ duration: 0.6, delay: index * 0.1 }}
                                    className="flex items-center gap-4 group"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                >
                                    <motion.span
                                        className="p-3 bg-white rounded-lg shadow-sm group-hover:shadow-md group-hover:bg-blue-50 transition-all"
                                        whileHover={{ rotate: 10 }}
                                    >
                                        {link.icon}
                                    </motion.span>
                                    <div>
                                        <p className="text-gray-500 text-sm">{link.label}</p>
                                        <p className="text-gray-800 font-medium group-hover:text-blue-600 transition-colors">
                                            {link.url.replace(/mailto:|tel:/, '')}
                                        </p>
                                    </div>
                                </motion.a>
                            ))}
                        </div>
                    </motion.div>

                    <motion.div
                        initial={{ opacity: 0, x: 20 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6 }}
                        className="bg-white p-8 rounded-xl shadow-lg border border-gray-100"
                    >
                        <div className="text-center mb-8">
                            <h3 className="text-2xl font-semibold text-gray-800 mb-2">
                                My Resume
                            </h3>
                            <p className="text-gray-600">
                                Download my professional resume to learn more about my experience and skills
                            </p>
                        </div>

                        <div className="flex flex-col gap-4">
                            <motion.a
                                href="/Sumangal-Dey-Resume.pdf" // Replace with your resume path
                                download="Sumangal-Dey-Resume.pdf"
                                whileHover={{ y: -3 }}
                                whileTap={{ scale: 0.98 }}
                                className="px-6 py-4 bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-lg font-medium flex items-center justify-center gap-3 shadow-lg hover:shadow-xl transition-all"
                            >
                                <FiFileText className="text-xl" />
                                Download Resume (PDF)
                            </motion.a>

                            <motion.a
                                href="/Sumangal-Dey-Resume.pdf" // Replace with your resume path
                                target="_blank"
                                rel="noopener noreferrer"
                                whileHover={{ y: -3 }}
                                whileTap={{ scale: 0.98 }}
                                className="px-6 py-4 border-2 border-gray-200 text-gray-700 rounded-lg font-medium flex items-center justify-center gap-3 hover:border-blue-500 hover:text-blue-600 transition-all"
                            >
                                <FiFileText className="text-xl" />
                                View Resume
                            </motion.a>
                        </div>

                        <div className="mt-8 pt-6 border-t border-gray-100">
                            <h4 className="text-lg font-medium text-gray-800 mb-4">Currently Looking For:</h4>
                            <div className="flex flex-wrap gap-3">
                                {['Full-time Roles', 'Freelance Projects', 'Open Source Contributions'].map((item) => (
                                    <motion.span
                                        key={item}
                                        whileHover={{ scale: 1.05 }}
                                        className="px-3 py-1 bg-blue-50 text-blue-600 rounded-full text-sm"
                                    >
                                        {item}
                                    </motion.span>
                                ))}
                            </div>
                        </div>
                    </motion.div>
                </div>
            </div>
        </section>
    )
}

export default ContactSection

let experience = [
    {
        id: 1,
        designation: "Sr. Software Engineer",
        companyName: "Satadru Technology Pvt LTD",
        from: "23/09/2024",
        to: "",  // present
        description: "Joined this startup as a Senior Software Engineer and led the development of HRMS (Human Resource Management System), built from scratch using React. The application is now actively used by employees. Currently working on a CRM project using Next.js, taking on the role of Team Lead—managing team concerns, guiding members, and providing ongoing support.",
        mode: "Remote",
        location: "Kolkata, West Bengal"
    },
    {
        id: 2,
        designation: "Jr. Software Engineer",
        companyName: "Digital Sherpa",
        from: "16/01/2024",
        to: "20/09/2024",  // present
        description: "Joined as a Junior Software Engineer, collaborating with the existing team on ongoing projects. Redesigned the project from scratch and developed new features based on requirements using Angular.",
        mode: "Office",
        location: "Kolkata, West Bengal"
    },
    {
        id: 3,
        designation: "Sr. Software Engineer",
        companyName: "Satadru Technology Pvt LTD",
        from: "27/02/2023",
        to: "27/11/2023",  // present
        description: "Joined as a fresher and gained my first hands-on experience working on live projects. Learned extensively about React, Node.js, Express, and MongoDB. Successfully contributed to building a live project from scratch, primarily focusing on the frontend, and also collaborated on existing projects. ",
        mode: "Office",
        location: "Mumbai, West Bengal"
    }
]