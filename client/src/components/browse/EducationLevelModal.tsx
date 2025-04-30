import { useState } from "react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";

interface EducationLevel {
  id: string;
  name: string;
  description: string;
  icon: string;
}

interface EducationLevelModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSelect: (levelId: string) => void;
}

const educationLevels: EducationLevel[] = [
  {
    id: "school",
    name: "School",
    description: "Classes 1st to 10th",
    icon: "ri-school-line"
  },
  {
    id: "high-school",
    name: "High School",
    description: "Classes 11th and 12th",
    icon: "ri-building-4-line"
  },
  {
    id: "college",
    name: "College",
    description: "Undergraduate and graduate courses",
    icon: "ri-government-line"
  }
];

export function EducationLevelModal({ isOpen, onClose, onSelect }: EducationLevelModalProps) {
  const [selectedLevel, setSelectedLevel] = useState<string | null>(null);

  const handleSelect = () => {
    if (selectedLevel) {
      onSelect(selectedLevel);
    }
  };

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle className="text-2xl font-bold text-center">Select Education Level</DialogTitle>
          <DialogDescription className="text-center text-neutral-600">
            Choose your current education level
          </DialogDescription>
        </DialogHeader>
        <div className="grid grid-cols-1 gap-4 py-4">
          {educationLevels.map((level) => (
            <Button
              key={level.id}
              variant={selectedLevel === level.id ? "default" : "outline"}
              className={`h-auto flex items-center p-4 ${
                selectedLevel === level.id ? "border-primary bg-primary text-white" : ""
              }`}
              onClick={() => setSelectedLevel(level.id)}
            >
              <i className={`${level.icon} text-2xl mr-3`}></i>
              <div className="flex flex-col items-start">
                <span className="text-lg font-semibold">{level.name}</span>
                <span className={`text-sm mt-1 ${selectedLevel === level.id ? "text-white/80" : "text-neutral-500"}`}>
                  {level.description}
                </span>
              </div>
            </Button>
          ))}
        </div>
        <div className="flex justify-end">
          <Button 
            variant="default" 
            onClick={handleSelect}
            disabled={!selectedLevel}
          >
            Continue
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
}