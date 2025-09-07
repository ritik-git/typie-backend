"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const gpt_1 = require("../utils/gpt");
const tones_1 = require("../utils/tones");
const router = (0, express_1.Router)();
// POST /api/suggest
router.post('/suggest', async (req, res) => {
    try {
        const { text, tone, customToneDescription } = req.body;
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
        let toneDescription;
        if (toneArray.includes('custom')) {
            if (!customToneDescription) {
                return res.status(400).json({
                    error: 'Bad request',
                    message: 'customToneDescription is required when tone includes "custom"'
                });
            }
            toneDescription = customToneDescription;
        }
        else {
            // Validate all tones exist
            const availableTones = (0, tones_1.getAvailableTones)();
            const invalidTones = toneArray.filter(t => !availableTones.includes(t));
            if (invalidTones.length > 0) {
                return res.status(400).json({
                    error: 'Bad request',
                    message: `Invalid tone(s): ${invalidTones.join(', ')}. Available tones: ${availableTones.join(', ')}`
                });
            }
            // Combine multiple tones
            toneDescription = (0, tones_1.combineToneDescriptions)(toneArray);
        }
        // Generate suggestions using GPT
        const suggestions = await (0, gpt_1.generateSuggestions)(text, toneDescription);
        const response = {
            original: text,
            suggestions
        };
        res.json(response);
    }
    catch (error) {
        console.error('Error in /api/suggest:', error);
        res.status(500).json({
            error: 'Internal server error',
            message: 'Failed to generate suggestions'
        });
    }
});
exports.default = router;
//# sourceMappingURL=suggestion.js.map