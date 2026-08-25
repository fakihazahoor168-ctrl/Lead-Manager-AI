function getLeadStatus(lastModifiedDate) {
  const lastContact = new Date(lastModifiedDate);
  const now = new Date();
  const hoursSinceContact = (now - lastContact) / (1000 * 60 * 60);

  if (hoursSinceContact > 48) {
    return 'urgent';
  } else if (hoursSinceContact > 24) {
    return 'warning';
  } else {
    return 'ok';
  }
}

module.exports = { getLeadStatus };