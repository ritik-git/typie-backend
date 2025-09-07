"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.getWordSuggestions = getWordSuggestions;
exports.isWordInDictionary = isWordInDictionary;
const fuse_js_1 = __importDefault(require("fuse.js"));
// @ts-ignore - wordlist-english doesn't have type definitions
const wordlist_english_1 = __importDefault(require("wordlist-english"));
// Get the English words with frequency 60 (richer vocabulary)
const words = wordlist_english_1.default['english/60'];
// Initialize Fuse.js with the English wordlist
// Using a simple configuration that focuses on string similarity
const fuse = new fuse_js_1.default(words, {
    // Threshold: 0.0 = perfect match, 1.0 = match anything
    // 0.6 is a good balance for catching typos while avoiding too many false positives
    threshold: 0.6,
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
function getWordSuggestions(word, limit = 5) {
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
            .map(result => result.item.value);
        return suggestions;
    }
    catch (error) {
        console.error('Error in getWordSuggestions:', error);
        return [];
    }
}
/**
 * Check if a word exists in the dictionary
 * @param word - The word to check
 * @returns True if the word exists in the dictionary
 */
function isWordInDictionary(word) {
    try {
        const normalizedWord = word.toLowerCase().trim();
        return words.includes(normalizedWord);
    }
    catch (error) {
        console.error('Error in isWordInDictionary:', error);
        return false;
    }
}
//# sourceMappingURL=wordSuggestions.js.map