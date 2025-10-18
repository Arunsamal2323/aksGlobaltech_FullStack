import axios from "axios";

const api = import.meta.env.VITE_API_URL

// 🔧 Base API configuration
const API = axios.create({
  baseURL: api || "http://127.0.0.1:8000/api/", // change to your production URL later
});

// ==================== SERVICES ====================
export const getServices = () => API.get("services/");
export const getServiceById = (id) => API.get(`services/${id}/`);

// ==================== CLIENTS ====================
export const getClients = () => API.get("clients/");
export const getClientById = (id) => API.get(`clients/${id}/`);

// ==================== PROJECTS ====================
export const getProjects = () => API.get("projects/");
export const getProjectById = (id) => API.get(`projects/${id}/`);

// ==================== EMPLOYEES ====================
export const getEmployees = () => API.get("employees/");
export const getEmployeeById = (id) => API.get(`employees/${id}/`);

// ==================== INTERNSHIPS ====================
export const getInternshipPrograms = () => API.get("internship-programs/");
export const getInternshipProgramById = (id) =>
  API.get(`internship-programs/${id}/`);

// --- Internship Application (POST Form) ---
export const applyForInternship = (formData) =>
  API.post("internship-applications/", formData, {
    headers: { "Content-Type": "multipart/form-data" },
  });

// ==================== TESTIMONIALS ====================
export const getTestimonials = () => API.get("testimonials/");

// ==================== CONTACT FORM ====================
export const sendContactMessage = (formData) =>
  API.post("contact-messages/", formData);

// ==================== COMBINED HOME PAGE (Optional) ====================
// If you create a Django API endpoint `/api/homepage/`
export const getHomepageData = () => API.get("homepage/");



// ==================== Blogs ====================
// If you create a Django API endpoint `Blogs`
// Fetch all blogs
export const getBlogs = () => API.get("blogs/");

// Fetch single blog by slug
export const getBlog = (slug) => API.get(`blogs/${slug}/`);

