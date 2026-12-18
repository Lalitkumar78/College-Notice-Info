/**
 * Seeds the database with sample data for quick local testing.
 * Run with: npm run seed
 * WARNING: this clears existing Users, Notices, Courses, and Results.
 */
require("dotenv").config();
const mongoose = require("mongoose");
const connectDB = require("../config/db");

const User = require("../models/User");
const Notice = require("../models/Notice");
const Course = require("../models/Course");
const Result = require("../models/Result");

const seed = async () => {
  await connectDB();

  console.log("Clearing existing data...");
  await Promise.all([User.deleteMany(), Notice.deleteMany(), Course.deleteMany(), Result.deleteMany()]);

  console.log("Creating users...");
  const admin = await User.create({
    name: "Admin User",
    email: "admin@college.edu",
    password: "admin123",
    role: "admin",
    department: "Administration",
  });

  const faculty = await User.create({
    name: "Dr. Sarah Mehta",
    email: "sarah.mehta@college.edu",
    password: "faculty123",
    role: "faculty",
    department: "Computer Science",
  });

  const student1 = await User.create({
    name: "Rohan Verma",
    email: "rohan.verma@college.edu",
    password: "student123",
    role: "student",
    rollNumber: "CSE2023001",
    department: "Computer Science",
  });

  const student2 = await User.create({
    name: "Ananya Sharma",
    email: "ananya.sharma@college.edu",
    password: "student123",
    role: "student",
    rollNumber: "CSE2023002",
    department: "Computer Science",
  });

  console.log("Creating courses...");
  const courses = await Course.insertMany([
    {
      courseCode: "CSE301",
      title: "Data Structures & Algorithms",
      department: "Computer Science",
      semester: 3,
      credits: 4,
      instructor: "Dr. Sarah Mehta",
      schedule: "Mon/Wed 10:00-11:30 AM",
      description: "Core concepts of data structures, algorithm design, and complexity analysis.",
    },
    {
      courseCode: "CSE302",
      title: "Database Management Systems",
      department: "Computer Science",
      semester: 3,
      credits: 4,
      instructor: "Dr. Sarah Mehta",
      schedule: "Tue/Thu 12:00-1:30 PM",
      description: "Relational and NoSQL databases, normalization, transactions, and indexing.",
    },
    {
      courseCode: "CSE401",
      title: "Operating Systems",
      department: "Computer Science",
      semester: 4,
      credits: 4,
      instructor: "Dr. Ashok Rao",
      schedule: "Mon/Wed 2:00-3:30 PM",
      description: "Processes, threads, memory management, and file systems.",
    },
  ]);

  console.log("Creating notices...");
  await Notice.insertMany([
    {
      title: "Mid-Semester Exam Schedule Released",
      content:
        "The mid-semester examination timetable for all departments has been published. Students are advised to check their respective department notice boards and the exam portal for exact dates and seating arrangements.",
      category: "exam",
      priority: "high",
      postedBy: admin._id,
    },
    {
      title: "Annual Tech Fest 2026 - Registrations Open",
      content:
        "Registrations for the annual technical festival are now open. Events include hackathons, robotics, and paper presentations. Register through the student portal before the deadline.",
      category: "event",
      priority: "normal",
      postedBy: faculty._id,
    },
    {
      title: "Campus Placement Drive - TCS & Infosys",
      content:
        "TCS and Infosys will be conducting an on-campus placement drive next month. Eligible final-year students should submit their resumes through the placement cell portal.",
      category: "placement",
      priority: "high",
      postedBy: admin._id,
    },
    {
      title: "College Closed for Public Holiday",
      content: "The college will remain closed on account of a national holiday. Regular classes will resume the following day.",
      category: "holiday",
      priority: "low",
      postedBy: admin._id,
    },
  ]);

  console.log("Creating sample results...");
  await Result.insertMany([
    {
      student: student1._id,
      course: courses[0]._id,
      semester: 3,
      marksObtained: 88,
      grade: "A",
      remarks: "Excellent performance",
      uploadedBy: faculty._id,
    },
    {
      student: student1._id,
      course: courses[1]._id,
      semester: 3,
      marksObtained: 76,
      grade: "B+",
      remarks: "Good understanding of concepts",
      uploadedBy: faculty._id,
    },
    {
      student: student2._id,
      course: courses[0]._id,
      semester: 3,
      marksObtained: 92,
      grade: "A+",
      remarks: "Outstanding",
      uploadedBy: faculty._id,
    },
  ]);

  console.log("\nSeed data created successfully!\n");
  console.log("Sample login credentials:");
  console.log("  Admin:    admin@college.edu / admin123");
  console.log("  Faculty:  sarah.mehta@college.edu / faculty123");
  console.log("  Student:  rohan.verma@college.edu / student123");
  console.log("  Student:  ananya.sharma@college.edu / student123\n");

  await mongoose.connection.close();
  process.exit(0);
};

seed().catch((err) => {
  console.error("Seeding failed:", err);
  process.exit(1);
});
