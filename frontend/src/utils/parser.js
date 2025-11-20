export const parseOCRResult = (text) => {
  const lines = text.split('\n').map(l => l.trim()).filter(l => l.length > 0);
  
  const info = {
    name: '',
    jobTitle: '',
    company: '',
    email: '',
    phone: '',
    website: '',
    address: ''
  };

  // Regex Patterns
  const emailRegex = /[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}/;
  const phoneRegex = /(?:(?:\+?1\s*(?:[.-]\s*)?)?(?:\(\s*([2-9]1[02-9]|[2-9][02-8]1|[2-9][02-8][02-9])\s*\)|([2-9]1[02-9]|[2-9][02-8]1|[2-9][02-8][02-9]))\s*(?:[.-]\s*)?)?([2-9]1[02-9]|[2-9][02-9]1|[2-9][02-9]{2})\s*(?:[.-]\s*)?([0-9]{4})(?:\s*(?:#|x\.?|ext\.?|extension)\s*(\d+))?/;
  const urlLooseRegex = /(www\.[a-zA-Z0-9-]+\.[a-z]{2,}|[a-zA-Z0-9-]+\.(com|org|net|io|co))/i;

  // Heuristics loop
  let potentialNames = [];

  lines.forEach((line) => {
    // Check for Email
    if (!info.email && emailRegex.test(line)) {
      const match = line.match(emailRegex);
      info.email = match[0];
      return; 
    }

    // Check for Phone (avoiding dates or random numbers slightly)
    if (!info.phone && phoneRegex.test(line) && line.replace(/\D/g,'').length >= 7) {
      // Clean up phone number
      info.phone = line.replace(/[^\d+()\-\s]/g, '').trim();
      return;
    }

    // Check for Website
    if (!info.website && urlLooseRegex.test(line) && !line.includes('@')) {
      const match = line.match(urlLooseRegex);
      info.website = match[0];
      return;
    }

    // Guessing Name/Company: Usually the first few lines, capitalized, no numbers
    // Exclude lines that look like addresses or slogans
    if (line.length > 2 && !line.match(/\d/) && !line.includes('@') && !line.includes('www')) {
        potentialNames.push(line);
    }
  });

  // Simplistic Assignment of remaining text
  if (potentialNames.length > 0) {
    info.name = potentialNames[0]; // Assume first prominent line is name
    if (potentialNames.length > 1) {
        // Check if second line might be a job title or company
        // Common Job keywords
        const jobKeywords = ['Manager', 'Director', 'Engineer', 'Developer', 'Officer', 'Consultant', 'CEO', 'CTO', 'Founder', 'Specialist'];
        const isJob = jobKeywords.some(keyword => potentialNames[1].includes(keyword));
        
        if (isJob) {
            info.jobTitle = potentialNames[1];
            if (potentialNames.length > 2) info.company = potentialNames[2];
        } else {
            info.company = potentialNames[1];
        }
    }
  }

  return info;
};