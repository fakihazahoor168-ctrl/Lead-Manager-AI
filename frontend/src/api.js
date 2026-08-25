import axios from 'axios';

const API_BASE = 'http://localhost:5000/api';

export async function fetchLeads() {
  const response = await axios.get(`${API_BASE}/leads`);
  return response.data;
}
export async function generateReply(lead) {
  const response = await axios.post(`${API_BASE}/ai/reply`, lead);
  return response.data.draft;
}
export async function createLead(lead) {
  const response = await axios.post(`${API_BASE}/leads`, lead);
  return response.data;
}