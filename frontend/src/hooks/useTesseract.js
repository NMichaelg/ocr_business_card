// src/hooks/useTesseract.js
import Tesseract from 'tesseract.js'; // Import from npm package

export const useTesseract = () => {
  // Tesseract.js is imported at module level, so it's immediately available
  // No need for state/effect since this is a static initialization
  // This hook can be extended later for lazy loading or worker initialization if needed
  return true;
};