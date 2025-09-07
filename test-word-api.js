const axios = require('axios');

const API_BASE = 'http://localhost:3000';

async function testWordSuggestionAPI() {
  console.log('🧪 Testing Word Suggestion API...\n');

  const testCases = [
    { word: 'instrumntal', expected: 'instrumental' },
    { word: 'enviroment', expected: 'environment' },
    { word: 'recieve', expected: 'receive' },
    { word: 'seperate', expected: 'separate' },
    { word: 'definately', expected: 'definitely' },
    { word: 'occured', expected: 'occurred' },
    { word: 'neccessary', expected: 'necessary' },
    { word: 'accomodate', expected: 'accommodate' },
    { word: 'embarass', expected: 'embarrass' },
    { word: 'maintainance', expected: 'maintenance' }
  ];

  for (const testCase of testCases) {
    try {
      console.log(`Testing: "${testCase.word}"`);
      
      const response = await axios.post(`${API_BASE}/api/suggest-spelling`, {
        word: testCase.word
      });

      console.log(`✅ Response:`, response.data);
      
      // Check if the expected word is in the suggestions
      const hasExpected = response.data.suggestions.includes(testCase.expected);
      console.log(`🎯 Expected "${testCase.expected}" found: ${hasExpected ? '✅' : '❌'}`);
      
    } catch (error) {
      console.log(`❌ Error testing "${testCase.word}":`, error.response?.data || error.message);
    }
    
    console.log('---');
  }

  // Test error cases
  console.log('\n🧪 Testing Error Cases...\n');

  const errorCases = [
    { word: '', description: 'Empty word' },
    { word: null, description: 'Null word' },
    { word: 123, description: 'Number instead of string' },
    { word: 'a'.repeat(101), description: 'Word too long' }
  ];

  for (const errorCase of errorCases) {
    try {
      console.log(`Testing error case: ${errorCase.description}`);
      
      const response = await axios.post(`${API_BASE}/api/suggest-spelling`, {
        word: errorCase.word
      });

      console.log(`❌ Expected error but got success:`, response.data);
      
    } catch (error) {
      console.log(`✅ Expected error received:`, error.response?.status, error.response?.data?.message);
    }
    
    console.log('---');
  }
}

// Run the test
testWordSuggestionAPI().catch(console.error);

