import { useState, useEffect } from "react";
import { useQuery } from "@tanstack/react-query";
import { MediumSelectModal } from "@/components/browse/MediumSelectModal";
import { EducationLevelModal } from "@/components/browse/EducationLevelModal";
import { ClassSelectModal } from "@/components/browse/ClassSelectModal";
import { SubjectSelectModal } from "@/components/browse/SubjectSelectModal";
import { ChapterContent } from "@/components/browse/ChapterContent";
import { ContentViewer } from "@/components/browse/ContentViewer";
import { Button } from "@/components/ui/button";
import { Breadcrumb, BreadcrumbItem, BreadcrumbSeparator } from "@/components/ui/breadcrumb";
import { useToast } from "@/hooks/use-toast";

// import { Dialog } from "@radix-ui/react-dialog";

// interface MediumSelectModalProps {
//   isOpen: boolean;
//   onClose: () => void;
//   onSelect: (mediumId: string) => void;
// }

// const MediumSelectModal: React.FC<MediumSelectModalProps> = ({ isOpen, onClose, onSelect }) => {
//   return (
//     <Dialog open={isOpen} onOpenChange={(open) => !open && onClose()}>
//       <Dialog.Content>
//         {/* Modal content here */}
//         <button onClick={() => onSelect("medium-id")}>Select Medium</button>
//       </Dialog.Content>
//     </Dialog>
//   );
// };

// export default MediumSelectModal;

// Sample data for demonstration - in a real implementation, this would come from the API
const sampleChapters = [
  {
    id: "chapter1",
    title: "Introduction to Subject",
    contentItems: [
      { id: "content1", title: "Lecture 1.1: Basic Principles", type: "video" as "video", duration: 15, completed: true },
      { id: "content2", title: "Lecture 1.2: History and Development", type: "video" as "video", duration: 12 },
      { id: "content3", title: "Reading Materials: Introduction", type: "notes" as "notes" },
      { id: "content4", title: "Quiz: Fundamentals", type: "quiz" as "quiz" },
    ]
  },
  {
    id: "chapter2",
    title: "Core Concepts",
    contentItems: [
      { id: "content5", title: "Lecture 2.1: Theoretical Framework", type: "video" as "video", duration: 18 },
      { id: "content6", title: "Lecture 2.2: Practical Applications", type: "video" as "video", duration: 20 },
      { id: "content7", title: "Reading Materials: Core Concepts", type: "notes" as "notes" },
      { id: "content8", title: "Quiz: Core Concepts", type: "quiz" as "quiz" },
    ]
  },
  {
    id: "chapter3",
    title: "Advanced Topics",
    contentItems: [
      { id: "content9", title: "Lecture 3.1: Advanced Methods", type: "video" as "video", duration: 22 },
      { id: "content10", title: "Lecture 3.2: Case Studies", type: "video" as "video", duration: 25 },
      { id: "content11", title: "Reading Materials: Advanced Topics", type: "notes" as "notes" },
      { id: "content12", title: "Quiz: Advanced Applications", type: "quiz" as "quiz" },
    ]
  }
];

// Sample notes content for demonstration
const sampleNotesContent = `
<h1>Introduction to the Subject</h1>

<p>This comprehensive introduction covers the fundamental principles and concepts that form the foundation of this subject. Understanding these basics is crucial for mastering more advanced topics later in the course.</p>

<h2>Key Learning Objectives</h2>
<ul>
  <li>Understand the basic principles and terminology</li>
  <li>Learn about the historical development of the field</li>
  <li>Identify the major contributors and their work</li>
  <li>Recognize how these concepts apply to real-world scenarios</li>
</ul>

<h2>Historical Context</h2>
<p>The development of this field can be traced back to the early 20th century, when pioneers first began to explore systematic approaches to solving problems in this domain. Their work laid the groundwork for modern applications we see today.</p>

<div class="bg-blue-50 p-4 rounded-lg border border-blue-200 my-4">
  <h3 class="text-blue-800 font-medium">Important Note</h3>
  <p class="text-blue-700">Pay special attention to the relationship between theoretical concepts and their practical applications. This connection will be explored further in subsequent chapters.</p>
</div>

<h2>Fundamental Equations</h2>
<p>The following equations represent the core mathematical foundation of this subject:</p>

<div class="bg-neutral-100 p-3 my-3 rounded text-center">
  E = mc²
</div>

<p>This famous equation demonstrates the relationship between energy and mass, which is central to understanding the basic principles of this field.</p>

<h2>Summary</h2>
<p>This introduction has provided you with the essential background knowledge needed to proceed with more complex topics. In the next chapter, we will build upon these fundamentals to explore core concepts in greater detail.</p>
`;

enum BrowseStep {
  SelectMedium,
  SelectEducationLevel,
  SelectClass,
  SelectSubject,
  ViewChapters,
  ViewContent
}

export default function Browse() {
  const [step, setStep] = useState<BrowseStep>(BrowseStep.SelectMedium);
  const [selectedMedium, setSelectedMedium] = useState<string | null>(null);
  const [selectedEducationLevel, setSelectedEducationLevel] = useState<string | null>(null);
  const [selectedClass, setSelectedClass] = useState<string | null>(null);
  const [classType, setClassType] = useState<string | null>(null);
  const [selectedSubject, setSelectedSubject] = useState<string | null>(null);
  const [selectedChapter, setSelectedChapter] = useState<string | null>(null);
  const [selectedContent, setSelectedContent] = useState<string | null>(null);
  const { toast } = useToast();


  useEffect(() => {
    document.title = "Browse Content - EduMap AI";
  }, []);

  // Modals visibility
  const showMediumModal = step === BrowseStep.SelectMedium;
  const showEducationLevelModal = step === BrowseStep.SelectEducationLevel;
  const showClassModal = step === BrowseStep.SelectClass && selectedEducationLevel !== null;
  const showSubjectModal = step === BrowseStep.SelectSubject && selectedClass !== null;

  // Handle selections
  const handleMediumSelect = (mediumId: string) => {
    setSelectedMedium(mediumId);
    setStep(BrowseStep.SelectEducationLevel);
  };

  const handleEducationLevelSelect = (levelId: string) => {
    setSelectedEducationLevel(levelId);
    setStep(BrowseStep.SelectClass);
  };

  const handleClassSelect = (classId: string, type: string) => {
    setSelectedClass(classId);
    setClassType(type);
    setStep(BrowseStep.SelectSubject);
  };

  const handleSubjectSelect = (subjectId: string) => {
    setSelectedSubject(subjectId);
    setStep(BrowseStep.ViewChapters);
  };

  const handleContentSelect = (chapterId: string, contentId: string) => {
    setSelectedChapter(chapterId);
    setSelectedContent(contentId);
    setStep(BrowseStep.ViewContent);
  };

  const handleCloseContent = () => {
    setSelectedContent(null);
    setSelectedChapter(null);
    setStep(BrowseStep.ViewChapters);
  };

  const handleUpdateProgress = (progress: number) => {
    toast({
      title: "Progress updated",
      description: `Your progress has been updated to ${progress.toFixed(0)}%`,
    });
    
    // Here you would typically send this to the server to update the user's progress
    console.log(`Progress updated for content ${selectedContent}: ${progress}%`);
  };

  // Find current content details
  const getCurrentContent = () => {
    if (!selectedChapter || !selectedContent) return null;
    
    const chapter = sampleChapters.find(ch => ch.id === selectedChapter);
    if (!chapter) return null;
    
    return chapter.contentItems.find(item => item.id === selectedContent);
  };

  const currentContent = getCurrentContent();

  // Create breadcrumb items based on current selections
  const getBreadcrumbItems = () => {
    const items = [];
    
    if (selectedMedium) {
      const mediumName = selectedMedium === "english" ? "English" : 
                         selectedMedium === "semi-english" ? "Semi-English" : "Marathi";
      items.push({ id: "medium", label: mediumName });
    }
    
    if (selectedEducationLevel) {
      const levelName = selectedEducationLevel === "school" ? "School" : 
                        selectedEducationLevel === "high-school" ? "High School" : "College";
      items.push({ id: "level", label: levelName });
    }
    
    if (selectedClass) {
      let className = selectedClass;
      if (selectedClass.startsWith("class")) {
        const classNumber = selectedClass.replace("class", "");
        className = `${classNumber}${classNumber === "1" ? "st" : classNumber === "2" ? "nd" : classNumber === "3" ? "rd" : "th"} Class`;
      } else if (selectedClass.includes("-")) {
        const [branch, semester] = selectedClass.split("-");
        const branchMap: {[key: string]: string} = {
          "comps": "Computer Science",
          "it": "Information Technology",
          "civil": "Civil Engineering",
          "mechanical": "Mechanical Engineering",
          "aids": "AI & Data Science",
          "electrical": "Electrical Engineering",
          "electronics": "Electronics Engineering",
          "mechatronics": "Mechatronics",
          "design": "Design"
        };
        
        const semMap: {[key: string]: string} = {
          "sem1": "Semester 1",
          "sem2": "Semester 2",
          "sem3": "Semester 3",
          "sem4": "Semester 4",
          "sem5": "Semester 5",
          "sem6": "Semester 6",
          "sem7": "Semester 7",
          "sem8": "Semester 8"
        };
        
        className = `${branchMap[branch] || branch} - ${semMap[semester] || semester}`;
      }
      items.push({ id: "class", label: className });
    }
    
    if (selectedSubject) {
      const subjectMap: {[key: string]: string} = {
        "math": "Mathematics",
        "physics": "Physics",
        "chemistry": "Chemistry",
        "biology": "Biology",
        "history": "History",
        "geography": "Geography",
        "english": "English",
        "computer": "Computer Science"
      };
      items.push({ id: "subject", label: subjectMap[selectedSubject] || selectedSubject });
    }
    
    if (selectedChapter && step === BrowseStep.ViewContent) {
      const chapter = sampleChapters.find(ch => ch.id === selectedChapter);
      if (chapter) {
        items.push({ id: "chapter", label: chapter.title });
      }
      
      if (currentContent) {
        items.push({ id: "content", label: currentContent.title });
      }
    }
    
    return items;
  };

  const handleBreadcrumbClick = (itemId: string) => {
    switch (itemId) {
      case "medium":
        setStep(BrowseStep.SelectMedium);
        setSelectedEducationLevel(null);
        setSelectedClass(null);
        setClassType(null);
        setSelectedSubject(null);
        setSelectedChapter(null);
        setSelectedContent(null);
        break;
      case "level":
        setStep(BrowseStep.SelectEducationLevel);
        setSelectedClass(null);
        setClassType(null);
        setSelectedSubject(null);
        setSelectedChapter(null);
        setSelectedContent(null);
        break;
      case "class":
        setStep(BrowseStep.SelectClass);
        setSelectedSubject(null);
        setSelectedChapter(null);
        setSelectedContent(null);
        break;
      case "subject":
        setStep(BrowseStep.SelectSubject);
        setSelectedChapter(null);
        setSelectedContent(null);
        break;
      case "chapter":
        setStep(BrowseStep.ViewChapters);
        setSelectedContent(null);
        break;
      default:
        break;
    }
  };

  return (
    <div className="container mx-auto px-4 sm:px-6 lg:px-8 pt-24 pb-16">
      <div className="mb-8">
        <h1 className="text-3xl font-bold font-poppins">Browse Educational Content</h1>
        <p className="text-neutral-600 mt-2">
          Explore our comprehensive library of educational materials
        </p>
        
        {/* Breadcrumbs for navigation */}
        {getBreadcrumbItems().length > 0 && (
          <Breadcrumb className="mt-4">
            {getBreadcrumbItems().map((item, index) => (
              <div key={item.id} className="flex items-center">
                <BreadcrumbItem>
                  <button 
                    className="text-primary hover:underline"
                    onClick={() => handleBreadcrumbClick(item.id)}
                  >
                    {item.label}
                  </button>
                </BreadcrumbItem>
                {index < getBreadcrumbItems().length - 1 && (
                  <BreadcrumbSeparator />
                )}
              </div>
            ))}
          </Breadcrumb>
        )}
      </div>

      {/* Content Area */}
      <div className="min-h-[60vh]">
        {step === BrowseStep.ViewChapters && selectedSubject && (
          <ChapterContent 
            subject={selectedSubject}
            chapters={sampleChapters}
            onSelectContent={handleContentSelect}
          />
        )}
        
        {step === BrowseStep.ViewContent && currentContent && (
          <ContentViewer
            chapterId={selectedChapter || ""}
            contentId={selectedContent || ""}
            title={currentContent.title}
            type={currentContent.type}
            notesContent={sampleNotesContent}
            onClose={handleCloseContent}
            onUpdateProgress={handleUpdateProgress}
          />
        )}
      </div>

      {/* Selection Modals */}
      <MediumSelectModal
        isOpen={showMediumModal}
        onClose={() => {}} // Redirects to /Home when modal is closed
        onSelect={handleMediumSelect}
      />
      
      <EducationLevelModal
        isOpen={showEducationLevelModal}
        onClose={() => setStep(BrowseStep.SelectMedium)}
        onSelect={handleEducationLevelSelect}
      />
      
      {selectedEducationLevel && (
        <ClassSelectModal
          isOpen={showClassModal}
          educationLevel={selectedEducationLevel}
          onClose={() => setStep(BrowseStep.SelectEducationLevel)}
          onSelect={handleClassSelect}
        />
      )}
      
      {selectedClass && (
        <SubjectSelectModal
          isOpen={showSubjectModal}
          educationLevel={selectedEducationLevel || ""}
          classId={selectedClass}
          onClose={() => setStep(BrowseStep.SelectClass)}
          onSelect={handleSubjectSelect}
        />
      )}
    </div>
  );
}