import { Router, Request, Response } from 'express';
import { getWordSuggestions } from '../utils/wordSuggestions';

const router = Router();

interface WordSuggestionRequest {
  word: string;
}

interface WordSuggestionResponse {
  word: string;
  suggestions: string[];
}

// POST /api/suggest-spelling
router.post('/suggest-spelling', async (req: Request, res: Response) => {
  try {
    const { word }: WordSuggestionRequest = req.body;

    // Validate required field
    if (!word) {
      return res.status(400).json({
        error: 'Bad request',
        message: 'The "word" field is required'
      });
    }

    // Validate word type
    if (typeof word !== 'string') {
      return res.status(400).json({
        error: 'Bad request',
        message: 'The "word" field must be a string'
      });
    }

    // Validate word length
    if (word.length > 100) {
      return res.status(400).json({
        error: 'Bad request',
        message: 'Word must be 100 characters or less'
      });
    }

    // Get word suggestions using fuzzy matching
    // Fuse.js will find the top 5 closest words based on string similarity
    const suggestions = getWordSuggestions(word, 5);

    const response: WordSuggestionResponse = {
      word: word.trim(),
      suggestions
    };

    res.json(response);

  } catch (error) {
    console.error('Error in /api/suggest-spelling:', error);
    res.status(500).json({
      error: 'Internal server error',
      message: 'Failed to generate word suggestions'
    });
  }
});

export default router;

