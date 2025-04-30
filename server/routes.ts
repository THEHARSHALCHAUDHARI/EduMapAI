import type { Express, Request, Response } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { generateAiRecommendations, analyzeUserLearningPatterns } from "./openai";
import jwt from "jsonwebtoken";
import bcrypt from "bcryptjs";
import { z } from "zod";
import { insertUserSchema } from "@shared/schema";

const JWT_SECRET = process.env.JWT_SECRET || "edumap-ai-secret-key";

// Utility function to verify JWT token
const verifyToken = (req: Request, res: Response): { userId: number } | null => {
  try {
    const token = req.headers.authorization?.split(" ")[1];
    if (!token) {
      res.status(401).json({ message: "Authentication required" });
      return null;
    }

    const decoded = jwt.verify(token, JWT_SECRET) as { userId: number };
    return decoded;
  } catch (error) {
    res.status(401).json({ message: "Invalid token" });
    return null;
  }
};

export async function registerRoutes(app: Express): Promise<Server> {
  // Auth endpoints
  app.post("/api/auth/register", async (req, res) => {
    try {
      // Validate request body
      const validationResult = insertUserSchema.safeParse(req.body);
      
      if (!validationResult.success) {
        return res.status(400).json({ 
          message: "Invalid request data",
          errors: validationResult.error.format() 
        });
      }
      
      const { username, password, email } = validationResult.data;

      // Check if user already exists
      const existingUser = await storage.getUserByUsername(username);
      if (existingUser) {
        return res.status(409).json({ message: "Username already exists" });
      }

      // Hash the password
      const hashedPassword = await bcrypt.hash(password, 10);

      // Create the user
      const user = await storage.createUser({
        username,
        password: hashedPassword,
        email
      });

      // Generate token
      const token = jwt.sign({ userId: user.id }, JWT_SECRET, {
        expiresIn: "7d",
      });

      res.status(201).json({
        message: "User registered successfully",
        token,
        user: {
          id: user.id,
          username: user.username,
          email: user.email
        }
      });
    } catch (error) {
      console.error("Registration error:", error);
      res.status(500).json({ message: "Internal server error" });
    }
  });

  app.post("/api/auth/login", async (req, res) => {
    try {
      const { username, password } = req.body;

      // Validate request body
      if (!username || !password) {
        return res.status(400).json({ message: "Username and password required" });
      }

      // Find the user
      const user = await storage.getUserByUsername(username);
      if (!user) {
        return res.status(401).json({ message: "Invalid credentials" });
      }

      // Verify password
      const isPasswordValid = await bcrypt.compare(password, user.password);
      if (!isPasswordValid) {
        return res.status(401).json({ message: "Invalid credentials" });
      }

      // Update last login time
      await storage.updateUserLastLogin(user.id);

      // Generate token
      const token = jwt.sign({ userId: user.id }, JWT_SECRET, {
        expiresIn: "7d",
      });

      res.json({
        token,
        user: {
          id: user.id,
          username: user.username,
          email: user.email
        }
      });
    } catch (error) {
      console.error("Login error:", error);
      res.status(500).json({ message: "Internal server error" });
    }
  });

  // Educational content endpoints
  app.get("/api/boards", async (req, res) => {
    try {
      const boards = await storage.getAllBoards();
      res.json(boards);
    } catch (error) {
      console.error("Error fetching boards:", error);
      res.status(500).json({ message: "Failed to fetch boards" });
    }
  });

  app.get("/api/boards/:boardId/mediums", async (req, res) => {
    try {
      const { boardId } = req.params;
      const mediums = await storage.getMediumsByBoardId(parseInt(boardId));
      res.json(mediums);
    } catch (error) {
      console.error("Error fetching mediums:", error);
      res.status(500).json({ message: "Failed to fetch mediums" });
    }
  });

  app.get("/api/mediums/:mediumId/standards", async (req, res) => {
    try {
      const { mediumId } = req.params;
      const standards = await storage.getStandardsByMediumId(parseInt(mediumId));
      res.json(standards);
    } catch (error) {
      console.error("Error fetching standards:", error);
      res.status(500).json({ message: "Failed to fetch standards" });
    }
  });

  app.get("/api/standards/:standardId/semesters", async (req, res) => {
    try {
      const { standardId } = req.params;
      const semesters = await storage.getSemestersByStandardId(parseInt(standardId));
      res.json(semesters);
    } catch (error) {
      console.error("Error fetching semesters:", error);
      res.status(500).json({ message: "Failed to fetch semesters" });
    }
  });

  app.get("/api/standards/:standardId/subjects", async (req, res) => {
    try {
      const { standardId } = req.params;
      const { semesterId } = req.query;
      
      let subjects;
      if (semesterId) {
        subjects = await storage.getSubjectsByStandardAndSemester(
          parseInt(standardId), 
          parseInt(semesterId as string)
        );
      } else {
        subjects = await storage.getSubjectsByStandardId(parseInt(standardId));
      }
      
      res.json(subjects);
    } catch (error) {
      console.error("Error fetching subjects:", error);
      res.status(500).json({ message: "Failed to fetch subjects" });
    }
  });

  app.get("/api/subjects/:subjectId/chapters", async (req, res) => {
    try {
      const { subjectId } = req.params;
      const chapters = await storage.getChaptersBySubjectId(parseInt(subjectId));
      res.json(chapters);
    } catch (error) {
      console.error("Error fetching chapters:", error);
      res.status(500).json({ message: "Failed to fetch chapters" });
    }
  });

  app.get("/api/chapters/:chapterId", async (req, res) => {
    try {
      const { chapterId } = req.params;
      const chapter = await storage.getChapterWithContent(parseInt(chapterId));
      if (!chapter) {
        return res.status(404).json({ message: "Chapter not found" });
      }
      res.json(chapter);
    } catch (error) {
      console.error("Error fetching chapter:", error);
      res.status(500).json({ message: "Failed to fetch chapter" });
    }
  });

  app.get("/api/content/:contentId", async (req, res) => {
    try {
      const { contentId } = req.params;
      const content = await storage.getContentItem(parseInt(contentId));
      if (!content) {
        return res.status(404).json({ message: "Content not found" });
      }
      res.json(content);
    } catch (error) {
      console.error("Error fetching content:", error);
      res.status(500).json({ message: "Failed to fetch content" });
    }
  });

  // Subject browse endpoints
  app.get("/api/subjects", async (req, res) => {
    try {
      const { board, medium, standard, year, subject } = req.query;
      
      // Fetching subjects based on query parameters
      // This could include advanced filtering logic based on available parameters
      const subjects = await storage.getFilteredSubjects({
        boardName: board as string,
        mediumName: medium as string,
        standardName: standard as string,
        semesterName: year as string,
        subjectName: subject as string
      });
      
      res.json(subjects);
    } catch (error) {
      console.error("Error fetching filtered subjects:", error);
      res.status(500).json({ message: "Failed to fetch subjects" });
    }
  });

  // User progress endpoints (require authentication)
  app.get("/api/user/progress", async (req, res) => {
    const auth = verifyToken(req, res);
    if (!auth) return;

    try {
      const userId = auth.userId;
      const progress = await storage.getUserProgress(userId);
      res.json(progress);
    } catch (error) {
      console.error("Error fetching user progress:", error);
      res.status(500).json({ message: "Failed to fetch progress data" });
    }
  });

  app.post("/api/user/progress", async (req, res) => {
    const auth = verifyToken(req, res);
    if (!auth) return;

    try {
      const userId = auth.userId;
      const { contentItemId, completed, timeSpentSeconds, masteryLevel } = req.body;
      
      const progressSchema = z.object({
        contentItemId: z.number(),
        completed: z.boolean().optional(),
        timeSpentSeconds: z.number().optional(),
        masteryLevel: z.number().min(0).max(100).optional()
      });
      
      const validationResult = progressSchema.safeParse(req.body);
      if (!validationResult.success) {
        return res.status(400).json({ 
          message: "Invalid request data",
          errors: validationResult.error.format() 
        });
      }
      
      const progress = await storage.updateUserProgress({
        userId,
        contentItemId,
        completed,
        timeSpentSeconds,
        masteryLevel
      });
      
      res.json(progress);
    } catch (error) {
      console.error("Error updating user progress:", error);
      res.status(500).json({ message: "Failed to update progress" });
    }
  });

  // Learning patterns tracking (require authentication)
  app.post("/api/user/learning-pattern", async (req, res) => {
    const auth = verifyToken(req, res);
    if (!auth) return;

    try {
      const userId = auth.userId;
      const { contentItemId, interactionType, metadata } = req.body;
      
      const patternSchema = z.object({
        contentItemId: z.number(),
        interactionType: z.enum(['view', 'skip', 'pause', 'redo']),
        metadata: z.record(z.any()).optional()
      });
      
      const validationResult = patternSchema.safeParse(req.body);
      if (!validationResult.success) {
        return res.status(400).json({ 
          message: "Invalid request data",
          errors: validationResult.error.format() 
        });
      }
      
      const pattern = await storage.recordLearningPattern({
        userId,
        contentItemId,
        interactionType,
        metadata
      });
      
      // Asynchronously analyze the learning pattern
      analyzeUserLearningPatterns(userId).catch(err => {
        console.error("Error analyzing learning patterns:", err);
      });
      
      res.json(pattern);
    } catch (error) {
      console.error("Error recording learning pattern:", error);
      res.status(500).json({ message: "Failed to record learning pattern" });
    }
  });

  // Dashboard data endpoint (require authentication)
  app.get("/api/dashboard", async (req, res) => {
    const auth = verifyToken(req, res);
    if (!auth) return;

    try {
      const userId = auth.userId;
      const dashboardData = await storage.getDashboardData(userId);
      res.json(dashboardData);
    } catch (error) {
      console.error("Error fetching dashboard data:", error);
      res.status(500).json({ message: "Failed to fetch dashboard data" });
    }
  });

  // Progress data endpoint (require authentication)
  app.get("/api/progress", async (req, res) => {
    const auth = verifyToken(req, res);
    if (!auth) return;

    try {
      const userId = auth.userId;
      const progressData = await storage.getDetailedProgressData(userId);
      res.json(progressData);
    } catch (error) {
      console.error("Error fetching progress data:", error);
      res.status(500).json({ message: "Failed to fetch progress data" });
    }
  });

  // Planner data endpoint (require authentication)
  app.get("/api/planner", async (req, res) => {
    const auth = verifyToken(req, res);
    if (!auth) return;

    try {
      const userId = auth.userId;
      const plannerData = await storage.getPlannerData(userId);
      res.json(plannerData);
    } catch (error) {
      console.error("Error fetching planner data:", error);
      res.status(500).json({ message: "Failed to fetch planner data" });
    }
  });

  // Exams endpoints (require authentication)
  app.get("/api/exams", async (req, res) => {
    const auth = verifyToken(req, res);
    if (!auth) return;

    try {
      const userId = auth.userId;
      const exams = await storage.getUserExams(userId);
      res.json(exams);
    } catch (error) {
      console.error("Error fetching user exams:", error);
      res.status(500).json({ message: "Failed to fetch exams" });
    }
  });

  app.post("/api/exams", async (req, res) => {
    const auth = verifyToken(req, res);
    if (!auth) return;

    try {
      const userId = auth.userId;
      const { title, description, date, subjectIds } = req.body;
      
      const examSchema = z.object({
        title: z.string().min(1),
        description: z.string().optional(),
        date: z.string().refine(val => !isNaN(Date.parse(val)), {
          message: "Invalid date format"
        }),
        subjectIds: z.array(z.string())
      });
      
      const validationResult = examSchema.safeParse(req.body);
      if (!validationResult.success) {
        return res.status(400).json({ 
          message: "Invalid request data",
          errors: validationResult.error.format() 
        });
      }
      
      const exam = await storage.createExam({
        userId,
        title,
        description,
        date: new Date(date),
        subjectIds
      });
      
      // Generate AI recommendations based on the new exam
      generateAiRecommendations(userId, exam.id).catch(err => {
        console.error("Error generating AI recommendations:", err);
      });
      
      res.status(201).json(exam);
    } catch (error) {
      console.error("Error creating exam:", error);
      res.status(500).json({ message: "Failed to create exam" });
    }
  });

  // Study plan endpoints (require authentication)
  app.get("/api/study-plans", async (req, res) => {
    const auth = verifyToken(req, res);
    if (!auth) return;

    try {
      const userId = auth.userId;
      const studyPlans = await storage.getUserStudyPlans(userId);
      res.json(studyPlans);
    } catch (error) {
      console.error("Error fetching study plans:", error);
      res.status(500).json({ message: "Failed to fetch study plans" });
    }
  });

  app.post("/api/study-plans", async (req, res) => {
    const auth = verifyToken(req, res);
    if (!auth) return;

    try {
      const userId = auth.userId;
      const { title, description, examId, startDate, endDate } = req.body;
      
      const planSchema = z.object({
        title: z.string().min(1),
        description: z.string().optional(),
        examId: z.number().optional(),
        startDate: z.string().refine(val => !isNaN(Date.parse(val)), {
          message: "Invalid start date format"
        }),
        endDate: z.string().refine(val => !isNaN(Date.parse(val)), {
          message: "Invalid end date format"
        })
      });
      
      const validationResult = planSchema.safeParse(req.body);
      if (!validationResult.success) {
        return res.status(400).json({ 
          message: "Invalid request data",
          errors: validationResult.error.format() 
        });
      }
      
      const plan = await storage.createStudyPlan({
        userId,
        title,
        description,
        examId,
        startDate: new Date(startDate),
        endDate: new Date(endDate)
      });
      
      res.status(201).json(plan);
    } catch (error) {
      console.error("Error creating study plan:", error);
      res.status(500).json({ message: "Failed to create study plan" });
    }
  });

  // AI recommendations endpoints (require authentication)
  app.get("/api/recommendations", async (req, res) => {
    const auth = verifyToken(req, res);
    if (!auth) return;

    try {
      const userId = auth.userId;
      const recommendations = await storage.getUserRecommendations(userId);
      res.json(recommendations);
    } catch (error) {
      console.error("Error fetching recommendations:", error);
      res.status(500).json({ message: "Failed to fetch recommendations" });
    }
  });

  app.post("/api/recommendations/generate", async (req, res) => {
    const auth = verifyToken(req, res);
    if (!auth) return;

    try {
      const userId = auth.userId;
      
      // Trigger asynchronous AI recommendations generation
      const jobId = await generateAiRecommendations(userId);
      
      res.json({ 
        message: "Recommendation generation started",
        jobId
      });
    } catch (error) {
      console.error("Error triggering recommendations:", error);
      res.status(500).json({ message: "Failed to trigger recommendations" });
    }
  });

  const httpServer = createServer(app);
  return httpServer;
}
