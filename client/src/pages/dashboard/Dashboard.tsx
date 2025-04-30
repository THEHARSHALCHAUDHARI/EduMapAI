import { useEffect } from 'react';
import { useQuery } from '@tanstack/react-query';
import { useAuth } from '@/hooks/useAuth';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Skeleton } from '@/components/ui/skeleton';
import { PieChart, Pie, Cell, ResponsiveContainer, BarChart, Bar, XAxis, YAxis, Tooltip, Legend } from 'recharts';

interface UserDashboardData {
  completionRate: number;
  recommendedTopics: {
    id: number;
    title: string;
    subject: string;
    reason: string;
  }[];
  upcomingExams: {
    id: number;
    title: string;
    date: string;
    daysLeft: number;
    preparedness: number;
  }[];
  subjectProgress: {
    subject: string;
    progress: number;
    color: string;
  }[];
  learningStats: {
    category: string;
    minutes: number;
  }[];
}

const Dashboard = () => {
  const { user } = useAuth();
  
  const { data, isLoading } = useQuery({
    queryKey: ['/api/dashboard'],
    enabled: true,
  });

  const dashboardData: UserDashboardData = data;

  useEffect(() => {
    document.title = 'My Dashboard - EduMap AI';
  }, []);

  const COLORS = ['#4C6FFF', '#FF7A59', '#28C76F', '#FF9F43', '#EA5455'];

  return (
    <div className="container mx-auto px-4 sm:px-6 lg:px-8 pt-24 pb-16">
      <div className="mb-8">
        <h1 className="text-3xl font-bold font-poppins">My Learning Dashboard</h1>
        <p className="text-neutral-600 mt-2">
          Welcome back{user ? `, ${user.username}` : ''}! Here's your personalized learning overview
        </p>
      </div>

      {/* Progress Overview */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-lg">Overall Progress</CardTitle>
          </CardHeader>
          <CardContent>
            {isLoading ? (
              <Skeleton className="h-20 w-full" />
            ) : (
              <>
                <div className="flex justify-between mb-2">
                  <span className="text-neutral-700 text-sm">Syllabus Completion</span>
                  <span className="text-primary font-medium text-lg">{dashboardData?.completionRate || 0}%</span>
                </div>
                <Progress value={dashboardData?.completionRate || 0} className="h-2" />
                <p className="text-xs text-neutral-500 mt-2">
                  {dashboardData?.completionRate < 30 
                    ? "You're just getting started! Keep going."
                    : dashboardData?.completionRate < 70 
                    ? "Good progress! You're on the right track."
                    : "Excellent! You're almost there."}
                </p>
              </>
            )}
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-lg">Daily Study Goal</CardTitle>
          </CardHeader>
          <CardContent>
            {isLoading ? (
              <Skeleton className="h-20 w-full" />
            ) : (
              <>
                <div className="flex justify-between mb-2">
                  <span className="text-neutral-700 text-sm">Today's Progress</span>
                  <span className="text-primary font-medium">75 min / 120 min</span>
                </div>
                <Progress value={62.5} className="h-2" />
                <p className="text-xs text-neutral-500 mt-2">
                  45 more minutes to reach your daily goal
                </p>
              </>
            )}
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-lg">Weekly Streak</CardTitle>
          </CardHeader>
          <CardContent>
            {isLoading ? (
              <Skeleton className="h-20 w-full" />
            ) : (
              <div className="grid grid-cols-7 gap-1 text-center">
                {['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'].map((day, i) => (
                  <div key={day} className="flex flex-col items-center">
                    <div className={`w-8 h-8 rounded-full flex items-center justify-center mb-1 text-xs ${
                      i < 4 ? 'bg-primary text-white' : 'bg-neutral-100 text-neutral-400'
                    }`}>
                      <i className={`ri-check-line ${i < 4 ? '' : 'opacity-50'}`}></i>
                    </div>
                    <span className="text-xs text-neutral-600">{day}</span>
                  </div>
                ))}
              </div>
            )}
          </CardContent>
        </Card>
      </div>

      {/* Main Dashboard Content */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* Left Column */}
        <div className="md:col-span-2 space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Subject Progress</CardTitle>
            </CardHeader>
            <CardContent>
              {isLoading ? (
                <div className="space-y-4">
                  {[1, 2, 3, 4].map(i => (
                    <Skeleton key={i} className="h-8 w-full" />
                  ))}
                </div>
              ) : (
                <Tabs defaultValue="chart" className="w-full">
                  <TabsList className="grid w-full grid-cols-2">
                    <TabsTrigger value="chart">Chart</TabsTrigger>
                    <TabsTrigger value="list">List</TabsTrigger>
                  </TabsList>
                  <TabsContent value="chart" className="pt-4">
                    <ResponsiveContainer width="100%" height={300}>
                      <PieChart>
                        <Pie
                          data={dashboardData?.subjectProgress}
                          cx="50%"
                          cy="50%"
                          labelLine={false}
                          outerRadius={100}
                          fill="#8884d8"
                          dataKey="progress"
                          nameKey="subject"
                          label={({ subject, progress }) => `${subject}: ${progress}%`}
                        >
                          {dashboardData?.subjectProgress.map((entry, index) => (
                            <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                          ))}
                        </Pie>
                        <Tooltip />
                        <Legend />
                      </PieChart>
                    </ResponsiveContainer>
                  </TabsContent>
                  <TabsContent value="list" className="pt-4">
                    <div className="space-y-4">
                      {dashboardData?.subjectProgress.map((subject, index) => (
                        <div key={index}>
                          <div className="flex justify-between mb-1">
                            <span className="text-sm font-medium">{subject.subject}</span>
                            <span className="text-sm text-neutral-600">{subject.progress}%</span>
                          </div>
                          <Progress 
                            value={subject.progress} 
                            className="h-2"
                            style={{ backgroundColor: `${subject.color}20` }}
                            indicatorClassName={`bg-[${subject.color}]`}
                          />
                        </div>
                      ))}
                    </div>
                  </TabsContent>
                </Tabs>
              )}
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Learning Activity</CardTitle>
            </CardHeader>
            <CardContent>
              {isLoading ? (
                <Skeleton className="h-72 w-full" />
              ) : (
                <ResponsiveContainer width="100%" height={300}>
                  <BarChart
                    data={dashboardData?.learningStats}
                    margin={{
                      top: 20,
                      right: 30,
                      left: 20,
                      bottom: 5,
                    }}
                  >
                    <XAxis dataKey="category" />
                    <YAxis />
                    <Tooltip />
                    <Legend />
                    <Bar dataKey="minutes" name="Minutes Spent" fill="#4C6FFF" />
                  </BarChart>
                </ResponsiveContainer>
              )}
            </CardContent>
          </Card>
        </div>

        {/* Right Column */}
        <div className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Recommended Topics</CardTitle>
            </CardHeader>
            <CardContent>
              {isLoading ? (
                <div className="space-y-4">
                  {[1, 2, 3].map(i => (
                    <Skeleton key={i} className="h-16 w-full" />
                  ))}
                </div>
              ) : (
                <div className="space-y-4">
                  {dashboardData?.recommendedTopics.map((topic, index) => (
                    <div key={index} className="border border-neutral-200 rounded-lg p-3 hover:border-primary hover:shadow-sm transition-all">
                      <a href={`/content/${topic.id}`} className="block">
                        <h4 className="font-medium text-neutral-900 hover:text-primary truncate">
                          {topic.title}
                        </h4>
                        <p className="text-xs text-neutral-500 mt-1">{topic.subject}</p>
                        <p className="text-sm text-neutral-600 mt-2 line-clamp-2">
                          <span className="text-xs font-medium bg-primary-50 text-primary px-1.5 py-0.5 rounded mr-1">
                            AI Recommendation
                          </span>
                          {topic.reason}
                        </p>
                      </a>
                    </div>
                  ))}
                </div>
              )}
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Upcoming Exams</CardTitle>
            </CardHeader>
            <CardContent>
              {isLoading ? (
                <div className="space-y-4">
                  {[1, 2].map(i => (
                    <Skeleton key={i} className="h-20 w-full" />
                  ))}
                </div>
              ) : (
                <div className="space-y-4">
                  {dashboardData?.upcomingExams.map((exam, index) => (
                    <div key={index} className="border border-neutral-200 rounded-lg p-3">
                      <div className="flex justify-between">
                        <h4 className="font-medium text-neutral-900">{exam.title}</h4>
                        <span className={`text-xs px-2 py-1 rounded-full ${
                          exam.daysLeft < 3 ? 'bg-red-100 text-red-700' : 
                          exam.daysLeft < 7 ? 'bg-orange-100 text-orange-700' : 
                          'bg-green-100 text-green-700'
                        }`}>
                          {exam.daysLeft} days left
                        </span>
                      </div>
                      <p className="text-sm text-neutral-600 mt-1">{exam.date}</p>
                      <div className="mt-2">
                        <div className="flex justify-between mb-1">
                          <span className="text-xs text-neutral-500">Preparedness</span>
                          <span className="text-xs text-neutral-700">{exam.preparedness}%</span>
                        </div>
                        <Progress value={exam.preparedness} className="h-1.5" />
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
