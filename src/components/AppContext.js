// src/AppContext.js
import { createContext, useState, useEffect } from "react";
import axios from "axios";

export const AppContext = createContext();

export function AppProvider({ children }) {
  const [services, setServices] = useState([]);
  const [projects, setProjects] = useState([]);

  // API Base URL from env or fallback to localhost
  const API_URL = process.env.REACT_APP_API_URL || "http://localhost:5000";

  // Fetch Services
  const fetchServices = async () => {
    try {
      const res = await axios.get(`${API_URL}/api/services`);
      setServices(res.data);
    } catch (err) {
      console.error("Error fetching services:", err);
    }
  };

  // Fetch Projects
  const fetchProjects = async () => {
    try {
      const res = await axios.get(`${API_URL}/api/projects`);
      setProjects(res.data);
    } catch (err) {
      console.error("Error fetching projects:", err);
    }
  };

  useEffect(() => {
    fetchServices();
    fetchProjects();
  }, []);

  // Add Service
  const addService = async (service) => {
    try {
      const res = await axios.post(`${API_URL}/api/services`, service);
      setServices((prev) => [...prev, res.data]);
    } catch (err) {
      console.error("Error adding service:", err);
    }
  };

  // Delete Service
  const deleteService = async (id) => {
    try {
      await axios.delete(`${API_URL}/api/services/${id}`);
      setServices((prev) => prev.filter((s) => s._id !== id));
    } catch (err) {
      console.error("Error deleting service:", err);
    }
  };

  // Add Project
  const addProject = async (project) => {
    try {
      const res = await axios.post(`${API_URL}/api/projects`, project);
      setProjects((prev) => [...prev, res.data]);
    } catch (err) {
      console.error("Error adding project:", err);
    }
  };

  // Delete Project
  const deleteProject = async (id) => {
    try {
      await axios.delete(`${API_URL}/api/projects/${id}`);
      setProjects((prev) => prev.filter((p) => p._id !== id));
    } catch (err) {
      console.error("Error deleting project:", err);
    }
  };

  return (
    <AppContext.Provider
      value={{ services, projects, addService, deleteService, addProject, deleteProject }}
    >
      {children}
    </AppContext.Provider>
  );
}
