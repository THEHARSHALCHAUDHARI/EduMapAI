import { useEffect, useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Progress as ProgressBar } from '@/components/ui/progress';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Skeleton } from '@/components/ui/skeleton';
import { Separator } from '@/components/ui/separator';
import { Button } from '@/components/ui/button';
import { useToast } from '@/hooks/use-toast';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, AreaChart, Area } from 'recharts';

interface SubjectProgress {
  subject: string;
  totalChapters: number;
  completedChapters: number;
  percentage: number;
  recentActivity: {
    date: string;
    minutesSpent: number;
    topicsCompleted: number;
  }[];
  weakAreas: {
    topic: string;
    masteryLevel: number;
    id: number;
  }[];
  strengthAreas: {
    topic: string;
    masteryLevel: number;
    id: number;
  }[];
}

interface ProgressStats {
  overall: {
    completionRate: number;
    weeklyProgress: {
      week: string;
      percentage: number;
    }[];
    timeSpent: {
      day: string;
      hours: number;
    }[];
  };
  subjects: SubjectProgress[];
}

const Progress = () => {
  const [activeSubject, setActiveSubject] = useState<string | null>(null);
  const { toast } = useToast();
  
  const { data, isLoading, error } = useQuery<ProgressStats>({
    queryKey: ['/api/progress'],
    enabled: false,
  });

  // Safely handle potentially undefined data to prevent re-render loops
  const progressData: ProgressStats = (data as ProgressStats) || {
    overall: {
      completionRate: 0,
      weeklyProgress: [],
      timeSpent: [],
    },
    subjects: [],
  };
  
  useEffect(() => {
    if (
      data?.subjects?.length &&
      (activeSubject === null || activeSubject !== data.subjects[0].subject)
    ) {
      setActiveSubject(data.subjects[0].subject);
    }
  }, [data]);

  if (error) {
    toast({
      variant: "destructive",
      title: "Error loading progress data",
      description: "Failed to load your progress data. Please try again later.",
    });
  }

  const getActiveSubjectData = () => {
    if (!progressData || !progressData.subjects) return null;
    return progressData.subjects.find(s => s.subject === activeSubject);
  };

  const activeSubjectData = getActiveSubjectData();

  console.log("Rendering Progress component", { activeSubject, progressData });

  return (
    <div className="container mx-auto px-4 sm:px-6 lg:px-8 pt-24 pb-16">
      <div className="mb-8">
        <h1 className="text-3xl font-bold font-poppins">My Learning Progress</h1>
        <p className="text-neutral-600 mt-2">
          Track your educational journey and identify areas for improvement
        </p>
      </div>

      {/* Overall Progress */}
      <Card className="mb-8">
        <CardHeader>
          <CardTitle>Overall Progress</CardTitle>
        </CardHeader>
        <CardContent>
          {isLoading ? (
            <div className="space-y-4">
              <Skeleton className="h-8 w-full" />
              <Skeleton className="h-64 w-full" />
            </div>
          ) : (
            <>
              <div className="flex flex-col md:flex-row md:items-center mb-8">
                <div className="md:w-1/3 mb-6 md:mb-0 flex flex-col items-center justify-center">
                  <div className="relative w-40 h-40">
                    <svg className="w-full h-full" viewBox="0 0 100 100">
                      <circle 
                        className="text-neutral-100" 
                        strokeWidth="10" 
                        stroke="currentColor" 
                        fill="transparent" 
                        r="40" 
                        cx="50" 
                        cy="50" 
                      />
                      <circle 
                        className="text-primary" 
                        strokeWidth="10" 
                        strokeDasharray={250}
                        strokeDashoffset={250 - (250 * (progressData?.overall.completionRate || 0) / 100)} 
                        strokeLinecap="round" 
                        stroke="currentColor" 
                        fill="transparent" 
                        r="40" 
                        cx="50" 
                        cy="50" 
                      />
                    </svg>
                    <div className="absolute inset-0 flex flex-col items-center justify-center">
                      <span className="text-3xl font-bold text-neutral-900">{progressData?.overall.completionRate || 0}%</span>
                      <span className="text-sm text-neutral-500">completed</span>
                    </div>
                  </div>
                </div>
                <div className="md:w-2/3 h-64">
                  <h3 className="text-lg font-medium mb-4">Weekly Progress Trend</h3>
                  <ResponsiveContainer width="100%" height="100%">
                    <AreaChart
                      data={progressData?.overall.weeklyProgress}
                      margin={{
                        top: 10,
                        right: 30,
                        left: 0,
                        bottom: 0,
                      }}
                    >
                      <CartesianGrid strokeDasharray="3 3" />
                      <XAxis dataKey="week" />
                      <YAxis />
                      <Tooltip />
                      <Area type="monotone" dataKey="percentage" stroke="#4C6FFF" fill="#4C6FFF" fillOpacity={0.2} />
                    </AreaChart>
                  </ResponsiveContainer>
                </div>
              </div>
              <Separator className="my-6" />
              <div>
                <h3 className="text-lg font-medium mb-4">Daily Time Spent</h3>
                <div className="h-64">
                  <ResponsiveContainer width="100%" height="100%">
                    <LineChart
                      data={progressData?.overall.timeSpent}
                      margin={{
                        top: 5,
                        right: 30,
                        left: 20,
                        bottom: 5,
                      }}
                    >
                      <CartesianGrid strokeDasharray="3 3" />
                      <XAxis dataKey="day" />
                      <YAxis />
                      <Tooltip />
                      <Legend />
                      <Line type="monotone" dataKey="hours" stroke="#4C6FFF" activeDot={{ r: 8 }} />
                    </LineChart>
                  </ResponsiveContainer>
                </div>
              </div>
            </>
          )}
        </CardContent>
      </Card>

      {/* Subject Progress */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        {/* Subject List */}
        <Card className="md:col-span-1">
          <CardHeader>
            <CardTitle>Subjects</CardTitle>
          </CardHeader>
          <CardContent>
            {isLoading ? (
              <div className="space-y-2">
                {[1, 2, 3, 4, 5].map(i => (
                  <Skeleton key={i} className="h-12 w-full" />
                ))}
              </div>
            ) : (
              <div className="space-y-2">
                {progressData?.subjects.map((subject, index) => (
                  <button
                    key={index}
                    className={`w-full text-left p-3 rounded-lg transition-colors ${
                      activeSubject === subject.subject
                        ? 'bg-primary text-white'
                        : 'hover:bg-neutral-100'
                    }`}
                    onClick={() => setActiveSubject(subject.subject)}
                  >
                    <div className="flex justify-between items-center">
                      <span className="font-medium">{subject.subject}</span>
                      <span className={`text-xs px-2 py-1 rounded-full ${
                        activeSubject === subject.subject
                          ? 'bg-white/20 text-white'
                          : 'bg-primary/10 text-primary'
                      }`}>
                        {subject.percentage}%
                      </span>
                    </div>
                    <div className="mt-2">
                      <ProgressBar 
                        value={subject.percentage} 
                        className={`h-1.5 ${activeSubject === subject.subject ? 'bg-white/30' : ''}`} 
                      />
                    </div>
                  </button>
                ))}
              </div>
            )}
          </CardContent>
        </Card>

        {/* Subject Detail */}
        <Card className="md:col-span-3">
          <CardHeader>
            <CardTitle>{activeSubject || 'Subject'} Progress Details</CardTitle>
          </CardHeader>
          <CardContent>
            {isLoading || !activeSubjectData ? (
              <div className="space-y-4">
                <Skeleton className="h-8 w-full" />
                <Skeleton className="h-24 w-full" />
                <Skeleton className="h-64 w-full" />
              </div>
            ) : (
              <>
                <div className="flex flex-col md:flex-row gap-6 mb-6">
                  <div className="md:w-1/2 bg-neutral-50 rounded-lg p-4">
                    <h3 className="text-lg font-medium mb-3">Completion Status</h3>
                    <div className="flex justify-between items-center mb-2">
                      <span className="text-neutral-600">
                        {activeSubjectData.completedChapters} of {activeSubjectData.totalChapters} chapters completed
                      </span>
                      <span className="text-primary font-semibold">{activeSubjectData.percentage}%</span>
                    </div>
                    <ProgressBar value={activeSubjectData.percentage} className="h-2 mb-4" />
                    
                    <div className="grid grid-cols-2 gap-3 mt-4">
                      <div className="bg-white p-3 rounded-lg border border-neutral-200">
                        <h4 className="text-sm font-medium text-neutral-700">Total Chapters</h4>
                        <p className="text-2xl font-bold text-neutral-900 mt-1">{activeSubjectData.totalChapters}</p>
                      </div>
                      <div className="bg-white p-3 rounded-lg border border-neutral-200">
                        <h4 className="text-sm font-medium text-neutral-700">Completed</h4>
                        <p className="text-2xl font-bold text-primary mt-1">{activeSubjectData.completedChapters}</p>
                      </div>
                    </div>
                  </div>
                  
                  <div className="md:w-1/2 bg-neutral-50 rounded-lg p-4">
                    <h3 className="text-lg font-medium mb-3">Recent Activity</h3>
                    <div className="space-y-3">
                      {activeSubjectData.recentActivity.map((activity, index) => (
                        <div key={index} className="bg-white p-3 rounded-lg border border-neutral-200">
                          <div className="flex justify-between">
                            <span className="text-sm font-medium">{activity.date}</span>
                            <span className="text-xs bg-primary-50 text-primary px-2 py-0.5 rounded">
                              {activity.minutesSpent} minutes
                            </span>
                          </div>
                          <p className="text-sm text-neutral-600 mt-1">
                            Completed {activity.topicsCompleted} topics
                          </p>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                <Separator className="my-6" />
                
                <Tabs defaultValue="weak" className="w-full">
                  <TabsList className="grid w-full grid-cols-2">
                    <TabsTrigger value="weak">Areas for Improvement</TabsTrigger>
                    <TabsTrigger value="strong">Strength Areas</TabsTrigger>
                  </TabsList>
                  
                  <TabsContent value="weak" className="pt-4">
                    <div className="space-y-4">
                      {activeSubjectData.weakAreas.map((area, index) => (
                        <div key={index} className="border border-neutral-200 rounded-lg p-4 hover:border-primary hover:shadow-sm transition-all">
                          <div className="flex justify-between items-center">
                            <h4 className="font-medium text-neutral-900">{area.topic}</h4>
                            <span className="text-xs bg-red-50 text-red-600 px-2 py-1 rounded-full">
                              Mastery: {area.masteryLevel}%
                            </span>
                          </div>
                          <div className="mt-2">
                            <ProgressBar value={area.masteryLevel} className="h-1.5" />
                          </div>
                          <div className="mt-3 flex justify-end">
                            <Button
                              variant="outline"
                              size="sm"
                              className="text-xs"
                              asChild
                            >
                              <a href={`/content/${area.id}`}>
                                Review Now
                              </a>
                            </Button>
                          </div>
                        </div>
                      ))}
                    </div>
                  </TabsContent>
                  
                  <TabsContent value="strong" className="pt-4">
                    <div className="space-y-4">
                      {activeSubjectData.strengthAreas.map((area, index) => (
                        <div key={index} className="border border-neutral-200 rounded-lg p-4">
                          <div className="flex justify-between items-center">
                            <h4 className="font-medium text-neutral-900">{area.topic}</h4>
                            <span className="text-xs bg-green-50 text-green-600 px-2 py-1 rounded-full">
                              Mastery: {area.masteryLevel}%
                            </span>
                          </div>
                          <div className="mt-2">
                            <ProgressBar value={area.masteryLevel} className="h-1.5" />
                          </div>
                          <div className="mt-3 flex justify-end">
                            <Button
                              variant="outline"
                              size="sm"
                              className="text-xs"
                              asChild
                            >
                              <a href={`/content/${area.id}`}>
                                Review
                              </a>
                            </Button>
                          </div>
                        </div>
                      ))}
                    </div>
                  </TabsContent>
                </Tabs>
              </>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default Progress;
