const GAS_URL = import.meta.env.VITE_GOOGLE_APP_SCRIPT_URL;

export const fetchQuestions = async (count = 5) => {
  if (!GAS_URL || GAS_URL.includes('PLEASE_REPLACE')) {
    // Return mock data if URL not set
    console.warn('GAS URL not set, using mock data');
    const mockQuestions = Array.from({ length: count }, (_, i) => ({
      id: i + 1,
      question: `This is a mock question #${i + 1}?`,
      options: ['Option A', 'Option B', 'Option C', 'Option D'],
      answer: ['A', 'B', 'C', 'D'][Math.floor(Math.random() * 4)] // Random answer for mock
    }));
    return new Promise(resolve => setTimeout(() => resolve(mockQuestions), 500));
  }

  try {
    // FIXED: Removed spaces around query parameters which caused malformed URLs
    const response = await fetch(`${GAS_URL}?action=getQuestions&count=${count}`);
    if (!response.ok) throw new Error('Network response was not ok');
    const data = await response.json();
    return data;
  } catch (error) {
    console.error('Error fetching questions:', error);
    throw error;
  }
};

export const submitResult = async (resultData) => {
  // resultData: { id: string, score: number, total: number, passed: boolean }
  if (!GAS_URL || GAS_URL.includes('PLEASE_REPLACE')) {
    console.warn('GAS URL not set, mock submit');
    return new Promise(resolve => setTimeout(() => resolve({ success: true }), 500));
  }

  try {
    // Using text/plain to avoid CORS preflight issues with GAS Web App
    const response = await fetch(GAS_URL, {
      method: 'POST',
      headers: {
        'Content-Type': 'text/plain;charset=utf-8',
      },
      body: JSON.stringify({ ...resultData, action: 'submitScore' })
    });

    const data = await response.json();
    return data;
  } catch (error) {
    console.error('Error submitting result:', error);
    throw error;
  }
};
