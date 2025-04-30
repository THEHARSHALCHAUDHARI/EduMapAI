import { useState } from "react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";

interface MediumOption {
  id: string;
  name: string;
  description: string;
}

interface MediumSelectModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSelect: (mediumId: string) => void;
}

const mediumOptions: MediumOption[] = [
  {
    id: "english",
    name: "English",
    description: "All content and instructions in English"
  },
  {
    id: "semi-english",
    name: "Semi-English",
    description: "Content in English with translations in regional languages"
  },
  {
    id: "marathi",
    name: "Marathi",
    description: "All content and instructions in Marathi"
  }
];

export function MediumSelectModal({ isOpen, onClose, onSelect }: MediumSelectModalProps) {
  const [selectedMedium, setSelectedMedium] = useState<string | null>(null);

  const handleSelect = () => {
    if (selectedMedium) {
      onSelect(selectedMedium);
    }
  };

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle className="text-2xl font-bold text-center">Select Medium</DialogTitle>
          <DialogDescription className="text-center text-neutral-600">
            Choose your preferred language for learning
          </DialogDescription>
        </DialogHeader>
        <div className="grid grid-cols-1 gap-4 py-4">
          {mediumOptions.map((medium) => (
            <Button
              key={medium.id}
              variant={selectedMedium === medium.id ? "default" : "outline"}
              className={`h-auto flex flex-col items-start p-4 ${
                selectedMedium === medium.id ? "border-primary bg-primary text-white" : ""
              }`}
              onClick={() => setSelectedMedium(medium.id)}
            >
              <span className="text-lg font-semibold">{medium.name}</span>
              <span className={`text-sm mt-1 ${selectedMedium === medium.id ? "text-white/80" : "text-neutral-500"}`}>
                {medium.description}
              </span>
            </Button>
          ))}
        </div>
        <div className="flex justify-end">
          <Button 
            variant="default" 
            onClick={handleSelect}
            disabled={!selectedMedium}
          >
            Continue
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
}