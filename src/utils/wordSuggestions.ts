import Fuse from 'fuse.js';
// @ts-ignore - wordlist-english doesn't have type definitions
import wordlist from 'wordlist-english';

// Get the full English wordlist for better coverage
const words = wordlist['english'];

// Convert words array to objects with 'value' property for Fuse.js
const wordsWithValue = words.map((word: string) => ({ value: word }));

// Initialize Fuse.js with the English wordlist
// Using a more lenient configuration for better typo detection
const fuse = new Fuse(wordsWithValue, {
  // Threshold: 0.0 = perfect match, 1.0 = match anything
  // 0.8 is more lenient to catch more typos
  threshold: 0.8,
  
  // Location: roughly where in the text is the pattern expected
  location: 0,
  
  // Distance: how far from the location to search
  distance: 100,
  
  // MinMatchCharLength: minimum length of the matching substring
  minMatchCharLength: 1,
  
  // IncludeScore: include the score in the results
  includeScore: true,
  
  // IncludeMatches: include the matched characters in the results
  includeMatches: false,
  
  // ShouldSort: sort results by score
  shouldSort: true,
  
  // Keys: which fields to search in (in this case, the word itself)
  keys: ['value']
});

/**
 * Get word suggestions using fuzzy matching
 * @param word - The misspelled word to find suggestions for
 * @param limit - Maximum number of suggestions to return (default: 5)
 * @returns Array of suggested words
 */
export function getWordSuggestions(word: string, limit: number = 5): string[] {
  try {
    // Normalize the input word (lowercase, trim whitespace)
    const normalizedWord = word.toLowerCase().trim();
    
    // If the word is empty or too short, return empty array
    if (!normalizedWord || normalizedWord.length < 2) {
      return [];
    }
    
    // Search for similar words using Fuse.js
    // We need to wrap the word in an object since Fuse expects objects with keys
    const searchResults = fuse.search({ value: normalizedWord });
    
    // Extract just the word values and limit to the requested number
    const suggestions = searchResults
      .slice(0, limit)
      .map(result => (result.item as any).value);
    
    return suggestions;
    
  } catch (error) {
    console.error('Error in getWordSuggestions:', error);
    return [];
  }
}

/**
 * Check if a word exists in the dictionary
 * @param word - The word to check
 * @returns True if the word exists in the dictionary
 */
export function isWordInDictionary(word: string): boolean {
  try {
    const normalizedWord = word.toLowerCase().trim();
    return words.includes(normalizedWord);
  } catch (error) {
    console.error('Error in isWordInDictionary:', error);
    return false;
  }
}
