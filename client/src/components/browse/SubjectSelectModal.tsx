import { useState } from "react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

interface Subject {
  id: string;
  name: string;
  icon: string;
  color: string;
}

interface SubjectSelectModalProps {
  isOpen: boolean;
  educationLevel: string;
  classId: string;
  onClose: () => void;
  onSelect: (subjectId: string) => void;
}

// Example subjects for demonstration - these would be fetched from API in real implementation
const subjects: Subject[] = [
  { id: "math", name: "Mathematics", icon: "ri-calculator-line", color: "#4C6FFF" },
  { id: "physics", name: "Physics", icon: "ri-atom-line", color: "#FF7A59" },
  { id: "chemistry", name: "Chemistry", icon: "ri-flask-line", color: "#28C76F" },
  { id: "biology", name: "Biology", icon: "ri-microscope-line", color: "#FF9F43" },
  { id: "history", name: "History", icon: "ri-book-open-line", color: "#EA5455" },
  { id: "geography", name: "Geography", icon: "ri-earth-line", color: "#7367F0" },
  { id: "english", name: "English", icon: "ri-book-mark-line", color: "#00CFE8" },
  { id: "computer", name: "Computer Science", icon: "ri-computer-line", color: "#18A0FB" },
];

export function SubjectSelectModal({ isOpen, educationLevel, classId, onClose, onSelect }: SubjectSelectModalProps) {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedSubject, setSelectedSubject] = useState<string | null>(null);

  const filteredSubjects = subjects.filter(subject => 
    subject.name.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const handleSelect = () => {
    if (selectedSubject) {
      onSelect(selectedSubject);
    }
  };

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle className="text-2xl font-bold text-center">Select Subject</DialogTitle>
          <DialogDescription className="text-center text-neutral-600">
            Choose a subject to continue learning
          </DialogDescription>
        </DialogHeader>
        
        <div className="py-4">
          <div className="mb-4">
            <Input
              placeholder="Search subjects..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full"
            />
          </div>
          
          <div className="grid grid-cols-2 gap-3 max-h-60 overflow-y-auto">
            {filteredSubjects.map((subject) => (
              <Button
                key={subject.id}
                variant={selectedSubject === subject.id ? "default" : "outline"}
                className={`h-auto flex items-center p-3 ${
                  selectedSubject === subject.id ? "border-primary bg-primary text-white" : ""
                }`}
                onClick={() => setSelectedSubject(subject.id)}
              >
                <div 
                  className="w-8 h-8 rounded-full flex items-center justify-center mr-2" 
                  style={{ backgroundColor: subject.color + "20" }}
                >
                  <i className={`${subject.icon} text-lg`} style={{ color: subject.color }}></i>
                </div>
                <span>{subject.name}</span>
              </Button>
            ))}
            
            {filteredSubjects.length === 0 && (
              <div className="col-span-2 text-center py-8 text-neutral-500">
                No subjects found matching "{searchQuery}"
              </div>
            )}
          </div>
        </div>
        
        <div className="flex justify-end">
          <Button 
            variant="default" 
            onClick={handleSelect}
            disabled={!selectedSubject}
          >
            Continue
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
}