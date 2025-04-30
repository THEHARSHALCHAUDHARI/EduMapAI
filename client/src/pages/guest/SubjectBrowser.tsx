import { useState, useEffect } from 'react';
import { useLocation } from 'wouter';
import { useQuery } from '@tanstack/react-query';
import { Card, CardContent } from '@/components/ui/card';
import { Separator } from '@/components/ui/separator';
import { Skeleton } from '@/components/ui/skeleton';
import { useToast } from '@/hooks/use-toast';

interface Subject {
  id: number;
  name: string;
  description: string;
  chapters: Chapter[];
}

interface Chapter {
  id: number;
  name: string;
  description: string;
}

const SubjectBrowser = () => {
  const [searchParams] = useLocation();
  const { toast } = useToast();
  const [selectedSubject, setSelectedSubject] = useState<Subject | null>(null);
  
  // Parse URL query parameters
  const query = new URLSearchParams(searchParams);
  const boardParam = query.get('board');
  const mediumParam = query.get('medium');
  const standardParam = query.get('standard');
  const yearParam = query.get('year');
  const subjectParam = query.get('subject');

  const { data: subjects, isLoading, error } = useQuery({
    queryKey: ['/api/subjects', boardParam, mediumParam, standardParam, yearParam, subjectParam],
    enabled: true,
  });

  useEffect(() => {
    if (subjects && subjects.length > 0) {
      setSelectedSubject(subjects[0]);
    }
  }, [subjects]);

  useEffect(() => {
    document.title = 'Browse Educational Content - EduMap AI';
  }, []);

  if (error) {
    toast({
      variant: "destructive",
      title: "Error loading subjects",
      description: "Failed to load subject data. Please try again later.",
    });
  }

  return (
    <div className="container mx-auto px-4 sm:px-6 lg:px-8 pt-24 pb-16">
      <div className="mb-8">
        <h1 className="text-3xl font-bold font-poppins">Educational Content</h1>
        <p className="text-neutral-600 mt-2">
          Browse through our comprehensive collection of learning materials
        </p>
      </div>

      {/* Filters Summary */}
      <div className="bg-white rounded-lg shadow-sm border border-neutral-200 p-4 mb-8">
        <div className="flex flex-wrap gap-2">
          {boardParam && (
            <span className="bg-primary-50 text-primary px-3 py-1 rounded-full text-sm">
              Board: {boardParam.toUpperCase()}
            </span>
          )}
          {mediumParam && (
            <span className="bg-primary-50 text-primary px-3 py-1 rounded-full text-sm">
              Medium: {mediumParam.charAt(0).toUpperCase() + mediumParam.slice(1)}
            </span>
          )}
          {standardParam && (
            <span className="bg-primary-50 text-primary px-3 py-1 rounded-full text-sm">
              Standard: {standardParam.replace(/-/g, ' ').replace(/\b\w/g, l => l.toUpperCase())}
            </span>
          )}
          {yearParam && (
            <span className="bg-primary-50 text-primary px-3 py-1 rounded-full text-sm">
              Year: {yearParam.replace(/-/g, ' ').replace(/\b\w/g, l => l.toUpperCase())}
            </span>
          )}
          {subjectParam && (
            <span className="bg-primary-50 text-primary px-3 py-1 rounded-full text-sm">
              Subject: {subjectParam.charAt(0).toUpperCase() + subjectParam.slice(1)}
            </span>
          )}
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
        {/* Subject List Sidebar */}
        <div className="md:col-span-3">
          <Card>
            <CardContent className="p-4">
              <h2 className="text-lg font-semibold mb-4">Subjects</h2>
              {isLoading ? (
                <div className="space-y-2">
                  {[1, 2, 3, 4].map(i => (
                    <Skeleton key={i} className="h-10 w-full" />
                  ))}
                </div>
              ) : subjects && subjects.length > 0 ? (
                <div className="space-y-1">
                  {subjects.map((subject: Subject) => (
                    <button
                      key={subject.id}
                      className={`w-full text-left px-3 py-2 rounded-lg transition-colors ${
                        selectedSubject?.id === subject.id
                          ? 'bg-primary text-white'
                          : 'hover:bg-neutral-100'
                      }`}
                      onClick={() => setSelectedSubject(subject)}
                    >
                      {subject.name}
                    </button>
                  ))}
                </div>
              ) : (
                <p className="text-neutral-500 text-sm">No subjects found for the selected criteria</p>
              )}
            </CardContent>
          </Card>
        </div>

        {/* Chapter List */}
        <div className="md:col-span-9">
          <Card>
            <CardContent className="p-6">
              {isLoading ? (
                <div className="space-y-4">
                  <Skeleton className="h-8 w-3/4" />
                  <Skeleton className="h-4 w-full" />
                  <Skeleton className="h-4 w-full" />
                  <Separator className="my-6" />
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {[1, 2, 3, 4, 5, 6].map(i => (
                      <Skeleton key={i} className="h-32 w-full" />
                    ))}
                  </div>
                </div>
              ) : selectedSubject ? (
                <>
                  <div>
                    <h2 className="text-2xl font-semibold font-poppins">{selectedSubject.name}</h2>
                    <p className="text-neutral-600 mt-2">{selectedSubject.description}</p>
                  </div>
                  <Separator className="my-6" />
                  <div>
                    <h3 className="text-lg font-medium mb-4">Chapters</h3>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      {selectedSubject.chapters.map(chapter => (
                        <a
                          key={chapter.id}
                          href={`/content/${chapter.id}`}
                          className="block group"
                        >
                          <div className="border border-neutral-200 rounded-lg p-4 hover:border-primary hover:shadow-sm transition-all">
                            <h4 className="font-medium text-neutral-900 group-hover:text-primary">
                              {chapter.name}
                            </h4>
                            <p className="mt-2 text-sm text-neutral-600">
                              {chapter.description}
                            </p>
                            <div className="mt-3 flex justify-between items-center">
                              <span className="text-xs text-neutral-500">5 content items</span>
                              <span className="text-primary text-sm font-medium group-hover:translate-x-0.5 transition-transform">
                                View Chapter
                                <i className="ri-arrow-right-line ml-1 inline-block"></i>
                              </span>
                            </div>
                          </div>
                        </a>
                      ))}
                    </div>
                  </div>
                </>
              ) : (
                <div className="text-center py-8">
                  <i className="ri-search-line text-4xl text-neutral-400"></i>
                  <p className="mt-4 text-neutral-600">
                    Select a subject to view chapters or use the filters to find specific content
                  </p>
                </div>
              )}
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
};

export default SubjectBrowser;
