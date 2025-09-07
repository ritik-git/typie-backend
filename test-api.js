// Simple test script to verify the API works
const axios = require('axios');

const BASE_URL = 'http://localhost:3000';

async function testAPI() {
  try {
    console.log('🧪 Testing Typie Backend API...\n');

    // Test health endpoint
    console.log('1. Testing health endpoint...');
    const healthResponse = await axios.get(`${BASE_URL}/health`);
    console.log('✅ Health check:', healthResponse.data);
    console.log('');

    // Test suggestion endpoint (this will fail without OpenAI API key, but we can test the structure)
    console.log('2. Testing suggestion endpoint...');
    try {
      const suggestionResponse = await axios.post(`${BASE_URL}/api/suggest`, {
        text: 'this is a test message that needs improvment',
        tone: 'formal'
      });
      console.log('✅ Suggestion response:', suggestionResponse.data);
    } catch (error) {
      if (error.response?.status === 500 && error.response?.data?.message?.includes('OPENAI_API_KEY')) {
        console.log('⚠️  Suggestion endpoint structure is correct, but OpenAI API key is missing');
        console.log('   Expected error:', error.response.data.message);
      } else {
        console.log('❌ Unexpected error:', error.response?.data || error.message);
      }
    }

    console.log('\n🎉 API structure test completed!');
    console.log('📝 To test with real suggestions, add your OpenAI API key to the .env file');

  } catch (error) {
    console.error('❌ Test failed:', error.message);
  }
}

// Only run if this file is executed directly
if (require.main === module) {
  testAPI();
}

module.exports = testAPI;
