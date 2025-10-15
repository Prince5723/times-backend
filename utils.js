// Function to decode HTML entities
function decodeHTMLEntities(text) {
  const entities = {
    '&amp;': '&',
    '&lt;': '<',
    '&gt;': '>',
    '&quot;': '"',
    '&#39;': "'",
    '&apos;': "'",
    '&#x27;': "'",
    '&nbsp;': ' '
  };
  
  return text.replace(/&[^;]+;/g, (entity) => {
    return entities[entity] || entity; 
  });
}

module.exports = {
  decodeHTMLEntities
};