const express = require("express");
const fs = require("fs");
const path = require("path");
const app = express();
const port = process.env.PORT || 3000;

app.use(express.static(path.join(__dirname, "public")));
app.use(express.json());

const projects = [
  {
    id: "legal-adviser",
    title: "Legal Adviser Platform",
    stack: "React, Node.js, Express.js, MongoDB, Socket.IO, Vercel, Render",
    summary: "A responsive legal guidance platform with project tracking, client support, and modern UI.",
    description: "Developed a full-stack Legal Adviser Platform using the MERN stack, enabling lawyers and clients to collaborate through a polished user interface and responsive workflows.",
    highlights: [
      "Built a modern dashboard for legal advice and client communication.",
      "Implemented responsive UI with React and Tailwind-inspired styling.",
      "Connected frontend and backend with REST API endpoints for smooth data flow."
    ],
    github: "https://github.com/",
    live: "#",
    image: "https://images.unsplash.com/photo-1551836022-d5d88e9218df?auto=format&fit=crop&w=1200&q=80"
  },
  {
    id: "blood-donor",
    title: "Blood Donor Management",
    stack: "React, JavaScript, REST APIs, Responsive UI",
    summary: "A blood donor system to connect donors with patients and streamline emergency response.",
    description: "Created a Blood Donor Management application to register donors, search blood groups, and manage urgent requests from patients.",
    highlights: [
      "Developed donor registration, search, and management features.",
      "Delivered an accessible UI for fast emergency response and donor matching.",
      "Focused on usability and real-time availability information."
    ],
    github: "https://github.com/",
    live: "#",
    image: "https://images.unsplash.com/photo-1532938911079-1b06ac7ceec7?auto=format&fit=crop&w=1200&q=80"
  },
  {
    id: "student-dashboard",
    title: "Student Dashboard",
    stack: "React.js, CRUD, Notifications, Responsive Design",
    summary: "A student management dashboard with CRUD, notifications, and clean interaction flow.",
    description: "Built a Student Management Dashboard with create, read, update, and delete features for student records and a notification system for actions.",
    highlights: [
      "Implemented CRUD operations for student records.",
      "Added notifications for create, update, and delete actions.",
      "Designed an intuitive dashboard for administrators and teachers."
    ],
    github: "https://github.com/",
    live: "#",
    image: "https://images.unsplash.com/photo-1519389950473-47ba0277781c?auto=format&fit=crop&w=1200&q=80"
  }
];

app.get("/api/projects", (req, res) => {
  res.json(projects);
});

app.get("/api/projects/:id", (req, res) => {
  const project = projects.find((item) => item.id === req.params.id);
  if (!project) {
    return res.status(404).json({ error: "Project not found" });
  }
  res.json(project);
});

app.post("/api/contact", (req, res) => {
  const { name, email, message } = req.body;
  if (!name || !email || !message) {
    return res.status(400).json({ error: "Please fill all fields." });
  }

  const contactEntry = {
    id: Date.now(),
    name,
    email,
    message,
    receivedAt: new Date().toISOString()
  };

  const contactsPath = path.join(__dirname, "contacts.json");
  const existing = fs.existsSync(contactsPath)
    ? JSON.parse(fs.readFileSync(contactsPath, "utf8") || "[]")
    : [];
  existing.push(contactEntry);
  fs.writeFileSync(contactsPath, JSON.stringify(existing, null, 2), "utf8");

  res.status(201).json({ status: "success", message: "Thank you! Your message has been received." });
});

app.listen(port, () => {
  console.log(`Portfolio server running at http://localhost:${port}`);
});
