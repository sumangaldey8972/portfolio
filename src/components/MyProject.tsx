"use client"

import { motion } from "framer-motion"
import Image from "next/image"
import { useState } from "react"
import { FiChevronLeft, FiChevronRight, FiExternalLink, FiGithub } from "react-icons/fi"
import image1 from "@/assets/hrms-admin/add_office_location.png"
import image2 from "@/assets/hrms-admin/Roster.png"
import image3 from "@/assets/hrms-admin/create_roster.png"
import image4 from "@/assets/hrms-admin/approvals.png"
import image5 from "@/assets/hrms-admin/settings.png"
import image6 from "@/assets/hrms-admin/assets.png"
import image7 from "@/assets/hrms-admin/attendance_details.png"
import image8 from "@/assets/hrms-admin/leave_approval.png"
import image9 from "@/assets/hrms-admin/leave_approval_modal.png"
import image10 from "@/assets/hrms-admin/task management.png"
import image11 from "@/assets/hrms-admin/timesheet_approvals.png"
import image12 from "@/assets/hrms-admin/timesheet_details.png"

import apply_leave from "@/assets/hrms-user/apply_leave.png"
import apply_timesheet from "@/assets/hrms-user/apply_timesheet.png"
import Attendance_report from "@/assets/hrms-user/Attendance_report.png"
import Dashboard from "@/assets/hrms-user/Dashboard.png"
import Punch_attendance from "@/assets/hrms-user/Punch_attendance.png"
import regularization from "@/assets/hrms-user/regularization.png"
import reports from "@/assets/hrms-user/reports.png"
import roster from "@/assets/hrms-user/roster.png"
import timesheet_list from "@/assets/hrms-user/timesheet_list.png"

const projects = [
    {
        id: 1,
        name: "HRMS (HR Management System) ADMIN",
        techStack: ["React", "Redux-toolkit", "React.Memo", "Tailwind Css", "Javascript", "NodeJs", "ExpressJs"],
        description: "A comprehensive system for managing employee data, attendance, assets, roster, approvals, reports, and settings within an organization. Streamlines HR processes with intuitive interfaces and powerful automation.",
        images: [image1, image2, image3, image4, image5, image6, image7, image8, image9, image10, image11, image12],
        // githubUrl: "#",
        liveUrl: "https://admin-hrms.vaarat.co.in/",
        features: [
            "Employee data management",
            "Attendance tracking",
            "Leave approval system",
            "Roster creation",
            "Asset management",
            "Timesheet approvals"
        ]
    },
    {
        id: 2,
        name: "HRMS (HR Management System) USER",
        techStack: ["React", "Redux-toolkit", "React.Memo", "Tailwind Css", "Javascript", "NodeJs", "ExpressJs"],
        description: "A web-based Human Resource Management System designed for employees to manage their personal and professional information seamlessly. The system allows users to view and update profiles, apply for leave, track attendance, access salary slips, and receive company announcements. Employees get a personalized dashboard that simplifies everyday HR tasks, improves communication.",
        images: [apply_leave, apply_timesheet, Attendance_report, Dashboard, Punch_attendance, regularization, reports, roster, timesheet_list],
        // githubUrl: "#",
        liveUrl: "#",
        features: [
            "Dashboar",
            "Mark Attendance",
            "Request for leave",
            "Timesheet apply",
            "Attendance Regularization",
            "Reports"
        ]
    },
    // Add more projects here
]

const ImageCarousel = ({ images }: { images: any[] }) => {
    const [currentIndex, setCurrentIndex] = useState(0)

    const prevImage = () => {
        setCurrentIndex((prev) => (prev === 0 ? images.length - 1 : prev - 1))
    }

    const nextImage = () => {
        setCurrentIndex((prev) => (prev === images.length - 1 ? 0 : prev + 1))
    }

    return (
        <div className="relative aspect-video bg-gradient-to-br from-blue-50/50 to-purple-50/50 rounded-t-2xl overflow-hidden group">
            <motion.div
                key={currentIndex}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.5 }}
                className="absolute inset-0"
            >
                <Image
                    src={images[currentIndex]}
                    alt={`Project image ${currentIndex + 1}`}
                    fill
                    className="object-contain p-4"
                    priority={currentIndex < 3} // Only prioritize first few images
                />
            </motion.div>

            {/* Navigation arrows */}
            <motion.button
                onClick={prevImage}
                whileHover={{ scale: 1.1, backgroundColor: "rgba(255,255,255,0.9)" }}
                whileTap={{ scale: 0.9 }}
                className="absolute left-4 top-1/2 -translate-y-1/2 bg-white/80 text-gray-800 p-2 rounded-full shadow-lg opacity-0 group-hover:opacity-100 transition-all backdrop-blur-sm z-10"
                aria-label="Previous image"
            >
                <FiChevronLeft size={20} />
            </motion.button>
            <motion.button
                onClick={nextImage}
                whileHover={{ scale: 1.1, backgroundColor: "rgba(255,255,255,0.9)" }}
                whileTap={{ scale: 0.9 }}
                className="absolute right-4 top-1/2 -translate-y-1/2 bg-white/80 text-gray-800 p-2 rounded-full shadow-lg opacity-0 group-hover:opacity-100 transition-all backdrop-blur-sm z-10"
                aria-label="Next image"
            >
                <FiChevronRight size={20} />
            </motion.button>

            {/* Indicators */}
            <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-2 z-10">
                {images.map((_, index) => (
                    <motion.button
                        key={index}
                        onClick={() => setCurrentIndex(index)}
                        whileHover={{ scale: 1.2 }}
                        className={`h-2 rounded-full transition-all ${currentIndex === index ? 'bg-blue-600 w-6' : 'bg-gray-300/80 w-2'}`}
                        aria-label={`Go to image ${index + 1}`}
                    />
                ))}
            </div>

            {/* Gradient overlay */}
            <div className="absolute inset-0 bg-gradient-to-t from-black/10 to-transparent pointer-events-none" />
        </div>
    )
}

const ProjectCard = ({ project }: { project: typeof projects[0] }) => {
    return (
        <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.6 }}
            whileHover={{ y: -8 }}
            className="bg-white rounded-2xl overflow-hidden shadow-xl hover:shadow-2xl transition-all border border-gray-100/50 hover:border-gray-200 group"
        >
            <ImageCarousel images={project.images} />

            <div className="p-6 md:p-8">
                <div className="flex justify-between items-start mb-4">
                    <motion.h3
                        className="text-2xl md:text-3xl font-bold text-gray-800 bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ delay: 0.2 }}
                    >
                        {project.name}
                    </motion.h3>

                    <div className="flex gap-3">
                        {project.liveUrl && (
                            <motion.a
                                href={project.liveUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                whileHover={{ y: -2, scale: 1.05 }}
                                whileTap={{ scale: 0.95 }}
                                className="p-2 text-blue-600 hover:text-blue-800 transition-colors"
                                aria-label="View live project"
                            >
                                <FiExternalLink size={20} />
                            </motion.a>
                        )}
                    </div>
                </div>

                <motion.p
                    className="text-gray-600 mb-6 leading-relaxed"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.3 }}
                >
                    {project.description}
                </motion.p>

                {project.features && (
                    <motion.div
                        className="mb-6"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ delay: 0.35 }}
                    >
                        <h4 className="font-semibold text-gray-700 mb-2">Key Features:</h4>
                        <ul className="grid grid-cols-2 gap-2 text-sm">
                            {project.features.map((feature, index) => (
                                <motion.li
                                    key={index}
                                    initial={{ x: -10, opacity: 0 }}
                                    animate={{ x: 0, opacity: 1 }}
                                    transition={{ delay: 0.1 * index + 0.4 }}
                                    className="flex items-center gap-2 text-gray-600"
                                >
                                    <span className="w-1.5 h-1.5 rounded-full bg-blue-500" />
                                    {feature}
                                </motion.li>
                            ))}
                        </ul>
                    </motion.div>
                )}

                <motion.div
                    className="flex flex-wrap gap-2 mt-6 pt-4 border-t border-gray-100"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.4 }}
                >
                    {project.techStack.map((tech, index) => (
                        <motion.span
                            key={tech}
                            initial={{ scale: 0 }}
                            animate={{ scale: 1 }}
                            transition={{
                                type: "spring",
                                stiffness: 300,
                                damping: 20,
                                delay: 0.05 * index
                            }}
                            className="px-3 py-1.5 bg-gradient-to-br from-blue-50 to-purple-50 text-blue-600 text-xs font-medium rounded-full border border-blue-100 hover:border-blue-200 transition-colors"
                        >
                            {tech}
                        </motion.span>
                    ))}
                </motion.div>
            </div>
        </motion.div>
    )
}

const MyProject = () => {
    return (
        <div className=" mx-auto">
            <motion.div
                initial={{ opacity: 0, y: -20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
                className="text-center mb-16"
            >
                <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
                    My <span className="bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">Projects</span>
                </h2>
                <p className="text-lg text-gray-500 max-w-2xl mx-auto mb-6">
                    Here are some of my featured works. Each project represents unique challenges and solutions.
                </p>
                <div className="w-32 h-1.5 bg-gradient-to-r from-blue-400 to-purple-400 mx-auto rounded-full" />
            </motion.div>

            <div className="grid md:grid-cols-2 lg:grid-cols-2 gap-8">
                {projects.map((project) => (
                    <ProjectCard key={project.id} project={project} />
                ))}
            </div>

            {projects.length === 0 && (
                <motion.div
                    className="text-center py-12"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                >
                    <p className="text-gray-500">No projects to display at the moment.</p>
                </motion.div>
            )}

            <motion.div
                className="text-center mt-16"
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
                transition={{ delay: 0.4 }}
            >
                <a
                    href="#"
                    className="inline-block px-8 py-3 bg-gradient-to-r from-blue-600 to-purple-600 text-white font-medium rounded-full shadow-lg hover:shadow-xl transition-all hover:scale-[1.02]"
                >
                    View All Projects
                </a>
            </motion.div>
        </div>
    )
}

export default MyProject