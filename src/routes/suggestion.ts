import { Router, Request, Response } from 'express';
import { generateSuggestions } from '../utils/gpt';
import { getToneDescription, combineToneDescriptions, getAvailableTones } from '../utils/tones';

const router = Router();

interface SuggestRequest {
  text: string;
  tone: string | string[];
  customToneDescription?: string;
}

interface SuggestResponse {
  original: string;
  suggestions: string[];
}

// POST /api/suggest
router.post('/suggest', async (req: Request, res: Response) => {
  try {
    const { text, tone, customToneDescription }: SuggestRequest = req.body;

    // Validate required fields
    if (!text || !tone) {
      return res.status(400).json({
        error: 'Bad request',
        message: 'Both "text" and "tone" fields are required'
      });
    }

    // Validate text length
    if (text.length > 5000) {
      return res.status(400).json({
        error: 'Bad request',
        message: 'Text must be 5000 characters or less'
      });
    }

    // Normalize tone to array
    const toneArray = Array.isArray(tone) ? tone : [tone];

    // Get tone description
    let toneDescription: string;
    if (toneArray.includes('custom')) {
      if (!customToneDescription) {
        return res.status(400).json({
          error: 'Bad request',
          message: 'customToneDescription is required when tone includes "custom"'
        });
      }
      toneDescription = customToneDescription;
    } else {
      // Validate all tones exist
      const availableTones = getAvailableTones();
      const invalidTones = toneArray.filter(t => !availableTones.includes(t));
      
      if (invalidTones.length > 0) {
        return res.status(400).json({
          error: 'Bad request',
          message: `Invalid tone(s): ${invalidTones.join(', ')}. Available tones: ${availableTones.join(', ')}`
        });
      }

      // Combine multiple tones
      toneDescription = combineToneDescriptions(toneArray);
    }

    // Generate suggestions using GPT
    const suggestions = await generateSuggestions(text, toneDescription);

    const response: SuggestResponse = {
      original: text,
      suggestions
    };

    res.json(response);

  } catch (error) {
    console.error('Error in /api/suggest:', error);
    res.status(500).json({
      error: 'Internal server error',
      message: 'Failed to generate suggestions'
    });
  }
});

export default router;
