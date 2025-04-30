import { useState } from "react";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Progress } from "@/components/ui/progress";

interface ContentItem {
  id: string;
  title: string;
  type: "video" | "notes" | "quiz";
  duration?: number; // in minutes
  completed?: boolean;
}

interface Chapter {
  id: string;
  title: string;
  contentItems: ContentItem[];
}

interface ChapterContentProps {
  subject: string;
  chapters: Chapter[];
  onSelectContent: (chapterId: string, contentId: string) => void;
}

export function ChapterContent({ subject, chapters, onSelectContent }: ChapterContentProps) {
  const [activeChapter, setActiveChapter] = useState<string>(chapters[0]?.id || "");

  const getActiveChapter = () => {
    return chapters.find(chapter => chapter.id === activeChapter);
  };

  // Calculate completion percentage for a chapter
  const getChapterCompletion = (chapter: Chapter) => {
    if (!chapter.contentItems.length) return 0;
    const completedItems = chapter.contentItems.filter(item => item.completed).length;
    return Math.round((completedItems / chapter.contentItems.length) * 100);
  };

  return (
    <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
      <Card className="md:col-span-1">
        <CardHeader>
          <CardTitle>Chapters</CardTitle>
          <CardDescription>Select a chapter to view content</CardDescription>
        </CardHeader>
        <CardContent className="p-0">
          <ScrollArea className="h-[70vh] p-4">
            <div className="space-y-2">
              {chapters.map((chapter, index) => {
                const completionPercentage = getChapterCompletion(chapter);
                return (
                  <Button
                    key={chapter.id}
                    variant={activeChapter === chapter.id ? "default" : "outline"}
                    className={`w-full justify-start h-auto text-left py-3 px-4 ${
                      activeChapter === chapter.id ? "bg-primary text-white" : ""
                    }`}
                    onClick={() => setActiveChapter(chapter.id)}
                  >
                    <div className="flex flex-col w-full">
                      <div className="flex justify-between items-center">
                        <span className="font-medium">{`${index + 1}. ${chapter.title}`}</span>
                        <span className={`text-xs px-2 py-0.5 rounded-full ${
                          activeChapter === chapter.id 
                            ? "bg-white/20 text-white" 
                            : "bg-primary/10 text-primary"
                        }`}>
                          {completionPercentage}%
                        </span>
                      </div>
                      <Progress 
                        value={completionPercentage} 
                        className={`h-1 mt-2 ${activeChapter === chapter.id ? "bg-white/20" : ""}`} 
                      />
                    </div>
                  </Button>
                );
              })}
            </div>
          </ScrollArea>
        </CardContent>
      </Card>

      <Card className="md:col-span-3">
        <CardHeader>
          <CardTitle>
            {getActiveChapter()?.title || "Select a chapter"}
          </CardTitle>
          <CardDescription>
            Browse available content for this chapter
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {getActiveChapter()?.contentItems.map((item, index) => (
              <div key={item.id} className="border rounded-lg overflow-hidden">
                <div className="bg-neutral-50 p-3 flex justify-between items-center border-b">
                  <div className="flex items-center">
                    <div className="bg-primary/10 text-primary h-8 w-8 rounded-full flex items-center justify-center mr-3">
                      {item.type === "video" && <i className="ri-video-line"></i>}
                      {item.type === "notes" && <i className="ri-file-text-line"></i>}
                      {item.type === "quiz" && <i className="ri-question-line"></i>}
                    </div>
                    <div>
                      <h4 className="font-medium text-sm">{`${index + 1}.${item.title}`}</h4>
                      {item.duration && (
                        <p className="text-xs text-neutral-500">{item.duration} minutes</p>
                      )}
                    </div>
                  </div>
                  {item.completed && (
                    <div className="bg-green-100 text-green-700 text-xs px-2 py-1 rounded-full">
                      Completed
                    </div>
                  )}
                </div>
                <div className="p-3 flex justify-end">
                  <Button
                    variant="default"
                    size="sm"
                    onClick={() => onSelectContent(activeChapter, item.id)}
                  >
                    {item.completed ? "Review" : "Start Learning"}
                  </Button>
                </div>
              </div>
            ))}

            {getActiveChapter()?.contentItems.length === 0 && (
              <div className="text-center py-12 text-neutral-500">
                <i className="ri-file-search-line text-3xl mb-2"></i>
                <p>No content available for this chapter yet</p>
              </div>
            )}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}