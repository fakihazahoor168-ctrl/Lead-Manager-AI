const axios = require('axios');

const hubspotApi = axios.create({
  baseURL: 'https://api.hubapi.com',
  headers: {
    Authorization: `Bearer ${process.env.HUBSPOT_TOKEN}`
  }
});

async function getContacts() {
  const response = await hubspotApi.get('/crm/v3/objects/contacts', {
    params: {
      limit: 20,
      properties: 'firstname,lastname,email,lastmodifieddate'
    }
  });
  return response.data.results;
}

async function createContact(leadData) {
  const response = await hubspotApi.post('/crm/v3/objects/contacts', {
    properties: {
      firstname: leadData.firstname,
      lastname: leadData.lastname,
      email: leadData.email
    }
  });
  return response.data;
}

module.exports = { getContacts, createContact };