const express = require('express');
const router = express.Router();
const { getContacts, createContact } = require('../services/crmService');
const { getLeadStatus } = require('../services/slaChecker');

router.get('/', async (req, res) => {
  try {
    const contacts = await getContacts();

    const leadsWithStatus = contacts.map(contact => ({
      id: contact.id,
      firstname: contact.properties.firstname,
      lastname: contact.properties.lastname,
      email: contact.properties.email,
      lastModified: contact.properties.lastmodifieddate,
      status: getLeadStatus(contact.properties.lastmodifieddate)
    }));

    res.json(leadsWithStatus);
  } catch (error) {
    console.error(error.response?.data || error.message);
    res.status(500).json({ error: 'Failed to fetch leads from CRM' });
  }
});

module.exports = router;

router.post('/', async (req, res) => {
  try {
    const { firstname, lastname, email } = req.body;

    if (!firstname || !email) {
      return res.status(400).json({ error: 'Name and email are required' });
    }

    const newContact = await createContact({ firstname, lastname, email });
    res.status(201).json(newContact);
  } catch (error) {
    console.error(error.response?.data || error.message);
    res.status(500).json({ error: 'Failed to create lead in CRM' });
  }
});