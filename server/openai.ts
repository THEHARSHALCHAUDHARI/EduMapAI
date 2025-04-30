import OpenAI from "openai";

// the newest OpenAI model is "gpt-4o" which was released May 13, 2024. do not change this unless explicitly requested by the user
const openai = new OpenAI({ apiKey: process.env.OPENAI_API_KEY || "dummy-key-for-development" });

import { storage } from "./storage";

/**
 * Analyzes user learning patterns and generates insights
 * @param userId The ID of the user to analyze
 * @returns Analysis results
 */
export async function analyzeUserLearningPatterns(userId: number): Promise<any> {
  try {
    // In a production environment, we would:
    // 1. Fetch user's learning patterns, progress, and content interaction history
    // 2. Format the data for the OpenAI API
    // 3. Make the API call
    // 4. Process the results and store insights

    // For this implementation, we'll simulate the process
    const learningPatterns = await storage.getUserLearningPatterns(userId);
    const progress = await storage.getUserProgress(userId);
    
    // If we don't have sufficient data, return early
    if (!progress) {
      console.log(`Not enough data to analyze patterns for user ${userId}`);
      return { success: false, message: "Insufficient data for analysis" };
    }

    // In a real implementation, we would make this API call
    // For development without an API key, we'll skip the actual call
    if (!process.env.OPENAI_API_KEY || process.env.OPENAI_API_KEY === "dummy-key-for-development") {
      console.log("Skipping OpenAI API call (no valid API key)");
      return simulateAIAnalysis(userId, progress);
    }

    // Format data for OpenAI
    const prompt = `
      Analyze this user's learning patterns and provide educational recommendations:
      
      User Progress: ${JSON.stringify(progress)}
      Learning Patterns: ${JSON.stringify(learningPatterns)}
      
      Based on this data, provide:
      1. Top 3 topics the user should focus on next
      2. Learning strengths and weaknesses
      3. Recommended study schedule
      
      Format the response as a structured JSON object.
    `;

    // Make OpenAI API call
    const response = await openai.chat.completions.create({
      model: "gpt-4o",
      messages: [
        {
          role: "system",
          content: "You are an AI educational advisor that analyzes learning patterns and provides personalized recommendations."
        },
        {
          role: "user",
          content: prompt
        }
      ],
      response_format: { type: "json_object" }
    });

    // Parse the response
    const analysis = JSON.parse(response.choices[0].message.content);
    
    // Store recommendations if any were generated
    if (analysis.recommendations && Array.isArray(analysis.recommendations)) {
      for (const rec of analysis.recommendations) {
        await storage.createRecommendation({
          userId,
          contentItemId: rec.contentId,
          reason: rec.reason,
          importance: rec.importance
        });
      }
    }

    return analysis;
  } catch (error) {
    console.error("Error analyzing learning patterns:", error);
    return { success: false, error: "Failed to analyze learning patterns" };
  }
}

/**
 * Generates AI recommendations for a user based on an upcoming exam
 * @param userId The ID of the user to generate recommendations for
 * @param examId Optional exam ID to focus recommendations on
 * @returns Job ID for the recommendation generation process
 */
export async function generateAiRecommendations(userId: number, examId?: number): Promise<string> {
  try {
    // Generate a job ID
    const jobId = `rec-${userId}-${Date.now()}`;
    
    // In a production system, we would:
    // 1. Queue this job to run asynchronously
    // 2. Fetch relevant user data, exam info, and learning history
    // 3. Make OpenAI API call
    // 4. Process and store recommendations
    
    // For this implementation, we'll simulate the process
    setTimeout(async () => {
      try {
        // Get user data, progress, and exam info if applicable
        const progress = await storage.getUserProgress(userId);
        let examInfo = null;
        if (examId) {
          const exams = await storage.getUserExams(userId);
          examInfo = exams.find(e => e.id === examId);
        }
        
        // If we have a valid API key, make the real call
        if (process.env.OPENAI_API_KEY && process.env.OPENAI_API_KEY !== "dummy-key-for-development") {
          // Format the prompt based on available data
          const prompt = `
            Generate personalized learning recommendations for this student:
            
            Progress Data: ${JSON.stringify(progress)}
            ${examInfo ? `Upcoming Exam: ${JSON.stringify(examInfo)}` : ''}
            
            Based on this information, provide:
            1. Top 5 topics the student should focus on
            2. For each topic, provide a reason why it's important
            3. Assign an importance score (0-100) to each recommendation
            
            Format the response as a structured JSON array of recommendations.
          `;
          
          // Make the OpenAI API call
          const response = await openai.chat.completions.create({
            model: "gpt-4o",
            messages: [
              {
                role: "system",
                content: "You are an AI educational advisor that generates personalized learning recommendations."
              },
              {
                role: "user", 
                content: prompt
              }
            ],
            response_format: { type: "json_object" }
          });
          
          // Parse and store recommendations
          const result = JSON.parse(response.choices[0].message.content);
          
          if (result.recommendations && Array.isArray(result.recommendations)) {
            for (const rec of result.recommendations) {
              await storage.createRecommendation({
                userId,
                contentItemId: rec.contentId,
                reason: rec.reason,
                importance: rec.importance
              });
            }
          }
        } else {
          // Simulate recommendations for development
          await simulateRecommendations(userId, examId);
        }
        
        console.log(`Generated recommendations for user ${userId} (job: ${jobId})`);
      } catch (innerError) {
        console.error(`Error in recommendation job ${jobId}:`, innerError);
      }
    }, 500); // Small delay to simulate async processing
    
    return jobId;
  } catch (error) {
    console.error("Error generating AI recommendations:", error);
    throw error;
  }
}

// Helper function to simulate AI learning pattern analysis without API calls
function simulateAIAnalysis(userId: number, progress: any): any {
  // Create a simulated analysis response
  return {
    success: true,
    userId,
    strengths: [
      {
        subject: "Physics",
        topic: "Mechanics",
        confidence: 0.85
      },
      {
        subject: "Mathematics",
        topic: "Algebra",
        confidence: 0.92
      }
    ],
    weaknesses: [
      {
        subject: "Chemistry",
        topic: "Organic Chemistry",
        confidence: 0.78
      },
      {
        subject: "Physics",
        topic: "Electromagnetism",
        confidence: 0.65
      }
    ],
    recommendations: [
      {
        contentId: 22,
        topic: "Organic Chemistry Fundamentals",
        reason: "Identified as a weak area with importance for upcoming exam",
        importance: 90
      },
      {
        contentId: 15,
        topic: "Electromagnetism Principles",
        reason: "Significant knowledge gap detected",
        importance: 85
      },
      {
        contentId: 36,
        topic: "Complex Numbers",
        reason: "Prerequisite for advanced topics in your curriculum",
        importance: 75
      }
    ],
    suggestedSchedule: {
      daily: {
        minutes: 120,
        distribution: [
          { subject: "Chemistry", percentage: 40 },
          { subject: "Physics", percentage: 30 },
          { subject: "Mathematics", percentage: 30 }
        ]
      },
      focusAreas: [
        "Organic Chemistry Reactions",
        "Electromagnetic Field Theory",
        "Complex Number Operations"
      ]
    }
  };
}

// Helper function to simulate AI recommendations without API calls
async function simulateRecommendations(userId: number, examId?: number): Promise<void> {
  // Create a set of simulated recommendations
  const recommendations = [
    {
      contentId: 7,
      reason: "This topic appears in 40% of past exams and your current mastery level is low. Dedicate time to understand centripetal force concepts.",
      importance: 85
    },
    {
      contentId: 22,
      reason: "Your progress in this area is significantly below average. We recommend focusing on reaction mechanisms and naming conventions.",
      importance: 75
    },
    {
      contentId: 36,
      reason: "Based on your learning patterns, you would benefit from additional practice with complex number operations and graphical representations.",
      importance: 65
    }
  ];
  
  // Store the simulated recommendations
  for (const rec of recommendations) {
    await storage.createRecommendation({
      userId,
      contentItemId: rec.contentId,
      reason: rec.reason,
      importance: rec.importance
    });
  }
}

/**
 * Fetches user learning patterns for analysis
 * Helper method in a real implementation that would communicate with storage
 */
async function getUserLearningPatterns(userId: number): Promise<any[]> {
  // This would fetch actual data from storage in a real implementation
  return []; // Placeholder
}
