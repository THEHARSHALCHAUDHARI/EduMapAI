import { 
  users, type User, type InsertUser,
  boards, type Board, type InsertBoard,
  mediums, type Medium, type InsertMedium,
  standards, type Standard, type InsertStandard,
  semesters, type Semester, type InsertSemester,
  subjects, type Subject, type InsertSubject,
  chapters, type Chapter, type InsertChapter,
  contentTypes, type ContentType, type InsertContentType,
  contentItems, type ContentItem, type InsertContentItem,
  userProgress, type UserProgress, type InsertUserProgress,
  userLearningPatterns, type UserLearningPattern, type InsertUserLearningPattern,
  exams, type Exam, type InsertExam,
  studyPlans, type StudyPlan, type InsertStudyPlan,
  studyPlanTasks, type StudyPlanTask, type InsertStudyPlanTask,
  aiRecommendations, type AiRecommendation, type InsertAiRecommendation
} from "@shared/schema";
import { db } from "./db";
import { eq } from "drizzle-orm";

// modify the interface with any CRUD methods
// you might need
export interface IStorage {
  // User operations
  getUser(id: number): Promise<User | undefined>;
  getUserByUsername(username: string): Promise<User | undefined>;
  createUser(user: InsertUser): Promise<User>;
  updateUserLastLogin(userId: number): Promise<User>;

  // Board operations
  getAllBoards(): Promise<Board[]>;
  getBoard(id: number): Promise<Board | undefined>;
  createBoard(board: InsertBoard): Promise<Board>;

  // Medium operations
  getMediumsByBoardId(boardId: number): Promise<Medium[]>;
  getMedium(id: number): Promise<Medium | undefined>;
  createMedium(medium: InsertMedium): Promise<Medium>;

  // Standard operations
  getStandardsByMediumId(mediumId: number): Promise<Standard[]>;
  getStandard(id: number): Promise<Standard | undefined>;
  createStandard(standard: InsertStandard): Promise<Standard>;

  // Semester operations
  getSemestersByStandardId(standardId: number): Promise<Semester[]>;
  getSemester(id: number): Promise<Semester | undefined>;
  createSemester(semester: InsertSemester): Promise<Semester>;

  // Subject operations
  getSubjectsByStandardId(standardId: number): Promise<Subject[]>;
  getSubjectsByStandardAndSemester(standardId: number, semesterId: number): Promise<Subject[]>;
  getSubject(id: number): Promise<Subject | undefined>;
  createSubject(subject: InsertSubject): Promise<Subject>;
  getFilteredSubjects(filters: { 
    boardName?: string;
    mediumName?: string;
    standardName?: string;
    semesterName?: string;
    subjectName?: string;
  }): Promise<any[]>;

  // Chapter operations
  getChaptersBySubjectId(subjectId: number): Promise<Chapter[]>;
  getChapter(id: number): Promise<Chapter | undefined>;
  getChapterWithContent(id: number): Promise<any | undefined>;
  createChapter(chapter: InsertChapter): Promise<Chapter>;

  // Content operations
  getContentItem(id: number): Promise<ContentItem | undefined>;
  createContentItem(contentItem: InsertContentItem): Promise<ContentItem>;

  // User Progress operations
  getUserProgress(userId: number): Promise<any>;
  updateUserProgress(progress: InsertUserProgress): Promise<UserProgress>;
  getDetailedProgressData(userId: number): Promise<any>;

  // Learning Pattern operations
  recordLearningPattern(pattern: InsertUserLearningPattern): Promise<UserLearningPattern>;

  // Dashboard operations
  getDashboardData(userId: number): Promise<any>;

  // Planner operations
  getPlannerData(userId: number): Promise<any>;

  // Exams operations
  getUserExams(userId: number): Promise<Exam[]>;
  createExam(exam: Partial<InsertExam> & { userId: number; date: Date }): Promise<Exam>;

  // Study Plan operations
  getUserStudyPlans(userId: number): Promise<StudyPlan[]>;
  createStudyPlan(studyPlan: Partial<InsertStudyPlan> & { userId: number; startDate: Date; endDate: Date }): Promise<StudyPlan>;

  // AI Recommendations operations
  getUserRecommendations(userId: number): Promise<AiRecommendation[]>;
  createRecommendation(recommendation: InsertAiRecommendation): Promise<AiRecommendation>;
}

export class MemStorage implements IStorage {
  private users: Map<number, User>;
  private boards: Map<number, Board>;
  private mediums: Map<number, Medium>;
  private standards: Map<number, Standard>;
  private semesters: Map<number, Semester>;
  private subjects: Map<number, Subject>;
  private chapters: Map<number, Chapter>;
  private contentTypes: Map<number, ContentType>;
  private contentItems: Map<number, ContentItem>;
  private userProgress: Map<number, UserProgress>;
  private userLearningPatterns: Map<number, UserLearningPattern>;
  private exams: Map<number, Exam>;
  private studyPlans: Map<number, StudyPlan>;
  private studyPlanTasks: Map<number, StudyPlanTask>;
  private aiRecommendations: Map<number, AiRecommendation>;

  private userId: number = 1;
  private boardId: number = 1;
  private mediumId: number = 1;
  private standardId: number = 1;
  private semesterId: number = 1;
  private subjectId: number = 1;
  private chapterId: number = 1;
  private contentTypeId: number = 1;
  private contentItemId: number = 1;
  private userProgressId: number = 1;
  private userLearningPatternId: number = 1;
  private examId: number = 1;
  private studyPlanId: number = 1;
  private studyPlanTaskId: number = 1;
  private aiRecommendationId: number = 1;

  constructor() {
    this.users = new Map();
    this.boards = new Map();
    this.mediums = new Map();
    this.standards = new Map();
    this.semesters = new Map();
    this.subjects = new Map();
    this.chapters = new Map();
    this.contentTypes = new Map();
    this.contentItems = new Map();
    this.userProgress = new Map();
    this.userLearningPatterns = new Map();
    this.exams = new Map();
    this.studyPlans = new Map();
    this.studyPlanTasks = new Map();
    this.aiRecommendations = new Map();

    // Initialize with sample data
    this.initializeData();
  }

  private initializeData() {
    // Create boards
    const cbseBoard = this.createBoard({
      name: "CBSE",
      description: "Central Board of Secondary Education"
    });

    const icseBoard = this.createBoard({
      name: "ICSE",
      description: "Indian Certificate of Secondary Education"
    });

    // Create mediums
    const englishMedium = this.createMedium({
      name: "English",
      boardId: cbseBoard.id
    });

    // Create standards
    const class10 = this.createStandard({
      name: "Class 9-10",
      description: "Secondary Education",
      boardId: cbseBoard.id,
      mediumId: englishMedium.id
    });

    const class12Science = this.createStandard({
      name: "Class 11-12 (Science)",
      description: "Higher Secondary Education - Science Stream",
      boardId: cbseBoard.id,
      mediumId: englishMedium.id
    });

    // Create semesters
    const year1 = this.createSemester({
      name: "Year 1",
      standardId: class12Science.id
    });

    // Create subjects
    const physics = this.createSubject({
      name: "Physics",
      description: "Study of matter, energy, and their interactions",
      standardId: class12Science.id,
      semesterId: year1.id,
      iconClass: "ri-atom-line",
      color: "#3B82F6"
    });

    const chemistry = this.createSubject({
      name: "Chemistry",
      description: "Study of substances, their properties, and reactions",
      standardId: class12Science.id,
      semesterId: year1.id,
      iconClass: "ri-flask-line",
      color: "#10B981"
    });

    const mathematics = this.createSubject({
      name: "Mathematics",
      description: "Study of numbers, shapes, and patterns",
      standardId: class12Science.id,
      semesterId: year1.id,
      iconClass: "ri-calculator-line",
      color: "#F59E0B"
    });

    const biology = this.createSubject({
      name: "Biology",
      description: "Study of living organisms and their interactions",
      standardId: class12Science.id,
      semesterId: year1.id,
      iconClass: "ri-microscope-line",
      color: "#8B5CF6"
    });

    // Create chapters for Physics
    const mechanicsChapter = this.createChapter({
      title: "Laws of Motion",
      description: "Newton's laws of motion and their applications",
      subjectId: physics.id,
      orderIndex: 1
    });

    const thermodynamicsChapter = this.createChapter({
      title: "Thermodynamics",
      description: "Study of heat and temperature and their relation to energy and work",
      subjectId: physics.id,
      orderIndex: 2
    });

    // Create content for Laws of Motion chapter
    this.createContentItem({
      title: "Newton's First Law",
      type: "notes",
      content: `
        <h3>Newton's First Law of Motion</h3>
        <p>
          Newton's First Law, also known as the Law of Inertia, states that an object at rest will stay at rest, and an object in motion will stay in motion with the same speed and direction, unless acted upon by an unbalanced force.
        </p>

        <h4>Key Points</h4>
        <ul>
          <li>Objects naturally resist changes in their state of motion.</li>
          <li>The property of resistance to changes in motion is called inertia.</li>
          <li>The mass of an object is a measure of its inertia.</li>
          <li>In the absence of external forces, objects maintain their velocity.</li>
        </ul>

        <h4>Mathematical Representation</h4>
        <p>
          When the net force (∑F) on an object is zero, the object's velocity remains constant:
        </p>
        <div class="bg-neutral-100 p-3 rounded-lg text-center font-medium">
          ∑F = 0 → v = constant (or a = 0)
        </div>

        <h4>Real-Life Examples</h4>
        <ul>
          <li>A passenger moving forward when a bus stops suddenly</li>
          <li>Objects sliding off a table cloth when it's quickly pulled away</li>
          <li>The motion of a hockey puck on ice</li>
        </ul>

        <div class="mt-6 bg-primary-50 p-4 rounded-lg">
          <h4 class="text-primary-700 mb-2">Pro Tip</h4>
          <p class="text-neutral-700 text-sm">
            Remember that Newton's First Law explains why seat belts are necessary in vehicles. When a car suddenly stops, your body wants to continue moving forward due to inertia.
          </p>
        </div>
      `,
      chapterId: mechanicsChapter.id,
      orderIndex: 1
    });

    this.createContentItem({
      title: "Newton's Second Law",
      type: "notes",
      content: `
        <h3>Newton's Second Law of Motion</h3>
        <p>
          Newton's Second Law states that the acceleration of an object is directly proportional to the net force acting on it and inversely proportional to its mass. In other words, F = ma.
        </p>

        <h4>Key Points</h4>
        <ul>
          <li>The greater the force applied, the greater the acceleration.</li>
          <li>The more massive an object, the less it accelerates under a given force.</li>
          <li>The direction of acceleration is the same as the direction of the net force.</li>
          <li>This law allows us to calculate the exact relationship between force, mass, and acceleration.</li>
        </ul>

        <h4>Mathematical Representation</h4>
        <p>The formula for Newton's Second Law is:</p>
        <div class="bg-neutral-100 p-3 rounded-lg text-center font-medium">
          F = ma
        </div>
        <p>where F is the net force, m is the mass, and a is the acceleration.</p>

        <h4>Real-Life Examples</h4>
        <ul>
          <li>A soccer ball accelerating when kicked</li>
          <li>A rocket launching into space</li>
          <li>A car speeding up when the gas pedal is pressed</li>
        </ul>

        <div class="mt-6 bg-primary-50 p-4 rounded-lg">
          <h4 class="text-primary-700 mb-2">Pro Tip</h4>
          <p class="text-neutral-700 text-sm">
            Remember that Newton's Second Law is a vector equation, which means both force and acceleration have both magnitude and direction.
          </p>
        </div>
      `,
      chapterId: mechanicsChapter.id,
      orderIndex: 2
    });

    this.createContentItem({
      title: "Newton's Laws: Video Explanation",
      type: "videos",
      content: "https://www.youtube.com/embed/kKKM8Y-u7ds",
      chapterId: mechanicsChapter.id,
      orderIndex: 3
    });

    this.createContentItem({
      title: "Laws of Motion MCQs",
      type: "mcqs",
      content: `
        <div class="space-y-6">
          <div class="bg-white p-4 rounded-lg border border-neutral-200">
            <p class="font-medium mb-3">1. Newton's First Law is also known as:</p>
            <div class="space-y-2">
              <div class="flex items-center">
                <input type="radio" id="q1a" name="q1" class="mr-2">
                <label for="q1a">Law of Acceleration</label>
              </div>
              <div class="flex items-center">
                <input type="radio" id="q1b" name="q1" class="mr-2">
                <label for="q1b">Law of Inertia</label>
              </div>
              <div class="flex items-center">
                <input type="radio" id="q1c" name="q1" class="mr-2">
                <label for="q1c">Law of Action-Reaction</label>
              </div>
              <div class="flex items-center">
                <input type="radio" id="q1d" name="q1" class="mr-2">
                <label for="q1d">Law of Conservation</label>
              </div>
            </div>
            <div class="hidden mt-3 p-2 bg-green-50 text-green-700 rounded">
              <p>Correct Answer: Law of Inertia</p>
              <p class="text-sm mt-1">Newton's First Law states that an object will remain at rest or in uniform motion unless acted upon by an external force. This tendency to resist changes in motion is called inertia.</p>
            </div>
          </div>
          
          <div class="bg-white p-4 rounded-lg border border-neutral-200">
            <p class="font-medium mb-3">2. Which equation correctly represents Newton's Second Law?</p>
            <div class="space-y-2">
              <div class="flex items-center">
                <input type="radio" id="q2a" name="q2" class="mr-2">
                <label for="q2a">F = mv</label>
              </div>
              <div class="flex items-center">
                <input type="radio" id="q2b" name="q2" class="mr-2">
                <label for="q2b">F = ma</label>
              </div>
              <div class="flex items-center">
                <input type="radio" id="q2c" name="q2" class="mr-2">
                <label for="q2c">F = m/a</label>
              </div>
              <div class="flex items-center">
                <input type="radio" id="q2d" name="q2" class="mr-2">
                <label for="q2d">F = a/m</label>
              </div>
            </div>
            <div class="hidden mt-3 p-2 bg-green-50 text-green-700 rounded">
              <p>Correct Answer: F = ma</p>
              <p class="text-sm mt-1">Newton's Second Law states that the acceleration of an object is directly proportional to the net force acting on it and inversely proportional to its mass.</p>
            </div>
          </div>
        </div>
      `,
      chapterId: mechanicsChapter.id,
      orderIndex: 4
    });

    this.createContentItem({
      title: "Force Diagrams",
      type: "diagrams",
      content: `
        <h3>Force Diagrams for Newton's Laws</h3>
        <p>Below are several force diagrams illustrating Newton's Laws of Motion:</p>
        
        <div class="my-6">
          <h4 class="mb-3">1. Free Body Diagram</h4>
          <svg width="400" height="200" viewBox="0 0 400 200" xmlns="http://www.w3.org/2000/svg">
            <!-- Block -->
            <rect x="150" y="100" width="100" height="60" fill="#4C6FFF" stroke="#000" stroke-width="2"/>
            
            <!-- Force arrows -->
            <line x1="200" y1="100" x2="200" y2="50" stroke="#FF7A59" stroke-width="3" marker-end="url(#arrowhead)"/>
            <line x1="250" y1="130" x2="320" y2="130" stroke="#28C76F" stroke-width="3" marker-end="url(#arrowhead)"/>
            <line x1="150" y1="130" x2="80" y2="130" stroke="#FF9F43" stroke-width="3" marker-end="url(#arrowhead)"/>
            <line x1="200" y1="160" x2="200" y2="190" stroke="#EA5455" stroke-width="3" marker-end="url(#arrowhead)"/>
            
            <!-- Arrow definitions -->
            <defs>
              <marker id="arrowhead" markerWidth="10" markerHeight="7" refX="0" refY="3.5" orient="auto">
                <polygon points="0 0, 10 3.5, 0 7" />
              </marker>
            </defs>
            
            <!-- Labels -->
            <text x="205" y="75" font-size="14">Normal Force</text>
            <text x="270" y="120" font-size="14">Applied Force</text>
            <text x="90" y="120" font-size="14">Friction</text>
            <text x="205" y="185" font-size="14">Weight</text>
            
            <!-- m label -->
            <text x="195" y="135" font-size="20" text-anchor="middle">m</text>
          </svg>
        </div>
        
        <div class="my-6">
          <h4 class="mb-3">2. First Law Example - Object at Rest</h4>
          <svg width="400" height="150" viewBox="0 0 400 150" xmlns="http://www.w3.org/2000/svg">
            <!-- Ground -->
            <line x1="50" y1="100" x2="350" y2="100" stroke="#000" stroke-width="2"/>
            
            <!-- Block -->
            <rect x="150" y="60" width="80" height="40" fill="#4C6FFF" stroke="#000" stroke-width="2"/>
            
            <!-- Force arrows - equal and opposite -->
            <line x1="190" y1="60" x2="190" y2="30" stroke="#28C76F" stroke-width="3" marker-end="url(#arrowhead2)"/>
            <line x1="190" y1="100" x2="190" y2="130" stroke="#28C76F" stroke-width="3" marker-end="url(#arrowhead2)"/>
            
            <!-- Arrow definitions -->
            <defs>
              <marker id="arrowhead2" markerWidth="10" markerHeight="7" refX="0" refY="3.5" orient="auto">
                <polygon points="0 0, 10 3.5, 0 7" />
              </marker>
            </defs>
            
            <!-- Labels -->
            <text x="200" y="45" font-size="14">Normal</text>
            <text x="200" y="125" font-size="14">Weight</text>
            <text x="165" y="85" font-size="16" text-anchor="middle">At Rest</text>
          </svg>
        </div>
        
        <div class="my-6">
          <h4 class="mb-3">3. Second Law Example - Acceleration</h4>
          <svg width="400" height="150" viewBox="0 0 400 150" xmlns="http://www.w3.org/2000/svg">
            <!-- Ground -->
            <line x1="50" y1="100" x2="350" y2="100" stroke="#000" stroke-width="2"/>
            
            <!-- Block -->
            <rect x="150" y="60" width="80" height="40" fill="#4C6FFF" stroke="#000" stroke-width="2"/>
            
            <!-- Force arrows - unbalanced -->
            <line x1="230" y1="80" x2="290" y2="80" stroke="#FF7A59" stroke-width="3" marker-end="url(#arrowhead3)"/>
            
            <!-- Motion indicator -->
            <line x1="180" y1="120" x2="220" y2="120" stroke="#000" stroke-width="1" stroke-dasharray="5,5"/>
            <polygon points="220,120 215,115 215,125" fill="#000"/>
            
            <!-- Arrow definitions -->
            <defs>
              <marker id="arrowhead3" markerWidth="10" markerHeight="7" refX="0" refY="3.5" orient="auto">
                <polygon points="0 0, 10 3.5, 0 7" />
              </marker>
            </defs>
            
            <!-- Labels -->
            <text x="255" y="70" font-size="14">Force</text>
            <text x="190" y="85" font-size="16" text-anchor="middle">m</text>
            <text x="200" y="140" font-size="14" text-anchor="middle">a = F/m</text>
          </svg>
        </div>
      `,
      chapterId: mechanicsChapter.id,
      orderIndex: 5
    });
  }

  // User operations
  async getUser(id: number): Promise<User | undefined> {
    return this.users.get(id);
  }

  async getUserByUsername(username: string): Promise<User | undefined> {
    const users = Array.from(this.users.values());
    return users.find(user => user.username === username);
  }

  async createUser(userData: InsertUser): Promise<User> {
    const id = this.userId++;
    const now = new Date();
    const user: User = { ...userData, id, createdAt: now, lastLogin: now };
    this.users.set(id, user);
    return user;
  }

  async updateUserLastLogin(userId: number): Promise<User> {
    const user = await this.getUser(userId);
    if (!user) {
      throw new Error("User not found");
    }
    
    const updatedUser = { ...user, lastLogin: new Date() };
    this.users.set(userId, updatedUser);
    return updatedUser;
  }

  // Board operations
  async getAllBoards(): Promise<Board[]> {
    return Array.from(this.boards.values());
  }

  async getBoard(id: number): Promise<Board | undefined> {
    return this.boards.get(id);
  }

  async createBoard(boardData: InsertBoard): Promise<Board> {
    const id = this.boardId++;
    const board: Board = { ...boardData, id };
    this.boards.set(id, board);
    return board;
  }

  // Medium operations
  async getMediumsByBoardId(boardId: number): Promise<Medium[]> {
    const mediums = Array.from(this.mediums.values());
    return mediums.filter(medium => medium.boardId === boardId);
  }

  async getMedium(id: number): Promise<Medium | undefined> {
    return this.mediums.get(id);
  }

  async createMedium(mediumData: InsertMedium): Promise<Medium> {
    const id = this.mediumId++;
    const medium: Medium = { ...mediumData, id };
    this.mediums.set(id, medium);
    return medium;
  }

  // Standard operations
  async getStandardsByMediumId(mediumId: number): Promise<Standard[]> {
    const standards = Array.from(this.standards.values());
    return standards.filter(standard => standard.mediumId === mediumId);
  }

  async getStandard(id: number): Promise<Standard | undefined> {
    return this.standards.get(id);
  }

  async createStandard(standardData: InsertStandard): Promise<Standard> {
    const id = this.standardId++;
    const standard: Standard = { ...standardData, id };
    this.standards.set(id, standard);
    return standard;
  }

  // Semester operations
  async getSemestersByStandardId(standardId: number): Promise<Semester[]> {
    const semesters = Array.from(this.semesters.values());
    return semesters.filter(semester => semester.standardId === standardId);
  }

  async getSemester(id: number): Promise<Semester | undefined> {
    return this.semesters.get(id);
  }

  async createSemester(semesterData: InsertSemester): Promise<Semester> {
    const id = this.semesterId++;
    const semester: Semester = { ...semesterData, id };
    this.semesters.set(id, semester);
    return semester;
  }

  // Subject operations
  async getSubjectsByStandardId(standardId: number): Promise<Subject[]> {
    const subjects = Array.from(this.subjects.values());
    return subjects.filter(subject => subject.standardId === standardId);
  }

  async getSubjectsByStandardAndSemester(standardId: number, semesterId: number): Promise<Subject[]> {
    const subjects = Array.from(this.subjects.values());
    return subjects.filter(subject => 
      subject.standardId === standardId && subject.semesterId === semesterId
    );
  }

  async getSubject(id: number): Promise<Subject | undefined> {
    return this.subjects.get(id);
  }

  async createSubject(subjectData: InsertSubject): Promise<Subject> {
    const id = this.subjectId++;
    const subject: Subject = { ...subjectData, id };
    this.subjects.set(id, subject);
    return subject;
  }

  async getFilteredSubjects(filters: {
    boardName?: string;
    mediumName?: string;
    standardName?: string;
    semesterName?: string;
    subjectName?: string;
  }): Promise<any[]> {
    // In a real implementation, this would perform a database query with joins
    // For this mock implementation, we'll return subjects with chapters
    const subjects = Array.from(this.subjects.values());
    
    // Let's add some "chapters" to each subject for display
    return subjects.map(subject => {
      const subjectChapters = Array.from(this.chapters.values())
        .filter(chapter => chapter.subjectId === subject.id);
      
      return {
        ...subject,
        chapters: subjectChapters
      };
    });
  }

  // Chapter operations
  async getChaptersBySubjectId(subjectId: number): Promise<Chapter[]> {
    const chapters = Array.from(this.chapters.values());
    return chapters
      .filter(chapter => chapter.subjectId === subjectId)
      .sort((a, b) => a.orderIndex - b.orderIndex);
  }

  async getChapter(id: number): Promise<Chapter | undefined> {
    return this.chapters.get(id);
  }

  async getChapterWithContent(id: number): Promise<any | undefined> {
    const chapter = await this.getChapter(id);
    if (!chapter) return undefined;

    const contentItems = Array.from(this.contentItems.values())
      .filter(item => item.chapterId === id)
      .sort((a, b) => a.orderIndex - b.orderIndex);

    const subject = await this.getSubject(chapter.subjectId);
    
    return {
      id: chapter.id,
      title: chapter.title,
      description: chapter.description,
      subject: subject?.name || "Unknown Subject",
      contentItems: contentItems
    };
  }

  async createChapter(chapterData: InsertChapter): Promise<Chapter> {
    const id = this.chapterId++;
    const chapter: Chapter = { ...chapterData, id };
    this.chapters.set(id, chapter);
    return chapter;
  }

  // Content operations
  async getContentItem(id: number): Promise<ContentItem | undefined> {
    return this.contentItems.get(id);
  }

  async createContentItem(contentItemData: InsertContentItem): Promise<ContentItem> {
    const id = this.contentItemId++;
    const now = new Date();
    const contentItem: ContentItem = { 
      ...contentItemData, 
      id, 
      createdAt: now, 
      updatedAt: now 
    };
    this.contentItems.set(id, contentItem);
    return contentItem;
  }

  // User Progress operations
  async getUserProgress(userId: number): Promise<any> {
    // In a real implementation, this would query progress data from the database
    // For this mock implementation, we'll return a synthetic progress object
    return {
      completionRate: 65,
      subjectsProgress: [
        { subject: "Physics", progress: 75 },
        { subject: "Chemistry", progress: 60 },
        { subject: "Mathematics", progress: 80 },
        { subject: "Biology", progress: 45 }
      ],
      recentActivity: [
        { date: "2023-06-15", contentId: 1, title: "Newton's First Law", timeSpent: 25 },
        { date: "2023-06-14", contentId: 3, title: "Newton's Laws: Video Explanation", timeSpent: 15 },
        { date: "2023-06-12", contentId: 2, title: "Newton's Second Law", timeSpent: 30 }
      ]
    };
  }

  async updateUserProgress(progressData: InsertUserProgress): Promise<UserProgress> {
    const id = this.userProgressId++;
    const now = new Date();
    
    // Check if a progress record already exists for this user and content item
    const existingProgress = Array.from(this.userProgress.values()).find(
      p => p.userId === progressData.userId && p.contentItemId === progressData.contentItemId
    );
    
    if (existingProgress) {
      // Update existing progress record
      const updatedProgress: UserProgress = {
        ...existingProgress,
        completed: progressData.completed !== undefined ? progressData.completed : existingProgress.completed,
        timeSpentSeconds: progressData.timeSpentSeconds !== undefined 
          ? existingProgress.timeSpentSeconds + progressData.timeSpentSeconds 
          : existingProgress.timeSpentSeconds,
        masteryLevel: progressData.masteryLevel !== undefined 
          ? progressData.masteryLevel 
          : existingProgress.masteryLevel,
        lastInteraction: now
      };
      
      this.userProgress.set(existingProgress.id, updatedProgress);
      return updatedProgress;
    } else {
      // Create new progress record
      const progress: UserProgress = {
        id,
        userId: progressData.userId,
        contentItemId: progressData.contentItemId,
        completed: progressData.completed || false,
        timeSpentSeconds: progressData.timeSpentSeconds || 0,
        masteryLevel: progressData.masteryLevel || 0,
        lastInteraction: now
      };
      
      this.userProgress.set(id, progress);
      return progress;
    }
  }

  async getDetailedProgressData(userId: number): Promise<any> {
    // This would normally be calculated based on real user progress data
    // For this mock implementation, we'll provide synthetic data
    return {
      overall: {
        completionRate: 65,
        weeklyProgress: [
          { week: "Week 1", percentage: 10 },
          { week: "Week 2", percentage: 25 },
          { week: "Week 3", percentage: 40 },
          { week: "Week 4", percentage: 65 }
        ],
        timeSpent: [
          { day: "Mon", hours: 2.5 },
          { day: "Tue", hours: 1.8 },
          { day: "Wed", hours: 3.0 },
          { day: "Thu", hours: 2.2 },
          { day: "Fri", hours: 1.5 },
          { day: "Sat", hours: 0.8 },
          { day: "Sun", hours: 0.5 }
        ]
      },
      subjects: [
        {
          subject: "Physics",
          totalChapters: 8,
          completedChapters: 6,
          percentage: 75,
          recentActivity: [
            { date: "2023-06-15", minutesSpent: 45, topicsCompleted: 2 },
            { date: "2023-06-12", minutesSpent: 30, topicsCompleted: 1 },
            { date: "2023-06-10", minutesSpent: 60, topicsCompleted: 3 }
          ],
          weakAreas: [
            { topic: "Circular Motion", masteryLevel: 35, id: 7 },
            { topic: "Fluid Dynamics", masteryLevel: 40, id: 12 },
            { topic: "Electromagnetism", masteryLevel: 30, id: 15 }
          ],
          strengthAreas: [
            { topic: "Newton's Laws", masteryLevel: 90, id: 1 },
            { topic: "Energy Conservation", masteryLevel: 85, id: 5 },
            { topic: "Projectile Motion", masteryLevel: 80, id: 9 }
          ]
        },
        {
          subject: "Chemistry",
          totalChapters: 10,
          completedChapters: 6,
          percentage: 60,
          recentActivity: [
            { date: "2023-06-14", minutesSpent: 40, topicsCompleted: 1 },
            { date: "2023-06-11", minutesSpent: 35, topicsCompleted: 2 },
            { date: "2023-06-09", minutesSpent: 50, topicsCompleted: 2 }
          ],
          weakAreas: [
            { topic: "Organic Chemistry", masteryLevel: 25, id: 22 },
            { topic: "Chemical Bonding", masteryLevel: 30, id: 18 },
            { topic: "Redox Reactions", masteryLevel: 40, id: 24 }
          ],
          strengthAreas: [
            { topic: "Periodic Table", masteryLevel: 85, id: 16 },
            { topic: "Acid-Base Reactions", masteryLevel: 80, id: 19 },
            { topic: "States of Matter", masteryLevel: 75, id: 21 }
          ]
        },
        {
          subject: "Mathematics",
          totalChapters: 12,
          completedChapters: 9,
          percentage: 80,
          recentActivity: [
            { date: "2023-06-16", minutesSpent: 55, topicsCompleted: 2 },
            { date: "2023-06-13", minutesSpent: 40, topicsCompleted: 1 },
            { date: "2023-06-11", minutesSpent: 60, topicsCompleted: 3 }
          ],
          weakAreas: [
            { topic: "Complex Numbers", masteryLevel: 40, id: 36 },
            { topic: "Vector Calculus", masteryLevel: 35, id: 42 },
            { topic: "Differential Equations", masteryLevel: 30, id: 45 }
          ],
          strengthAreas: [
            { topic: "Algebra", masteryLevel: 95, id: 31 },
            { topic: "Trigonometry", masteryLevel: 90, id: 33 },
            { topic: "Coordinate Geometry", masteryLevel: 85, id: 35 }
          ]
        },
        {
          subject: "Biology",
          totalChapters: 10,
          completedChapters: 4,
          percentage: 45,
          recentActivity: [
            { date: "2023-06-12", minutesSpent: 30, topicsCompleted: 1 },
            { date: "2023-06-08", minutesSpent: 45, topicsCompleted: 2 },
            { date: "2023-06-05", minutesSpent: 35, topicsCompleted: 1 }
          ],
          weakAreas: [
            { topic: "Genetics", masteryLevel: 25, id: 52 },
            { topic: "Molecular Biology", masteryLevel: 30, id: 56 },
            { topic: "Plant Physiology", masteryLevel: 35, id: 58 }
          ],
          strengthAreas: [
            { topic: "Human Anatomy", masteryLevel: 75, id: 51 },
            { topic: "Cell Biology", masteryLevel: 70, id: 53 },
            { topic: "Ecology", masteryLevel: 65, id: 55 }
          ]
        }
      ]
    };
  }

  // Learning Pattern operations
  async recordLearningPattern(patternData: InsertUserLearningPattern): Promise<UserLearningPattern> {
    const id = this.userLearningPatternId++;
    const now = new Date();
    
    const pattern: UserLearningPattern = {
      id,
      userId: patternData.userId,
      contentItemId: patternData.contentItemId,
      interactionType: patternData.interactionType,
      timestamp: now,
      metadata: patternData.metadata || {}
    };
    
    this.userLearningPatterns.set(id, pattern);
    return pattern;
  }

  // Dashboard operations
  async getDashboardData(userId: number): Promise<any> {
    // In a real implementation, this would query and aggregate data from multiple tables
    // For this mock implementation, we'll return synthetic data
    return {
      completionRate: 65,
      recommendedTopics: [
        {
          id: 7,
          title: "Circular Motion",
          subject: "Physics",
          reason: "Low mastery score detected. Our AI suggests reviewing this topic before your upcoming exam."
        },
        {
          id: 22,
          title: "Organic Chemistry",
          subject: "Chemistry",
          reason: "You spent less time on this topic compared to others. Strengthening this area could improve your overall performance."
        },
        {
          id: 36,
          title: "Complex Numbers",
          subject: "Mathematics",
          reason: "Based on your learning patterns, this topic needs more focus. It's also a prerequisite for upcoming chapters."
        }
      ],
      upcomingExams: [
        {
          id: 1,
          title: "Physics Mid-Term",
          date: "June 25, 2023",
          daysLeft: 10,
          preparedness: 70
        },
        {
          id: 2,
          title: "Chemistry Test",
          date: "June 20, 2023",
          daysLeft: 5,
          preparedness: 60
        }
      ],
      subjectProgress: [
        {
          subject: "Physics",
          progress: 75,
          color: "#4C6FFF"
        },
        {
          subject: "Chemistry",
          progress: 60,
          color: "#FF7A59"
        },
        {
          subject: "Mathematics",
          progress: 80,
          color: "#28C76F"
        },
        {
          subject: "Biology",
          progress: 45,
          color: "#FF9F43"
        }
      ],
      learningStats: [
        {
          category: "Notes",
          minutes: 120
        },
        {
          category: "Videos",
          minutes: 90
        },
        {
          category: "MCQs",
          minutes: 60
        },
        {
          category: "Diagrams",
          minutes: 30
        },
        {
          category: "Past Papers",
          minutes: 45
        }
      ]
    };
  }

  // Planner operations
  async getPlannerData(userId: number): Promise<any> {
    // This would normally be calculated based on real user data
    // For this mock implementation, we'll provide synthetic data
    const today = new Date();
    const calendar = [];
    
    // Generate some calendar data for the next 30 days
    for (let i = 0; i < 30; i++) {
      const date = new Date();
      date.setDate(today.getDate() + i);
      
      // Add some random tasks and exams
      const hasExam = i === 5 || i === 15 || i === 25;
      const tasks = Math.floor(Math.random() * 4); // 0-3 tasks
      
      calendar.push({
        date: date.toISOString().split('T')[0],
        tasks,
        hasExam
      });
    }
    
    // Format today's date
    const formattedToday = today.toISOString().split('T')[0];
    
    return {
      calendar,
      upcomingExams: [
        {
          id: 1,
          title: "Physics Mid-Term",
          date: "June 25, 2023",
          daysLeft: 10,
          readiness: 70,
          subjects: [
            { name: "Mechanics", coverage: 85, color: "#4C6FFF" },
            { name: "Thermodynamics", coverage: 60, color: "#FF7A59" },
            { name: "Waves", coverage: 40, color: "#28C76F" },
            { name: "Optics", coverage: 75, color: "#FF9F43" }
          ]
        },
        {
          id: 2,
          title: "Chemistry Test",
          date: "June 20, 2023",
          daysLeft: 5,
          readiness: 60,
          subjects: [
            { name: "Periodic Table", coverage: 90, color: "#4C6FFF" },
            { name: "Chemical Bonding", coverage: 45, color: "#FF7A59" },
            { name: "Organic Chemistry", coverage: 35, color: "#28C76F" },
            { name: "Physical Chemistry", coverage: 65, color: "#FF9F43" }
          ]
        }
      ],
      tasks: [
        {
          id: "task1",
          title: "Review Newton's Laws",
          dueDate: formattedToday,
          priority: "high",
          completed: false,
          subjectId: 1,
          topicId: 1,
          estimatedTime: 60,
          timeSpent: 30
        },
        {
          id: "task2",
          title: "Complete MCQs on Motion",
          dueDate: formattedToday,
          priority: "medium",
          completed: true,
          subjectId: 1,
          topicId: 2,
          estimatedTime: 30,
          timeSpent: 30
        },
        {
          id: "task3",
          title: "Watch video on Thermodynamics",
          dueDate: formattedToday,
          priority: "low",
          completed: false,
          subjectId: 1,
          topicId: 3,
          estimatedTime: 45,
          timeSpent: 0
        }
      ],
      today: {
        date: formattedToday,
        schedule: [
          {
            id: "schedule1",
            time: "09:00",
            title: "Study Physics: Mechanics",
            duration: 60,
            completed: true,
            subjectId: 1
          },
          {
            id: "schedule2",
            time: "11:00",
            title: "Practice Chemistry Problems",
            duration: 45,
            completed: false,
            subjectId: 2
          },
          {
            id: "schedule3",
            time: "14:00",
            title: "Math Revision",
            duration: 90,
            completed: false,
            subjectId: 3
          },
          {
            id: "schedule4",
            time: "16:30",
            title: "Biology Notes Review",
            duration: 60,
            completed: false,
            subjectId: 4
          }
        ]
      },
      aiRecommendations: [
        {
          id: 7,
          title: "Focus on Circular Motion",
          description: "This topic appears in 40% of past exams and your current mastery level is low. Dedicate time to understand centripetal force concepts.",
          importance: 85,
          subjectId: 1
        },
        {
          id: 22,
          title: "Review Organic Chemistry Reactions",
          description: "Your progress in this area is significantly below average. We recommend focusing on reaction mechanisms and naming conventions.",
          importance: 75,
          subjectId: 2
        },
        {
          id: 36,
          title: "Practice Complex Numbers",
          description: "Based on your learning patterns, you would benefit from additional practice with complex number operations and graphical representations.",
          importance: 65,
          subjectId: 3
        }
      ]
    };
  }

  // Exams operations
  async getUserExams(userId: number): Promise<Exam[]> {
    const exams = Array.from(this.exams.values());
    return exams.filter(exam => exam.userId === userId);
  }

  async createExam(examData: Partial<InsertExam> & { userId: number; date: Date }): Promise<Exam> {
    const id = this.examId++;
    const now = new Date();
    
    const exam: Exam = {
      id,
      title: examData.title || "",
      description: examData.description || "",
      date: examData.date,
      userId: examData.userId,
      subjectIds: examData.subjectIds || [],
      createdAt: now
    };
    
    this.exams.set(id, exam);
    return exam;
  }

  // Study Plan operations
  async getUserStudyPlans(userId: number): Promise<StudyPlan[]> {
    const plans = Array.from(this.studyPlans.values());
    return plans.filter(plan => plan.userId === userId);
  }

  async createStudyPlan(planData: Partial<InsertStudyPlan> & { userId: number; startDate: Date; endDate: Date }): Promise<StudyPlan> {
    const id = this.studyPlanId++;
    const now = new Date();
    
    const plan: StudyPlan = {
      id,
      userId: planData.userId,
      title: planData.title || "",
      description: planData.description || "",
      examId: planData.examId,
      startDate: planData.startDate,
      endDate: planData.endDate,
      createdAt: now
    };
    
    this.studyPlans.set(id, plan);
    return plan;
  }

  // AI Recommendations operations
  async getUserRecommendations(userId: number): Promise<AiRecommendation[]> {
    const recommendations = Array.from(this.aiRecommendations.values());
    return recommendations
      .filter(rec => rec.userId === userId)
      .sort((a, b) => b.importance - a.importance);
  }

  async createRecommendation(recommendationData: InsertAiRecommendation): Promise<AiRecommendation> {
    const id = this.aiRecommendationId++;
    const now = new Date();
    
    const recommendation: AiRecommendation = {
      id,
      userId: recommendationData.userId,
      contentItemId: recommendationData.contentItemId,
      reason: recommendationData.reason,
      importance: recommendationData.importance,
      createdAt: now,
      viewed: false,
      applied: false
    };
    
    this.aiRecommendations.set(id, recommendation);
    return recommendation;
  }
}

// We're now using database storage instead of memory storage

export class DatabaseStorage implements IStorage {
  async getUser(id: number): Promise<User | undefined> {
    const [user] = await db.select().from(users).where(eq(users.id, id));
    return user || undefined;
  }

  async getUserByUsername(username: string): Promise<User | undefined> {
    const [user] = await db.select().from(users).where(eq(users.username, username));
    return user || undefined;
  }

  async createUser(insertUser: InsertUser): Promise<User> {
    const [user] = await db
      .insert(users)
      .values(insertUser)
      .returning();
    return user;
  }

  async updateUserLastLogin(userId: number): Promise<User> {
    const now = new Date();
    const [user] = await db
      .update(users)
      .set({ lastLogin: now })
      .where(eq(users.id, userId))
      .returning();
    return user;
  }

  async getAllBoards(): Promise<Board[]> {
    return await db.select().from(boards);
  }

  async getBoard(id: number): Promise<Board | undefined> {
    const [board] = await db.select().from(boards).where(eq(boards.id, id));
    return board || undefined;
  }

  async createBoard(boardData: InsertBoard): Promise<Board> {
    const [board] = await db
      .insert(boards)
      .values(boardData)
      .returning();
    return board;
  }

  async getMediumsByBoardId(boardId: number): Promise<Medium[]> {
    return await db.select().from(mediums).where(eq(mediums.boardId, boardId));
  }

  async getMedium(id: number): Promise<Medium | undefined> {
    const [medium] = await db.select().from(mediums).where(eq(mediums.id, id));
    return medium || undefined;
  }

  async createMedium(mediumData: InsertMedium): Promise<Medium> {
    const [medium] = await db
      .insert(mediums)
      .values(mediumData)
      .returning();
    return medium;
  }

  async getStandardsByMediumId(mediumId: number): Promise<Standard[]> {
    return await db.select().from(standards).where(eq(standards.mediumId, mediumId));
  }

  async getStandard(id: number): Promise<Standard | undefined> {
    const [standard] = await db.select().from(standards).where(eq(standards.id, id));
    return standard || undefined;
  }

  async createStandard(standardData: InsertStandard): Promise<Standard> {
    const [standard] = await db
      .insert(standards)
      .values(standardData)
      .returning();
    return standard;
  }

  async getSemestersByStandardId(standardId: number): Promise<Semester[]> {
    return await db.select().from(semesters).where(eq(semesters.standardId, standardId));
  }

  async getSemester(id: number): Promise<Semester | undefined> {
    const [semester] = await db.select().from(semesters).where(eq(semesters.id, id));
    return semester || undefined;
  }

  async createSemester(semesterData: InsertSemester): Promise<Semester> {
    const [semester] = await db
      .insert(semesters)
      .values(semesterData)
      .returning();
    return semester;
  }

  async getSubjectsByStandardId(standardId: number): Promise<Subject[]> {
    return await db.select().from(subjects).where(eq(subjects.standardId, standardId));
  }

  async getSubjectsByStandardAndSemester(standardId: number, semesterId: number): Promise<Subject[]> {
    return await db.select().from(subjects)
      .where(eq(subjects.standardId, standardId))
      .where(eq(subjects.semesterId, semesterId));
  }

  async getSubject(id: number): Promise<Subject | undefined> {
    const [subject] = await db.select().from(subjects).where(eq(subjects.id, id));
    return subject || undefined;
  }

  async createSubject(subjectData: InsertSubject): Promise<Subject> {
    const [subject] = await db
      .insert(subjects)
      .values(subjectData)
      .returning();
    return subject;
  }

  async getFilteredSubjects(filters: {
    boardName?: string;
    mediumName?: string;
    standardName?: string;
    semesterName?: string;
    subjectName?: string;
  }): Promise<any[]> {
    // For complex queries like this, we need to use SQL directly or build a more complex query
    // This is a simplified implementation
    const allSubjects = await db.select({
      subject: subjects,
      board: boards,
      medium: mediums,
      standard: standards,
      semester: semesters
    })
    .from(subjects)
    .leftJoin(standards, eq(subjects.standardId, standards.id))
    .leftJoin(mediums, eq(standards.mediumId, mediums.id))
    .leftJoin(boards, eq(mediums.boardId, boards.id))
    .leftJoin(semesters, eq(subjects.semesterId, semesters.id));

    // Filter results manually
    return allSubjects.filter(result => {
      if (filters.boardName && result.board.name !== filters.boardName) return false;
      if (filters.mediumName && result.medium.name !== filters.mediumName) return false;
      if (filters.standardName && result.standard.name !== filters.standardName) return false;
      if (filters.semesterName && result.semester && result.semester.name !== filters.semesterName) return false;
      if (filters.subjectName && result.subject.name !== filters.subjectName) return false;
      return true;
    });
  }

  async getChaptersBySubjectId(subjectId: number): Promise<Chapter[]> {
    return await db.select().from(chapters).where(eq(chapters.subjectId, subjectId));
  }

  async getChapter(id: number): Promise<Chapter | undefined> {
    const [chapter] = await db.select().from(chapters).where(eq(chapters.id, id));
    return chapter || undefined;
  }

  async getChapterWithContent(id: number): Promise<any | undefined> {
    const chapter = await this.getChapter(id);
    if (!chapter) return undefined;

    const content = await db.select().from(contentItems).where(eq(contentItems.chapterId, id));
    return {
      ...chapter,
      content
    };
  }

  async createChapter(chapterData: InsertChapter): Promise<Chapter> {
    const [chapter] = await db
      .insert(chapters)
      .values(chapterData)
      .returning();
    return chapter;
  }

  async getContentItem(id: number): Promise<ContentItem | undefined> {
    const [contentItem] = await db.select().from(contentItems).where(eq(contentItems.id, id));
    return contentItem || undefined;
  }

  async createContentItem(contentItemData: InsertContentItem): Promise<ContentItem> {
    const [contentItem] = await db
      .insert(contentItems)
      .values(contentItemData)
      .returning();
    return contentItem;
  }

  async getUserProgress(userId: number): Promise<any> {
    const progress = await db.select().from(userProgress).where(eq(userProgress.userId, userId));
    
    // Group progress by subject
    const progressBySubject: Record<number, { completed: number, total: number }> = {};
    
    for (const p of progress) {
      if (!progressBySubject[p.subjectId]) {
        progressBySubject[p.subjectId] = { completed: 0, total: 0 };
      }
      
      progressBySubject[p.subjectId].total++;
      if (p.completed) {
        progressBySubject[p.subjectId].completed++;
      }
    }
    
    return progressBySubject;
  }

  async updateUserProgress(progressData: InsertUserProgress): Promise<UserProgress> {
    // Check if a progress record already exists
    const [existingProgress] = await db.select()
      .from(userProgress)
      .where(eq(userProgress.userId, progressData.userId))
      .where(eq(userProgress.contentItemId, progressData.contentItemId));
    
    if (existingProgress) {
      // Update existing record
      const [updatedProgress] = await db.update(userProgress)
        .set(progressData)
        .where(eq(userProgress.id, existingProgress.id))
        .returning();
      return updatedProgress;
    } else {
      // Create new record
      const [newProgress] = await db.insert(userProgress)
        .values(progressData)
        .returning();
      return newProgress;
    }
  }

  async getDetailedProgressData(userId: number): Promise<any> {
    const userProgressData = await db.select({
      progress: userProgress,
      content: contentItems,
      chapter: chapters,
      subject: subjects
    })
    .from(userProgress)
    .where(eq(userProgress.userId, userId))
    .leftJoin(contentItems, eq(userProgress.contentItemId, contentItems.id))
    .leftJoin(chapters, eq(contentItems.chapterId, chapters.id))
    .leftJoin(subjects, eq(chapters.subjectId, subjects.id));
    
    // Group and organize the data
    const subjects: Record<number, any> = {};
    
    userProgressData.forEach(data => {
      const subjectId = data.subject.id;
      if (!subjects[subjectId]) {
        subjects[subjectId] = {
          id: subjectId,
          name: data.subject.name,
          chapters: {},
          totalItems: 0,
          completedItems: 0
        };
      }
      
      const chapterId = data.chapter.id;
      if (!subjects[subjectId].chapters[chapterId]) {
        subjects[subjectId].chapters[chapterId] = {
          id: chapterId,
          name: data.chapter.name,
          items: [],
          totalItems: 0,
          completedItems: 0
        };
      }
      
      subjects[subjectId].chapters[chapterId].items.push({
        id: data.content.id,
        name: data.content.title,
        completed: data.progress.completed,
        score: data.progress.score
      });
      
      subjects[subjectId].totalItems++;
      subjects[subjectId].chapters[chapterId].totalItems++;
      
      if (data.progress.completed) {
        subjects[subjectId].completedItems++;
        subjects[subjectId].chapters[chapterId].completedItems++;
      }
    });
    
    return Object.values(subjects);
  }

  async recordLearningPattern(patternData: InsertUserLearningPattern): Promise<UserLearningPattern> {
    const [pattern] = await db
      .insert(userLearningPatterns)
      .values(patternData)
      .returning();
    return pattern;
  }

  async getDashboardData(userId: number): Promise<any> {
    // Get user progress
    const progress = await this.getDetailedProgressData(userId);
    
    // Get recent activity
    const recentActivity = await db.select({
      pattern: userLearningPatterns,
      subject: subjects,
      chapter: chapters
    })
    .from(userLearningPatterns)
    .where(eq(userLearningPatterns.userId, userId))
    .leftJoin(subjects, eq(userLearningPatterns.subjectId, subjects.id))
    .leftJoin(chapters, eq(userLearningPatterns.chapterId, chapters.id))
    .orderBy(userLearningPatterns.timestamp)
    .limit(10);
    
    // Get upcoming exams
    const upcomingExams = await db.select()
      .from(exams)
      .where(eq(exams.userId, userId))
      .where(eq(exams.date > new Date(), true))
      .orderBy(exams.date);
    
    // Get AI recommendations
    const recommendations = await db.select()
      .from(aiRecommendations)
      .where(eq(aiRecommendations.userId, userId))
      .orderBy(aiRecommendations.createdAt);
    
    return {
      progress,
      recentActivity,
      upcomingExams,
      recommendations
    };
  }

  async getPlannerData(userId: number): Promise<any> {
    const studyPlans = await db.select()
      .from(studyPlans)
      .where(eq(studyPlans.userId, userId));
    
    const studyPlanIds = studyPlans.map(plan => plan.id);
    
    const tasks = await db.select()
      .from(studyPlanTasks)
      .where(
        "studyPlanId",
        "in",
        studyPlanIds
      );
    
    // Group tasks by study plan
    const plannerData = studyPlans.map(plan => ({
      ...plan,
      tasks: tasks.filter(task => task.studyPlanId === plan.id)
    }));
    
    return plannerData;
  }

  async getUserExams(userId: number): Promise<Exam[]> {
    return await db.select().from(exams).where(eq(exams.userId, userId));
  }

  async createExam(examData: Partial<InsertExam> & { userId: number; date: Date }): Promise<Exam> {
    const [exam] = await db
      .insert(exams)
      .values(examData)
      .returning();
    return exam;
  }

  async getUserStudyPlans(userId: number): Promise<StudyPlan[]> {
    return await db.select().from(studyPlans).where(eq(studyPlans.userId, userId));
  }

  async createStudyPlan(planData: Partial<InsertStudyPlan> & { userId: number; startDate: Date; endDate: Date }): Promise<StudyPlan> {
    const [plan] = await db
      .insert(studyPlans)
      .values(planData)
      .returning();
    return plan;
  }

  async getUserRecommendations(userId: number): Promise<AiRecommendation[]> {
    return await db.select().from(aiRecommendations).where(eq(aiRecommendations.userId, userId));
  }

  async createRecommendation(recommendationData: InsertAiRecommendation): Promise<AiRecommendation> {
    const [recommendation] = await db
      .insert(aiRecommendations)
      .values(recommendationData)
      .returning();
    return recommendation;
  }
}

export const storage = new DatabaseStorage();
