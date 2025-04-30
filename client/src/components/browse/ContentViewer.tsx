import { useState, useRef, useEffect } from "react";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Progress } from "@/components/ui/progress";
import { Separator } from "@/components/ui/separator";
import { Slider } from "@/components/ui/slider";

interface ContentViewerProps {
  chapterId: string;
  contentId: string;
  title: string;
  type: "video" | "notes" | "quiz";
  videoUrl?: string;
  notesContent?: string;
  onClose: () => void;
  onUpdateProgress: (progress: number) => void;
}

export function ContentViewer({
  chapterId,
  contentId,
  title,
  type,
  videoUrl = "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4", // Default sample video
  notesContent,
  onClose,
  onUpdateProgress,
}: ContentViewerProps) {
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [volume, setVolume] = useState(1);
  const [progress, setProgress] = useState(0);
  const [showVolumeControl, setShowVolumeControl] = useState(false);
  const videoRef = useRef<HTMLVideoElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const videoElement = videoRef.current;
    if (!videoElement) return;

    // Save the current time of the video to track progress
    const updateTime = () => {
      setCurrentTime(videoElement.currentTime);
      setProgress((videoElement.currentTime / videoElement.duration) * 100);
    };

    // Set the duration once it's available
    const setVideoDuration = () => {
      setDuration(videoElement.duration);
    };

    // Event listeners for video player
    videoElement.addEventListener("timeupdate", updateTime);
    videoElement.addEventListener("durationchange", setVideoDuration);
    videoElement.addEventListener("ended", () => {
      setIsPlaying(false);
      onUpdateProgress(100); // Mark as completed when video ends
    });

    return () => {
      videoElement.removeEventListener("timeupdate", updateTime);
      videoElement.removeEventListener("durationchange", setVideoDuration);
      videoElement.removeEventListener("ended", () => {
        setIsPlaying(false);
      });
    };
  }, [videoRef, onUpdateProgress]);

  const togglePlay = () => {
    const video = videoRef.current;
    if (!video) return;

    if (isPlaying) {
      video.pause();
    } else {
      video.play();
    }
    setIsPlaying(!isPlaying);
  };

  const handleProgressChange = (newProgress: number[]) => {
    const video = videoRef.current;
    if (!video || !duration) return;

    const newTime = (newProgress[0] / 100) * duration;
    video.currentTime = newTime;
    setCurrentTime(newTime);
    setProgress(newProgress[0]);
  };

  const handleVolumeChange = (newVolume: number[]) => {
    const video = videoRef.current;
    if (!video) return;

    video.volume = newVolume[0];
    setVolume(newVolume[0]);
  };

  const toggleFullscreen = () => {
    const container = containerRef.current;
    if (!container) return;

    if (!document.fullscreenElement) {
      container.requestFullscreen().catch(err => {
        console.error(`Error attempting to enable fullscreen: ${err.message}`);
      });
    } else {
      document.exitFullscreen();
    }
  };

  useEffect(() => {
    const handleFullscreenChange = () => {
      setIsFullscreen(!!document.fullscreenElement);
    };

    document.addEventListener("fullscreenchange", handleFullscreenChange);
    return () => {
      document.removeEventListener("fullscreenchange", handleFullscreenChange);
    };
  }, []);

  const formatTime = (timeInSeconds: number) => {
    const minutes = Math.floor(timeInSeconds / 60);
    const seconds = Math.floor(timeInSeconds % 60);
    return `${minutes}:${seconds < 10 ? "0" : ""}${seconds}`;
  };

  // Function to update checkpoint (record progress)
  const updateCheckpoint = () => {
    onUpdateProgress(progress);
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-5 gap-6 h-full">
      <div className={`lg:col-span-${notesContent ? "3" : "5"}`}>
        <Card className="h-full flex flex-col">
          <CardHeader>
            <div className="flex justify-between items-center">
              <CardTitle>{title}</CardTitle>
              <Button variant="outline" size="sm" onClick={onClose}>
                <i className="ri-close-line mr-1"></i> Close
              </Button>
            </div>
            <CardDescription>
              {type === "video" ? "Video Lecture" : type === "notes" ? "Study Notes" : "Interactive Quiz"}
            </CardDescription>
          </CardHeader>
          <CardContent className="flex-grow overflow-hidden">
            {type === "video" && (
              <div ref={containerRef} className="relative h-full">
                <div className={`h-full flex items-center justify-center bg-black rounded-md overflow-hidden ${isFullscreen ? "fixed inset-0 z-50" : ""}`}>
                  <video
                    ref={videoRef}
                    src={videoUrl}
                    className="max-h-full max-w-full"
                    onClick={togglePlay}
                  />
                </div>
                
                {/* Video controls */}
                <div className={`absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/80 to-transparent p-3 ${isFullscreen ? "pb-6" : ""}`}>
                  <div className="flex flex-col space-y-2">
                    {/* Progress bar with glowing effect */}
                    <div className="relative h-1.5 bg-white/20 rounded overflow-hidden">
                      <div 
                        className="absolute top-0 left-0 h-full bg-primary rounded"
                        style={{ width: `${progress}%`, boxShadow: `0 0 8px 1px ${progress > 0 ? '#4C6FFF' : 'transparent'}` }}
                      ></div>
                    </div>
                    
                    <div className="flex items-center justify-between">
                      <div className="flex items-center space-x-2">
                        <Button 
                          variant="ghost" 
                          size="icon" 
                          className="h-8 w-8 rounded-full bg-white/10 hover:bg-white/20 text-white"
                          onClick={togglePlay}
                        >
                          <i className={`${isPlaying ? 'ri-pause-fill' : 'ri-play-fill'} text-lg`}></i>
                        </Button>
                        
                        <div className="relative">
                          <Button 
                            variant="ghost" 
                            size="icon" 
                            className="h-8 w-8 rounded-full bg-white/10 hover:bg-white/20 text-white"
                            onClick={() => setShowVolumeControl(!showVolumeControl)}
                          >
                            <i className={`${
                              volume === 0 ? 'ri-volume-mute-fill' : 
                              volume < 0.5 ? 'ri-volume-down-fill' : 
                              'ri-volume-up-fill'
                            } text-lg`}></i>
                          </Button>
                          
                          {showVolumeControl && (
                            <div className="absolute bottom-full left-0 mb-2 bg-black/80 p-2 rounded-md w-32">
                              <Slider 
                                defaultValue={[volume]} 
                                max={1} 
                                step={0.01}
                                onValueChange={handleVolumeChange}
                              />
                            </div>
                          )}
                        </div>
                        
                        <span className="text-xs text-white">
                          {formatTime(currentTime)} / {formatTime(duration)}
                        </span>
                      </div>
                      
                      <div className="flex items-center space-x-2">
                        <Button 
                          variant="ghost" 
                          size="sm" 
                          className="h-8 px-3 rounded-full bg-white/10 hover:bg-white/20 text-white text-xs"
                          onClick={updateCheckpoint}
                        >
                          <i className="ri-bookmark-fill mr-1"></i>
                          Update Checkpoint
                        </Button>
                        
                        <Button 
                          variant="ghost" 
                          size="icon" 
                          className="h-8 w-8 rounded-full bg-white/10 hover:bg-white/20 text-white"
                          onClick={toggleFullscreen}
                        >
                          <i className={`${isFullscreen ? 'ri-fullscreen-exit-fill' : 'ri-fullscreen-fill'} text-lg`}></i>
                        </Button>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            )}
            
            {type === "notes" && notesContent && (
              <div className="prose max-w-none h-full overflow-y-auto p-2">
                <div dangerouslySetInnerHTML={{ __html: notesContent }} />
              </div>
            )}
            
            {type === "quiz" && (
              <div className="flex items-center justify-center h-full">
                <div className="text-center">
                  <i className="ri-question-line text-6xl text-neutral-300 mb-4"></i>
                  <h3 className="text-xl font-medium">Quiz Module</h3>
                  <p className="text-neutral-500 mt-2">
                    Quiz functionality will be implemented in a future update
                  </p>
                </div>
              </div>
            )}
          </CardContent>
        </Card>
      </div>
      
      {notesContent && type === "video" && (
        <div className="lg:col-span-2">
          <Card className="h-full flex flex-col">
            <CardHeader>
              <CardTitle>Study Notes</CardTitle>
              <CardDescription>
                Refer to these notes alongside the video lecture
              </CardDescription>
            </CardHeader>
            <CardContent className="flex-grow overflow-y-auto">
              <div className="prose max-w-none">
                <div dangerouslySetInnerHTML={{ __html: notesContent }} />
              </div>
            </CardContent>
          </Card>
        </div>
      )}
    </div>
  );
}