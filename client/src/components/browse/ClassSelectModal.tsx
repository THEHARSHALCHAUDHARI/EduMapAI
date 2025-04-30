import { useState } from "react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

interface ClassOption {
  id: string;
  name: string;
}

interface BranchOption {
  id: string;
  name: string;
}

interface SemesterOption {
  id: string;
  name: string;
}

interface ClassSelectModalProps {
  isOpen: boolean;
  educationLevel: string;
  onClose: () => void;
  onSelect: (classId: string, type: string) => void;
}

const schoolClasses: ClassOption[] = [
  { id: "class1", name: "1st Class" },
  { id: "class2", name: "2nd Class" },
  { id: "class3", name: "3rd Class" },
  { id: "class4", name: "4th Class" },
  { id: "class5", name: "5th Class" },
  { id: "class6", name: "6th Class" },
  { id: "class7", name: "7th Class" },
  { id: "class8", name: "8th Class" },
  { id: "class9", name: "9th Class" },
  { id: "class10", name: "10th Class" },
];

const highSchoolClasses: ClassOption[] = [
  { id: "class11", name: "11th Class" },
  { id: "class12", name: "12th Class" },
];

const collegeBranches: BranchOption[] = [
  { id: "comps", name: "Computer Science" },
  { id: "it", name: "Information Technology" },
  { id: "civil", name: "Civil Engineering" },
  { id: "mechanical", name: "Mechanical Engineering" },
  { id: "aids", name: "AI & Data Science" },
  { id: "electrical", name: "Electrical Engineering" },
  { id: "electronics", name: "Electronics Engineering" },
  { id: "mechatronics", name: "Mechatronics" },
  { id: "design", name: "Design" },
];

const semesters: SemesterOption[] = [
  { id: "sem1", name: "Semester 1" },
  { id: "sem2", name: "Semester 2" },
  { id: "sem3", name: "Semester 3" },
  { id: "sem4", name: "Semester 4" },
  { id: "sem5", name: "Semester 5" },
  { id: "sem6", name: "Semester 6" },
  { id: "sem7", name: "Semester 7" },
  { id: "sem8", name: "Semester 8" },
];

export function ClassSelectModal({ isOpen, educationLevel, onClose, onSelect }: ClassSelectModalProps) {
  const [selectedClass, setSelectedClass] = useState<string | null>(null);
  const [selectedBranch, setSelectedBranch] = useState<string | null>(null);
  const [selectedSemester, setSelectedSemester] = useState<string | null>(null);
  const [step, setStep] = useState<"class" | "semester">("class");

  const handleSelect = () => {
    if (educationLevel === "school" && selectedClass) {
      onSelect(selectedClass, "class");
    } else if (educationLevel === "high-school" && selectedClass) {
      onSelect(selectedClass, "class");
    } else if (educationLevel === "college" && selectedBranch && selectedSemester) {
      onSelect(`${selectedBranch}-${selectedSemester}`, "branch-semester");
    }
  };

  const handleBranchSelect = (branchId: string) => {
    setSelectedBranch(branchId);
    setStep("semester");
  };

  const handleBack = () => {
    if (step === "semester") {
      setStep("class");
      setSelectedSemester(null);
    }
  };

  let title = "Select Class";
  let description = "Choose your current class";

  if (educationLevel === "college") {
    title = step === "class" ? "Select Branch" : "Select Semester";
    description = step === "class" ? "Choose your branch of study" : "Choose your current semester";
  } else if (educationLevel === "high-school") {
    title = "Select Class";
    description = "Choose your current class";
  }

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle className="text-2xl font-bold text-center">{title}</DialogTitle>
          <DialogDescription className="text-center text-neutral-600">
            {description}
          </DialogDescription>
        </DialogHeader>

        {educationLevel === "school" && (
          <div className="grid grid-cols-2 gap-3 py-4">
            {schoolClasses.map((classOption) => (
              <Button
                key={classOption.id}
                variant={selectedClass === classOption.id ? "default" : "outline"}
                className={selectedClass === classOption.id ? "border-primary" : ""}
                onClick={() => setSelectedClass(classOption.id)}
              >
                {classOption.name}
              </Button>
            ))}
          </div>
        )}

        {educationLevel === "high-school" && (
          <div className="grid grid-cols-2 gap-4 py-4">
            {highSchoolClasses.map((classOption) => (
              <Button
                key={classOption.id}
                variant={selectedClass === classOption.id ? "default" : "outline"}
                className={selectedClass === classOption.id ? "border-primary" : ""}
                onClick={() => setSelectedClass(classOption.id)}
              >
                {classOption.name}
              </Button>
            ))}
          </div>
        )}

        {educationLevel === "college" && step === "class" && (
          <div className="grid grid-cols-1 gap-3 py-4">
            {collegeBranches.map((branch) => (
              <Button
                key={branch.id}
                variant={selectedBranch === branch.id ? "default" : "outline"}
                className={`text-left h-auto ${selectedBranch === branch.id ? "border-primary" : ""}`}
                onClick={() => handleBranchSelect(branch.id)}
              >
                {branch.name}
              </Button>
            ))}
          </div>
        )}

        {educationLevel === "college" && step === "semester" && (
          <div className="grid grid-cols-2 gap-3 py-4">
            {semesters.map((semester) => (
              <Button
                key={semester.id}
                variant={selectedSemester === semester.id ? "default" : "outline"}
                className={selectedSemester === semester.id ? "border-primary" : ""}
                onClick={() => setSelectedSemester(semester.id)}
              >
                {semester.name}
              </Button>
            ))}
          </div>
        )}

        <div className="flex justify-between">
          {step === "semester" && (
            <Button variant="outline" onClick={handleBack}>
              Back
            </Button>
          )}
          <div className={step === "semester" ? "ml-auto" : "w-full"}>
            <Button
              variant="default"
              onClick={handleSelect}
              className={step === "semester" ? "" : "w-full"}
              disabled={
                (educationLevel === "school" && !selectedClass) ||
                (educationLevel === "high-school" && !selectedClass) ||
                (educationLevel === "college" && step === "class" && !selectedBranch) ||
                (educationLevel === "college" && step === "semester" && !selectedSemester)
              }
            >
              Continue
            </Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}