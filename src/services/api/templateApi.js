// src/services/api/templateApi.js
import axios from "axios";

const BASE_URL = "https://localhost:7021/api";

const getAuthHeaders = () => {
  const token = localStorage.getItem('token');
  return {
    "Content-Type": "application/json",
    "Authorization": token ? `Bearer ${token}` : ''
  };
};

const templateApi = {
  // Get all categories
  getCategories: async () => {
    try {
      const response = await axios.get(`${BASE_URL}/Category`, {
        headers: getAuthHeaders()
      });
      return response.data;
    } catch (error) {
      console.error("Get categories error:", error);
      throw error.response?.data || { error: error.message };
    }
  },

  // Get templates by category
  getTemplatesByCategory: async (categoryId) => {
    try {
      const response = await axios.get(`${BASE_URL}/Category/${categoryId}/templates`, {
        headers: getAuthHeaders()
      });
      return response.data;
    } catch (error) {
      console.error("Get templates error:", error);
      throw error.response?.data || { error: error.message };
    }
  },

  // Get template details with variables
  getTemplate: async (templateId) => {
    try {
      const response = await axios.get(`${BASE_URL}/Template/${templateId}`, {
        headers: getAuthHeaders()
      });
      return response.data;
    } catch (error) {
      console.error("Get template error:", error);
      throw error.response?.data || { error: error.message };
    }
  },

  // Generate PDF from template
  generatePdf: async (templateId, data) => {
    try {
      const response = await axios.post(
        `${BASE_URL}/Template/${templateId}/generate-pdf`,
        data,
        {
          headers: getAuthHeaders(),
          responseType: 'blob'
        }
      );
      return response.data;
    } catch (error) {
      console.error("Generate PDF error:", error);
      throw error.response?.data || { error: error.message };
    }
  },

  // Generate DOCX from template
  generateDocx: async (templateId, data) => {
    try {
      const response = await axios.post(
        `${BASE_URL}/Template/${templateId}/generate-docx`,
        data,
        {
          headers: getAuthHeaders(),
          responseType: 'blob'
        }
      );
      return response.data;
    } catch (error) {
      console.error("Generate DOCX error:", error);
      throw error.response?.data || { error: error.message };
    }
  },

  // Save document to case
  saveToCase: async (templateId, caseId, data) => {
    try {
      const response = await axios.post(
        `${BASE_URL}/Template/${templateId}/save-to-case/${caseId}`,
        data,
        {
          headers: getAuthHeaders()
        }
      );
      return response.data;
    } catch (error) {
      console.error("Save to case error:", error);
      throw error.response?.data || { error: error.message };
    }
  }
};

export default templateApi;
