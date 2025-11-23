'use client';

import { useGetBlogsInfinite } from '@/app/server-action/api/post/blog';
import { Blog } from '@/app/server-action/api/post/blog.type';
import Link from 'next/link';
import { useEffect, useRef } from 'react';

export default function Home() {
  const { data, fetchNextPage, hasNextPage, isFetchingNextPage, isLoading } =
    useGetBlogsInfinite();

  // Observer target for infinite scroll
  const observerTarget = useRef<HTMLDivElement>(null);

  // Intersection Observer for infinite scroll
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting && hasNextPage && !isFetchingNextPage) {
          fetchNextPage();
        }
      },
      { threshold: 0.1 }
    );

    const currentTarget = observerTarget.current;
    if (currentTarget) {
      observer.observe(currentTarget);
    }

    return () => {
      if (currentTarget) {
        observer.unobserve(currentTarget);
      }
    };
  }, [fetchNextPage, hasNextPage, isFetchingNextPage]);

  // Flatten all pages into a single array
  const blogPosts = data?.pages.flatMap((page) => page.data) || [];

  return (
    <div className="min-h-screen bg-white">
      {/* Navigation Bar */}

      {/* Blue Banner */}
      <div className="bg-blue-600 text-white py-4">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <p>
            Learn to code —{' '}
            <Link href="/" className="underline hover:no-underline">
              free 3,000-hour curriculum
            </Link>
          </p>
        </div>
      </div>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 py-16">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12">
          {/* Sidebar - Cheat Sheet */}
          <div className="md:col-span-1 flex flex-col items-center">
            <div className="border-4 border-black rounded-lg p-8 mb-8 bg-white">
              <div className="text-6xl font-bold mb-4">M↓</div>
              <p className="text-center font-bold text-lg">cheat sheet</p>
            </div>
            <div className="text-center text-sm text-gray-600">
              <p>Technical Blogging</p>
            </div>
          </div>

          {/* Blog Posts */}
          <div className="md:col-span-3 space-y-12">
            {isLoading ? (
              <div className="text-center py-12">
                <p className="text-gray-500 text-lg">Loading articles...</p>
              </div>
            ) : blogPosts.length === 0 ? (
              <div className="text-center py-12">
                <p className="text-gray-500 text-lg">No articles found</p>
              </div>
            ) : (
              <>
                {blogPosts.map((post: Blog) => (
                  <Link
                    href={`/blog/${post.id}`}
                    key={post.id}
                    className="pb-12 border-b border-gray-200 last:border-b-0 hover:shadow-lg transition-shadow cursor-pointer"
                    // onClick={() => router.push(`/blog/${post.id}`)}
                  >
                    <div className="flex gap-4">
                      <div className="flex-1">
                        <p className="text-sm text-gray-500 font-semibold mb-2">
                          {post.tag}
                        </p>
                        <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-6 leading-tight">
                          {post.title}
                        </h2>
                        <div className="flex items-center gap-4 text-sm">
                          <div className="flex items-center gap-2">
                            {/* <span className="text-2xl">{post.avatar}</span> */}
                            <span className="text-gray-600 font-semibold">
                              {post.author}
                            </span>
                          </div>
                          <span className="text-gray-500">{post.date}</span>
                        </div>
                      </div>
                    </div>
                  </Link>
                ))}

                {/* Observer target for infinite scroll */}
                <div
                  ref={observerTarget}
                  className="h-10 flex items-center justify-center"
                >
                  {isFetchingNextPage && (
                    <p className="text-gray-500 text-sm">
                      Loading more articles...
                    </p>
                  )}
                  {!hasNextPage && blogPosts.length > 0 && (
                    <p className="text-gray-500 text-sm">
                      No more articles to load
                    </p>
                  )}
                </div>
              </>
            )}
          </div>
        </div>
      </main>
    </div>
  );
}
