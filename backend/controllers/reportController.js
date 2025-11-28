import Groq from 'groq-sdk';
import { createWorker } from 'tesseract.js';
import pdfParse from 'pdf-parse';
import fs from 'fs';

export const analyzeReport = async (req, res) => {
  try {
    if (!req.files || !req.files.report) {
      return res.status(400).json({ success: false, message: 'No file uploaded' });
    }

    const reportFile = req.files.report;
    let extractedText = '';

    // Check file type and process accordingly
    if (reportFile.mimetype.startsWith('image/')) {
      // Process image with Tesseract.js
      const worker = await createWorker();
      await worker.loadLanguage('eng');
      await worker.initialize('eng');
      const { data: { text } } = await worker.recognize(reportFile.tempFilePath);
      extractedText = text;
      await worker.terminate();
    } else if (reportFile.mimetype === 'application/pdf') {
      // Process PDF
      const dataBuffer = fs.readFileSync(reportFile.tempFilePath);
      const data = await pdfParse(dataBuffer);
      extractedText = data.text;
    } else {
      return res.status(400).json({ success: false, message: 'Unsupported file type' });
    }

    // Clean and format the extracted text
    const cleanedText = cleanExtractedText(extractedText);
    
    // Analyze with LLM (Groq API)
    const analysis = await analyzeWithLLM(cleanedText);

    // Clean up temp file
    fs.unlinkSync(reportFile.tempFilePath);

    res.status(200).json({
      success: true,
      data: analysis
    });

  } catch (error) {
    console.error('Error processing report:', error.message);
    console.error('Error stack:', error.stack);
    res.status(500).json({ 
      success: false, 
      message: 'Error processing report',
      error: error.message 
    });
  }
};

const cleanExtractedText = (text) => {
  // Remove extra whitespace and newlines
  return text
    .replace(/\s+/g, ' ')
    .replace(/\n+/g, '\n')
    .trim();
};

const analyzeWithLLM = async (text) => {
  const groq = new Groq({
    apiKey: process.env.GROQ_API_KEY,
  });

  const prompt = `Analyze the following medical report and extract health parameters in the specified JSON format. 
  For each parameter, include value, unit, normal range, status (low/normal/high), interpretation, and recommendation.
  
  Medical Report:
  ${text}
  
  Return only a valid JSON array of objects with this structure:
  [
    {
      "parameter": "Hemoglobin",
      "value": "14.2",
      "unit": "g/dL",
      "range": "12.0-15.5 g/dL",
      "status": "normal",
      "interpretation": "Hemoglobin level is within the normal range.",
      "recommendation": "Maintain current diet and lifestyle."
    }
  ]`;

  const response = await groq.chat.completions.create({
    messages: [
      {
        role: "system",
        content: "You are a helpful medical assistant that analyzes health reports and provides structured data in JSON format."
      },
      {
        role: "user",
        content: prompt
      }
    ],
    model: "mixtral-8x7b-32768",
    temperature: 0.3,
    max_tokens: 2000,
    response_format: { type: "json_object" }
  });

  try {
    // Parse the JSON response
    const responseContent = response.choices[0].message.content;
    console.log('LLM Response:', responseContent);
    
    const result = JSON.parse(responseContent);
    
    // Handle both direct array response and wrapped response
    if (Array.isArray(result)) {
      return result;
    } else if (result.parameters) {
      return result.parameters;
    } else {
      console.warn('Unexpected response format:', result);
      return result;
    }
  } catch (error) {
    console.error('Error parsing LLM response:', error);
    throw new Error('Failed to parse analysis results: ' + error.message);
  }
};
