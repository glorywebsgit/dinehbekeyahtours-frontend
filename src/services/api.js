import axios from 'axios';

import { API_BASE_URL } from '../config';

export const componentsAPI = {
  // GET all components
  async getComponents() {
    const response = await axios.get(`${API_BASE_URL}/components/`);
    return response.data;
  },

  // GET a single component by ID
  async getComponentById(id) {
    const response = await axios.get(`${API_BASE_URL}/components/${id}`);
    return response.data;
  },

  // GET component by slug (if supported)
  async getComponentBySlug(component_id) {
    const response = await axios.get(`${API_BASE_URL}/components/${component_id}`);
    return response.data;
  },

  // GET only common components (if supported by backend filter)
  async getCommonComponents() {
    const response = await axios.get(`${API_BASE_URL}/components/?is_common=true`);
    return response.data;
  },

  // CREATE a new component
  async createComponent(componentData) {
    const response = await axios.post(`${API_BASE_URL}/components/`, componentData);
    return response.data;
  },

  // UPDATE an existing component
  async updateComponent(id, componentData) {
    const response = await axios.put(`${API_BASE_URL}/components/${id}`, componentData);
    return response.data;
  },

  // DELETE a component
  async deleteComponent(id) {
    const response = await axios.delete(`${API_BASE_URL}/components/${id}`);
    return response.data;
  },

  // DUPLICATE a component (if you have this endpoint)
  async duplicateComponent(id) {
    const response = await axios.post(`${API_BASE_URL}/components/${id}/duplicate`);
    return response.data;
  }
};
