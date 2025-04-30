import { useEffect, useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import { Card, CardContent, CardHeader, CardTitle, CardFooter } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Button } from '@/components/ui/button';
import { Progress } from '@/components/ui/progress';
import { Skeleton } from '@/components/ui/skeleton';
import { Separator } from '@/components/ui/separator';
import { useToast } from '@/hooks/use-toast';
import { Calendar } from '@/components/ui/calendar';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip, Legend } from 'recharts';

interface PlannerTask {
  id: string;
  title: string;
  dueDate: string;
  priority: 'high' | 'medium' | 'low';
  completed: boolean;
  subjectId: number;
  topicId: number;
  estimatedTime: number;
  timeSpent: number;
}

interface UpcomingExam {
  id: number;
  title: string;
  date: string;
  daysLeft: number;
  readiness: number;
  subjects: {
    name: string;
    coverage: number;
    color: string;
  }[];
}

interface DailyTask {
  id: string;
  time: string;
  title: string;
  duration: number;
  completed: boolean;
  subjectId: number;
}

interface PlannerData {
  calendar: {
    date: string;
    tasks: number;
    hasExam: boolean;
  }[];
  upcomingExams: UpcomingExam[];
  tasks: PlannerTask[];
  today: {
    date: string;
    schedule: DailyTask[];
  };
  aiRecommendations: {
    id: number;
    title: string;
    description: string;
    importance: number;
    subjectId: number;
  }[];
}

const Planner = () => {
  const [selectedDate, setSelectedDate] = useState<Date | undefined>(new Date());
  const [examFilter, setExamFilter] = useState<string>('all');
  const { toast } = useToast();
  
  const { data, isLoading, error } = useQuery({
    queryKey: ['/api/planner'],
    enabled: true,
  });

  // Provide a default value to prevent re-render issues
  const plannerData: PlannerData = data || {
    calendar: [],
    upcomingExams: [],
    tasks: [],
    today: { date: new Date().toISOString().split('T')[0], schedule: [] },
    aiRecommendations: []
  };
  
  useEffect(() => {
    document.title = 'Smart Planner - EduMap AI';
  }, []);

  if (error) {
    toast({
      variant: "destructive",
      title: "Error loading planner data",
      description: "Failed to load your planner data. Please try again later.",
    });
  }

  const COLORS = ['#4C6FFF', '#FF7A59', '#28C76F', '#FF9F43', '#EA5455'];

  // Find tasks for selected date
  const getTasksForSelectedDate = () => {
    if (!plannerData || !plannerData.tasks || !selectedDate) return [];
    const dateString = selectedDate.toISOString().split('T')[0];
    return plannerData.tasks.filter(task => task.dueDate === dateString);
  };

  // Get filtered exams based on dropdown selection
  const getFilteredExams = () => {
    if (!plannerData || !plannerData.upcomingExams) return [];
    if (examFilter === 'all') return plannerData.upcomingExams;
    
    const daysThreshold = parseInt(examFilter);
    return plannerData.upcomingExams.filter(exam => exam.daysLeft <= daysThreshold);
  };

  // Mark dates in calendar that have tasks or exams
  const getDateHighlight = (date: Date) => {
    if (!plannerData || !plannerData.calendar) return null;
    
    const dateString = date.toISOString().split('T')[0];
    const calendarItem = plannerData.calendar.find(item => item.date === dateString);
    
    if (!calendarItem) return null;
    
    if (calendarItem.hasExam) {
      return 'bg-red-100 text-red-700 font-medium rounded-full';
    }
    
    if (calendarItem.tasks > 0) {
      return 'bg-primary-50 text-primary-700 font-medium rounded-full';
    }
    
    return null;
  };

  return (
    <div className="container mx-auto px-4 sm:px-6 lg:px-8 pt-24 pb-16">
      <div className="mb-8">
        <h1 className="text-3xl font-bold font-poppins">Smart Study Planner</h1>
        <p className="text-neutral-600 mt-2">
          AI-powered schedule to optimize your learning and exam preparation
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* Left Column */}
        <div className="md:col-span-1 space-y-6">
          {/* Calendar */}
          <Card>
            <CardHeader>
              <CardTitle>Study Calendar</CardTitle>
            </CardHeader>
            <CardContent>
              {isLoading ? (
                <Skeleton className="h-72 w-full" />
              ) : (
                <Calendar
                  mode="single"
                  selected={selectedDate}
                  onSelect={setSelectedDate}
                  className="rounded-md border"
                  modifiersClassNames={{
                    // Apply custom styling to dates with tasks or exams
                    selected: "bg-primary text-primary-foreground",
                  }}
                  modifiers={{
                    // Add modifiers to dates with tasks or exams
                    // This is a workaround since we can't directly add classNames to specific dates
                    // We'll use the selected state to show it's selected
                    highlighted: date => {
                      const dateString = date.toISOString().split('T')[0];
                      const calendarItem = plannerData?.calendar.find(item => item.date === dateString);
                      return calendarItem ? (calendarItem.hasExam || calendarItem.tasks > 0) : false;
                    }
                  }}
                  components={{
                    DayContent: ({ date, ...props }) => {
                      const highlight = getDateHighlight(date);
                      if (highlight) {
                        return (
                          <div className={highlight} {...props}>
                            {date.getDate()}
                          </div>
                        );
                      }
                      return <div {...props}>{date.getDate()}</div>;
                    }
                  }}
                />
              )}
            </CardContent>
            <CardFooter className="text-xs text-neutral-500 flex justify-between">
              <div className="flex items-center">
                <div className="w-3 h-3 rounded-full bg-primary mr-1"></div>
                <span>Tasks</span>
              </div>
              <div className="flex items-center">
                <div className="w-3 h-3 rounded-full bg-red-500 mr-1"></div>
                <span>Exams</span>
              </div>
            </CardFooter>
          </Card>

          {/* Day Schedule */}
          <Card>
            <CardHeader>
              <CardTitle>Today's Schedule</CardTitle>
            </CardHeader>
            <CardContent>
              {isLoading ? (
                <div className="space-y-3">
                  {[1, 2, 3, 4].map(i => (
                    <Skeleton key={i} className="h-16 w-full" />
                  ))}
                </div>
              ) : (
                <div className="relative">
                  {/* Time indicator line */}
                  <div className="absolute left-12 top-0 bottom-0 w-px bg-neutral-200"></div>
                  
                  <div className="space-y-4">
                    {plannerData?.today.schedule.map((task, index) => (
                      <div key={index} className="flex">
                        <div className="w-12 text-right pr-4 pt-2 text-sm text-neutral-500">
                          {task.time}
                        </div>
                        <div className={`relative flex-1 rounded-lg p-3 ml-4 border ${
                          task.completed 
                            ? 'bg-neutral-50 border-neutral-200' 
                            : 'bg-white border-primary'
                        }`}>
                          {/* Circle on timeline */}
                          <div className={`absolute w-3 h-3 rounded-full left-0 top-1/2 transform -translate-x-1/2 -translate-y-1/2 ${
                            task.completed ? 'bg-neutral-400' : 'bg-primary'
                          }`}></div>
                          
                          <div className="flex justify-between">
                            <h4 className={`font-medium ${task.completed ? 'text-neutral-500 line-through' : 'text-neutral-900'}`}>
                              {task.title}
                            </h4>
                            <span className="text-xs bg-primary-50 text-primary px-2 py-0.5 rounded">
                              {task.duration} min
                            </span>
                          </div>
                          {!task.completed && (
                            <Button 
                              variant="outline" 
                              size="sm" 
                              className="mt-2 text-xs"
                            >
                              Mark Complete
                            </Button>
                          )}
                        </div>
                      </div>
                    ))}
                    
                    {plannerData?.today.schedule.length === 0 && (
                      <div className="text-center py-8 text-neutral-500">
                        <i className="ri-calendar-check-line text-2xl mb-2"></i>
                        <p>No tasks scheduled for today</p>
                      </div>
                    )}
                  </div>
                </div>
              )}
            </CardContent>
          </Card>
        </div>

        {/* Middle and Right Columns */}
        <div className="md:col-span-2 space-y-6">
          {/* Tasks for Selected Date */}
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle>
                {selectedDate ? (
                  <span>Tasks for {selectedDate.toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' })}</span>
                ) : (
                  <span>Tasks</span>
                )}
              </CardTitle>
              <Button variant="outline" size="sm">
                <i className="ri-add-line mr-1"></i> Add Task
              </Button>
            </CardHeader>
            <CardContent>
              {isLoading ? (
                <div className="space-y-3">
                  {[1, 2, 3].map(i => (
                    <Skeleton key={i} className="h-20 w-full" />
                  ))}
                </div>
              ) : (
                <div>
                  {getTasksForSelectedDate().length > 0 ? (
                    <div className="space-y-3">
                      {getTasksForSelectedDate().map((task, index) => (
                        <div 
                          key={index} 
                          className={`p-4 rounded-lg border ${task.completed ? 'bg-neutral-50 border-neutral-200' : 'bg-white border-neutral-200'}`}
                        >
                          <div className="flex items-start justify-between">
                            <div className="flex-1">
                              <h4 className={`font-medium ${task.completed ? 'text-neutral-500 line-through' : 'text-neutral-900'}`}>
                                {task.title}
                              </h4>
                              <div className="flex items-center mt-1 space-x-2">
                                <span className={`text-xs px-2 py-0.5 rounded-full ${
                                  task.priority === 'high' ? 'bg-red-100 text-red-700' :
                                  task.priority === 'medium' ? 'bg-orange-100 text-orange-700' :
                                  'bg-green-100 text-green-700'
                                }`}>
                                  {task.priority} priority
                                </span>
                                <span className="text-xs text-neutral-500">
                                  {task.estimatedTime} min estimated
                                </span>
                              </div>
                            </div>
                            <div className="flex items-center space-x-2">
                              {!task.completed && (
                                <Button variant="outline" size="sm">Start</Button>
                              )}
                              <Button 
                                variant={task.completed ? "outline" : "default"} 
                                size="sm"
                              >
                                {task.completed ? 'Completed' : 'Mark Complete'}
                              </Button>
                            </div>
                          </div>
                          {task.timeSpent > 0 && (
                            <div className="mt-3">
                              <div className="flex justify-between text-xs mb-1">
                                <span>Progress</span>
                                <span>{Math.min(100, Math.round((task.timeSpent / task.estimatedTime) * 100))}%</span>
                              </div>
                              <Progress value={Math.min(100, Math.round((task.timeSpent / task.estimatedTime) * 100))} className="h-1.5" />
                            </div>
                          )}
                        </div>
                      ))}
                    </div>
                  ) : (
                    <div className="text-center py-12 text-neutral-500">
                      <i className="ri-calendar-check-line text-4xl mb-2"></i>
                      <p>No tasks scheduled for selected date</p>
                      <Button variant="outline" className="mt-4">
                        <i className="ri-add-line mr-1"></i> Add Task
                      </Button>
                    </div>
                  )}
                </div>
              )}
            </CardContent>
          </Card>

          {/* Upcoming Exams & AI Recommendations */}
          <Tabs defaultValue="exams" className="w-full">
            <TabsList className="grid w-full grid-cols-2">
              <TabsTrigger value="exams">Upcoming Exams</TabsTrigger>
              <TabsTrigger value="ai">AI Recommendations</TabsTrigger>
            </TabsList>
            
            <TabsContent value="exams" className="space-y-4 pt-4">
              <div className="flex justify-between items-center">
                <h3 className="text-lg font-medium">Prepare for your exams</h3>
                <Select value={examFilter} onValueChange={setExamFilter}>
                  <SelectTrigger className="w-[180px]">
                    <SelectValue placeholder="Filter by days" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All exams</SelectItem>
                    <SelectItem value="7">Within 7 days</SelectItem>
                    <SelectItem value="14">Within 14 days</SelectItem>
                    <SelectItem value="30">Within 30 days</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              {isLoading ? (
                <div className="space-y-4">
                  {[1, 2].map(i => (
                    <Skeleton key={i} className="h-56 w-full" />
                  ))}
                </div>
              ) : (
                <div className="space-y-4">
                  {getFilteredExams().map((exam, index) => (
                    <Card key={index}>
                      <CardContent className="pt-6">
                        <div className="flex flex-col md:flex-row">
                          <div className="md:w-2/3 pr-6">
                            <div className="flex justify-between items-start">
                              <div>
                                <h4 className="text-xl font-semibold">{exam.title}</h4>
                                <p className="text-neutral-500 mt-1">{exam.date}</p>
                              </div>
                              <span className={`text-sm px-3 py-1 rounded-full ${
                                exam.daysLeft < 3 ? 'bg-red-100 text-red-700' : 
                                exam.daysLeft < 7 ? 'bg-orange-100 text-orange-700' : 
                                'bg-green-100 text-green-700'
                              }`}>
                                {exam.daysLeft} days left
                              </span>
                            </div>

                            <div className="mt-4">
                              <div className="flex justify-between mb-1">
                                <span className="text-sm font-medium">Readiness</span>
                                <span className="text-sm">{exam.readiness}%</span>
                              </div>
                              <Progress 
                                value={exam.readiness} 
                                className="h-2 mb-6" 
                                indicatorClassName={
                                  exam.readiness < 40 ? 'bg-red-500' : 
                                  exam.readiness < 70 ? 'bg-orange-500' : 
                                  'bg-green-500'
                                }
                              />
                              
                              <h5 className="text-sm font-medium mb-2">Subject Coverage</h5>
                              <div className="space-y-2">
                                {exam.subjects.map((subject, idx) => (
                                  <div key={idx}>
                                    <div className="flex justify-between text-xs mb-1">
                                      <span>{subject.name}</span>
                                      <span>{subject.coverage}%</span>
                                    </div>
                                    <div className="w-full bg-neutral-200 rounded-full h-1.5">
                                      <div 
                                        className="h-1.5 rounded-full" 
                                        style={{ 
                                          width: `${subject.coverage}%`,
                                          backgroundColor: subject.color
                                        }}
                                      ></div>
                                    </div>
                                  </div>
                                ))}
                              </div>
                            </div>
                          </div>
                          
                          <div className="md:w-1/3 mt-6 md:mt-0">
                            <ResponsiveContainer width="100%" height={180}>
                              <PieChart>
                                <Pie
                                  data={exam.subjects}
                                  cx="50%"
                                  cy="50%"
                                  innerRadius={40}
                                  outerRadius={60}
                                  fill="#8884d8"
                                  paddingAngle={3}
                                  dataKey="coverage"
                                  nameKey="name"
                                >
                                  {exam.subjects.map((entry, idx) => (
                                    <Cell key={`cell-${idx}`} fill={entry.color || COLORS[idx % COLORS.length]} />
                                  ))}
                                </Pie>
                                <Tooltip />
                              </PieChart>
                            </ResponsiveContainer>
                            
                            <div className="flex justify-center mt-4">
                              <Button>
                                Generate Study Plan
                              </Button>
                            </div>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                  
                  {getFilteredExams().length === 0 && (
                    <div className="text-center py-12 text-neutral-500 border border-dashed border-neutral-300 rounded-lg">
                      <i className="ri-calendar-event-line text-4xl mb-2"></i>
                      <p>No upcoming exams in the selected timeframe</p>
                    </div>
                  )}
                </div>
              )}
            </TabsContent>
            
            <TabsContent value="ai" className="space-y-4 pt-4">
              <h3 className="text-lg font-medium">AI-Generated Recommendations</h3>
              
              {isLoading ? (
                <div className="space-y-4">
                  {[1, 2, 3].map(i => (
                    <Skeleton key={i} className="h-32 w-full" />
                  ))}
                </div>
              ) : (
                <div className="space-y-4">
                  {plannerData?.aiRecommendations.map((recommendation, index) => (
                    <Card key={index} className={`border-l-4 ${
                      recommendation.importance > 80 ? 'border-l-red-500' : 
                      recommendation.importance > 50 ? 'border-l-orange-500' : 
                      'border-l-green-500'
                    }`}>
                      <CardContent className="p-5">
                        <div className="flex justify-between items-start">
                          <h4 className="text-lg font-medium">{recommendation.title}</h4>
                          <span className={`text-xs px-2 py-0.5 rounded-full ${
                            recommendation.importance > 80 ? 'bg-red-100 text-red-700' : 
                            recommendation.importance > 50 ? 'bg-orange-100 text-orange-700' : 
                            'bg-green-100 text-green-700'
                          }`}>
                            {recommendation.importance > 80 ? 'High Priority' : 
                             recommendation.importance > 50 ? 'Medium Priority' : 
                             'Low Priority'}
                          </span>
                        </div>
                        <p className="mt-2 text-neutral-600">{recommendation.description}</p>
                        <div className="mt-4 flex justify-end">
                          <Button
                            variant="outline"
                            size="sm"
                            className="mr-2"
                            asChild
                          >
                            <a href={`/content/${recommendation.id}`}>
                              View Content
                            </a>
                          </Button>
                          <Button size="sm">
                            Add to Plan
                          </Button>
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                  
                  {(!plannerData?.aiRecommendations || plannerData.aiRecommendations.length === 0) && (
                    <div className="text-center py-12 text-neutral-500 border border-dashed border-neutral-300 rounded-lg">
                      <i className="ri-robot-line text-4xl mb-2"></i>
                      <p>No AI recommendations available</p>
                      <p className="text-sm mt-2">Complete more lessons to get personalized recommendations</p>
                    </div>
                  )}
                </div>
              )}
            </TabsContent>
          </Tabs>
        </div>
      </div>
    </div>
  );
};

export default Planner;
