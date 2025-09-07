# Typie Backend

AI-powered writing assistant backend API built with TypeScript and Express.

## Features

- **Grammar correction** – fix typos, punctuation, and grammatical errors
- **Sentence beautification** – improve clarity, conciseness, and flow
- **Tone adjustment** – preset tones (formal, casual, funny) or custom tones
- **Multiple suggestions** – provides 3 alternative rewrites
- **API-first design** – ready for integration with apps like Teams, Slack, or browser extensions

## Setup

1. **Install dependencies:**
   ```bash
   npm install
   ```

2. **Create environment file:**
   Create a `.env` file in the root directory with:
   ```
   PORT=3000
   OPENAI_API_KEY=your_openai_api_key_here
   NODE_ENV=development
   ```

3. **Get OpenAI API Key:**
   - Go to [OpenAI Platform](https://platform.openai.com/)
   - Create an account and get your API key
   - Add it to your `.env` file

## Running the Application

### Development Mode
```bash
npm run dev
```
This uses `ts-node-dev` for hot reloading during development.

### Production Mode
```bash
npm run build
npm start
```

## API Endpoints

### Health Check
```
GET /health
```
Returns server status and timestamp.

### Generate Suggestions
```
POST /api/suggest
```

**Request Body:**
```json
{
  "text": "Your text to improve here",
  "tone": "formal|casual|funny|custom",
  "customToneDescription": "Description of custom tone (required if tone is 'custom')"
}
```

**Response:**
```json
{
  "original": "Your original text",
  "suggestions": [
    "First improved version",
    "Second improved version", 
    "Third improved version"
  ]
}
```

## Available Tones

- **formal**: Professional, sophisticated language
- **casual**: Friendly, conversational tone
- **funny**: Humorous, witty style
- **custom**: User-defined tone description

## Project Structure

```
typie-backend/
├── src/
│   ├── routes/
│   │   └── suggestion.ts
│   ├── utils/
│   │   ├── gpt.ts
│   │   └── tones.ts
│   ├── data/
│   │   └── tones.json
│   └── index.ts
├── dist/ (generated)
├── package.json
├── tsconfig.json
└── README.md
```

## Example Usage

```bash
curl -X POST http://localhost:3000/api/suggest \
  -H "Content-Type: application/json" \
  -d '{
    "text": "this is a test message that needs improvment",
    "tone": "formal"
  }'
```
