"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.generateSuggestions = generateSuggestions;
const openai_1 = __importDefault(require("openai"));
async function generateSuggestions(text, toneDescription) {
    if (!process.env.OPENAI_API_KEY) {
        throw new Error('OPENAI_API_KEY environment variable is not set');
    }
    const openai = new openai_1.default({
        apiKey: process.env.OPENAI_API_KEY,
    });
    const prompt = `You are an AI writing assistant that helps improve text by correcting grammar, enhancing clarity, and applying specific tones. 

Please rewrite the following text to:
1. Fix any grammar, punctuation, and spelling errors
2. Improve clarity, conciseness, and flow
3. Apply the specified tone: ${toneDescription}

Original text: "${text}"

Provide exactly 3 alternative rewrites, each on a new line, numbered 1-3. Each rewrite should be a complete, polished version of the original text.`;
    try {
        const response = await openai.chat.completions.create({
            model: 'gpt-3.5-turbo',
            messages: [
                {
                    role: 'system',
                    content: 'You are a professional writing assistant that improves text quality while maintaining the original meaning and applying the requested tone.'
                },
                {
                    role: 'user',
                    content: prompt
                }
            ],
            max_tokens: 1000,
            temperature: 0.7
        });
        const content = response.choices[0]?.message?.content;
        if (!content) {
            throw new Error('No response from OpenAI API');
        }
        // Parse the numbered suggestions
        const suggestions = content
            .split('\n')
            .filter(line => line.trim().match(/^\d+\./))
            .map(line => line.replace(/^\d+\.\s*/, '').trim())
            .filter(suggestion => suggestion.length > 0);
        if (suggestions.length !== 3) {
            // Fallback: split by line breaks if numbered parsing fails
            const fallbackSuggestions = content
                .split('\n')
                .map(line => line.trim())
                .filter(line => line.length > 0 && !line.match(/^\d+\.$/))
                .slice(0, 3);
            if (fallbackSuggestions.length >= 1) {
                return fallbackSuggestions;
            }
            throw new Error('Failed to parse suggestions from OpenAI response');
        }
        return suggestions;
    }
    catch (error) {
        if (error instanceof Error) {
            throw new Error(`OpenAI API error: ${error.message}`);
        }
        throw error;
    }
}
//# sourceMappingURL=gpt.js.map