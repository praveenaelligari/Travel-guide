const fs = require('fs');
const path = require('path');

const dir = path.join(__dirname, 'src', 'data');
const files = fs.readdirSync(dir).filter(f => f.endsWith('.js'));

files.forEach(f => {
  const filePath = path.join(dir, f);
  let content = fs.readFileSync(filePath, 'utf8');
  let original = content;

  // Optimize Unsplash images
  content = content.replace(/images\.unsplash\.com\/([^?\"']+)(?:\?[^\"']*)?/g, (match, p1) => {
    return `images.unsplash.com/${p1}?q=50&w=800&auto=format&fit=crop`;
  });

  // Optimize Wikimedia commons images to 800px thumbnails
  // Example: https://upload.wikimedia.org/wikipedia/commons/0/0d/Rio_de_Janeiro_-_Cristo_Redentor_01.jpg
  // To: https://upload.wikimedia.org/wikipedia/commons/thumb/0/0d/Rio_de_Janeiro_-_Cristo_Redentor_01.jpg/800px-Rio_de_Janeiro_-_Cristo_Redentor_01.jpg
  content = content.replace(/upload\.wikimedia\.org\/wikipedia\/(commons|en)\/([0-9a-f])\/([0-9a-f]{2})\/([^\"'\/]+)/g, (match, wiki, p1, p2, filename) => {
    // If it's already a thumb string, skip
    if (wiki === 'commons' && match.includes('/thumb/')) return match;
    const decoded = decodeURIComponent(filename);
    return `upload.wikimedia.org/wikipedia/${wiki}/thumb/${p1}/${p2}/${filename}/800px-${filename}`;
  });

  // Also replace some common heavy image sources like wallpapercave
  // Just use a free image resizing proxy for anything that's not unsplash or wikimedia? No, that relies on external services.
  // We'll leave the rest, but Unsplash & Wikimedia represent most of them.

  if (original !== content) {
    fs.writeFileSync(filePath, content, 'utf8');
    console.log('Optimized images in:', f);
  }
});
