import { useState, useEffect } from 'react';
import { useQuery } from '@tanstack/react-query';
import { useToast } from '@/hooks/use-toast';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Card, CardContent } from '@/components/ui/card';
import { Separator } from '@/components/ui/separator';
import { Skeleton } from '@/components/ui/skeleton';

interface ContentItem {
  id: number;
  title: string;
  type: 'notes' | 'videos' | 'mcqs' | 'past_papers' | 'formulas' | 'diagrams';
  content: string;
}

interface Chapter {
  id: number;
  title: string;
  description: string;
  subject: string;
  contentItems: ContentItem[];
}

const ContentViewer = ({ params }: { params: { id: string } }) => {
  const [selectedItem, setSelectedItem] = useState<ContentItem | null>(null);
  const { toast } = useToast();
  const chapterId = params.id;

  const { data: chapter, isLoading, error } = useQuery<Chapter | null>({
    queryKey: [`/api/chapters/${chapterId}`],
    enabled: true,
  });

  useEffect(() => {
    if (chapter && chapter.contentItems && chapter.contentItems.length > 0) {
      setSelectedItem(chapter.contentItems[0]);
    }
  }, [chapter]);

  useEffect(() => {
    if (chapter) {
      document.title = `${chapter.title} - EduMap AI`;
    } else {
      document.title = 'Content Viewer - EduMap AI';
    }
  }, [chapter]);

  if (error) {
    toast({
      variant: "destructive",
      title: "Error loading content",
      description: "Failed to load chapter content. Please try again later.",
    });
  }

  const renderContentByType = (item: ContentItem) => {
    switch (item.type) {
      case 'notes':
        return (
          <div className="prose max-w-none" dangerouslySetInnerHTML={{ __html: item.content }} />
        );
      case 'videos':
        return (
          <div className="aspect-w-16 aspect-h-9">
            <iframe
              src={item.content}
              frameBorder="0"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
              className="w-full h-full rounded-lg"
            ></iframe>
          </div>
        );
      case 'mcqs':
        return (
          <div className="space-y-4" dangerouslySetInnerHTML={{ __html: item.content }} />
        );
      case 'past_papers':
        return (
          <div className="prose max-w-none" dangerouslySetInnerHTML={{ __html: item.content }} />
        );
      case 'formulas':
        return (
          <div className="prose max-w-none" dangerouslySetInnerHTML={{ __html: item.content }} />
        );
      case 'diagrams':
        return (
          <div className="prose max-w-none" dangerouslySetInnerHTML={{ __html: item.content }} />
        );
      default:
        return <p>Content type not supported</p>;
    }
  };

  return (
    <div className="container mx-auto px-4 sm:px-6 lg:px-8 pt-24 pb-16">
      {isLoading ? (
        <div className="space-y-4">
          <Skeleton className="h-8 w-3/4 max-w-2xl" />
          <Skeleton className="h-4 w-full max-w-3xl" />
          <div className="mt-8 grid grid-cols-1 md:grid-cols-4 gap-6">
            <div className="md:col-span-1">
              <Skeleton className="h-10 w-full" />
              <div className="mt-4 space-y-2">
                {[1, 2, 3, 4, 5].map(i => (
                  <Skeleton key={i} className="h-8 w-full" />
                ))}
              </div>
            </div>
            <div className="md:col-span-3">
              <Skeleton className="h-64 w-full rounded-lg" />
              <div className="mt-4 space-y-2">
                <Skeleton className="h-4 w-full" />
                <Skeleton className="h-4 w-full" />
                <Skeleton className="h-4 w-3/4" />
              </div>
            </div>
          </div>
        </div>
      ) : chapter ? (
        <>
          <div className="mb-8">
            <h1 className="text-3xl font-bold font-poppins">{chapter.title}</h1>
            <p className="text-neutral-600 mt-2 max-w-3xl">
              {chapter.description}
            </p>
            <div className="flex items-center mt-4">
              <span className="text-sm bg-primary-50 text-primary px-3 py-1 rounded-full">
                {chapter.subject}
              </span>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            {/* Content Navigation */}
            <div className="md:col-span-1">
              <Card>
                <CardContent className="p-4">
                  <h3 className="font-medium text-lg mb-4">Content</h3>
                  <Tabs defaultValue="all" className="mb-4">
                    <TabsList className="grid grid-cols-2">
                      <TabsTrigger value="all">All</TabsTrigger>
                      <TabsTrigger value="by-type">By Type</TabsTrigger>
                    </TabsList>
                    <TabsContent value="all">
                      <ul className="space-y-1 mt-4">
                        {chapter.contentItems.map(item => (
                          <li key={item.id}>
                            <button
                              className={`flex items-center py-2 px-3 text-left w-full rounded-lg ${
                                selectedItem?.id === item.id
                                  ? 'bg-primary-50 text-primary font-medium'
                                  : 'text-neutral-700 hover:bg-neutral-100'
                              }`}
                              onClick={() => setSelectedItem(item)}
                            >
                              <i className={`ri-file-text-line mr-2`}></i>
                              {item.title}
                            </button>
                          </li>
                        ))}
                      </ul>
                    </TabsContent>
                    <TabsContent value="by-type">
                      <div className="space-y-4 mt-4">
                        <div>
                          <h4 className="text-sm font-medium text-neutral-700 mb-2">Notes</h4>
                          <ul className="space-y-1">
                            {chapter.contentItems
                              .filter(item => item.type === 'notes')
                              .map(item => (
                                <li key={item.id}>
                                  <button
                                    className={`flex items-center py-2 px-3 text-left w-full rounded-lg ${
                                      selectedItem?.id === item.id
                                        ? 'bg-primary-50 text-primary font-medium'
                                        : 'text-neutral-700 hover:bg-neutral-100'
                                    }`}
                                    onClick={() => setSelectedItem(item)}
                                  >
                                    <i className="ri-file-text-line mr-2"></i>
                                    {item.title}
                                  </button>
                                </li>
                              ))}
                          </ul>
                        </div>
                        <Separator />
                        <div>
                          <h4 className="text-sm font-medium text-neutral-700 mb-2">Videos</h4>
                          <ul className="space-y-1">
                            {chapter.contentItems
                              .filter(item => item.type === 'videos')
                              .map(item => (
                                <li key={item.id}>
                                  <button
                                    className={`flex items-center py-2 px-3 text-left w-full rounded-lg ${
                                      selectedItem?.id === item.id
                                        ? 'bg-primary-50 text-primary font-medium'
                                        : 'text-neutral-700 hover:bg-neutral-100'
                                    }`}
                                    onClick={() => setSelectedItem(item)}
                                  >
                                    <i className="ri-video-line mr-2"></i>
                                    {item.title}
                                  </button>
                                </li>
                              ))}
                          </ul>
                        </div>
                        {/* Other content types would follow the same pattern */}
                      </div>
                    </TabsContent>
                  </Tabs>
                </CardContent>
              </Card>
            </div>

            {/* Content Display */}
            <div className="md:col-span-3">
              <Card>
                <CardContent className="p-6">
                  {selectedItem ? (
                    <>
                      <div className="flex justify-between items-center mb-4">
                        <h2 className="text-xl font-semibold">{selectedItem.title}</h2>
                        <span className="bg-neutral-100 text-neutral-700 px-3 py-1 rounded-full text-xs font-medium capitalize">
                          {selectedItem.type.replace('_', ' ')}
                        </span>
                      </div>
                      <Separator className="mb-6" />
                      <div className="content-display">
                        {renderContentByType(selectedItem)}
                      </div>
                      <div className="mt-6 flex justify-between items-center pt-4 border-t border-neutral-200">
                        <button className="text-neutral-600 hover:text-primary flex items-center">
                          <i className="ri-arrow-left-line mr-1"></i>
                          Previous
                        </button>
                        <div className="flex space-x-2">
                          <button className="p-2 text-primary hover:bg-primary-50 rounded-full">
                            <i className="ri-bookmark-line"></i>
                          </button>
                          <button className="p-2 text-primary hover:bg-primary-50 rounded-full">
                            <i className="ri-download-line"></i>
                          </button>
                          <button className="p-2 text-primary hover:bg-primary-50 rounded-full">
                            <i className="ri-share-line"></i>
                          </button>
                        </div>
                        <button className="text-neutral-600 hover:text-primary flex items-center">
                          Next
                          <i className="ri-arrow-right-line ml-1"></i>
                        </button>
                      </div>
                    </>
                  ) : (
                    <div className="text-center py-12">
                      <i className="ri-file-unknown-line text-4xl text-neutral-400"></i>
                      <p className="mt-4 text-neutral-600">Select a content item to view</p>
                    </div>
                  )}
                </CardContent>
              </Card>
            </div>
          </div>
        </>
      ) : (
        <div className="text-center py-16">
          <i className="ri-error-warning-line text-5xl text-neutral-400"></i>
          <h2 className="mt-4 text-2xl font-semibold">Chapter Not Found</h2>
          <p className="mt-2 text-neutral-600">The chapter you're looking for doesn't exist or has been removed</p>
          <a href="/browse" className="inline-block mt-6 px-4 py-2 bg-primary text-white rounded-lg">
            Browse All Content
          </a>
        </div>
      )}
    </div>
  );
};

export default ContentViewer;
