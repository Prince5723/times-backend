const https = require('https');
const { decodeHTMLEntities } = require('./utils');

const TIME_URL = 'https://time.com';

// Function to fetch HTML from Time.com
function fetchTimeHTML() {
  return new Promise((resolve, reject) => {
    https.get(TIME_URL, (res) => {
      let data = '';
      
      res.on('data', (chunk) => {
        data += chunk;
      });
      
      res.on('end', () => {
        resolve(data);
      });
    }).on('error', (err) => {
      reject(err);
    });
  });
}

// Function to extract stories from HTML
function extractStories(html) {
  const stories = [];
  const seenLinks = new Set();
  
  // Look for article links with numeric IDs in the URL
  const articlePattern = /<a[^>]+href="((?:https?:\/\/time\.com)?\/\d+\/[^"]+\/?)"[^>]*>([\s\S]*?)<\/a>/gi;
  let match;
  
  while ((match = articlePattern.exec(html)) !== null && stories.length < 6) {
    let link = match[1];
    let content = match[2];
    
    const h3Match = content.match(/<h3[^>]*>(.*?)<\/h3>/i);
    let title = h3Match ? h3Match[1] : content.replace(/<[^>]+>/g, '').trim();
    title = decodeHTMLEntities(title);
    

    if (link.startsWith('/')) {
      link = TIME_URL + link;
    }
    

    if (!seenLinks.has(link) && title.length > 10 && title.length < 200) {
      stories.push({ title, link });
      seenLinks.add(link);
    }
  }
  
  return stories.slice(0, 6);
}

// Function to extract first 3 images
function extractImages(html) {
  const images = [];
  const imgPattern = /<img[^>]*src="([^"]+)"/gi;
  let imgMatch;
  
  while ((imgMatch = imgPattern.exec(html)) !== null && images.length < 3) {
    let imageUrl = imgMatch[1];
    
    imageUrl = decodeHTMLEntities(imageUrl);
    
    if (images.includes(imageUrl)) continue;
    if (imageUrl.includes('logo') || imageUrl.includes('icon')) continue;
    
    if (imageUrl.startsWith('//')) {
      imageUrl = 'https:' + imageUrl;
    } else if (imageUrl.startsWith('/')) {
      imageUrl = TIME_URL + imageUrl;
    }
    
    images.push(imageUrl);
  }
  
  return images.slice(0, 3);
}

module.exports = {
  fetchTimeHTML,
  extractStories,
  extractImages
};