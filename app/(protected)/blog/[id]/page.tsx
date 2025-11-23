'use client';

import Link from 'next/link';
import { useState, useEffect } from 'react';
import { useParams } from 'next/navigation';
import { useGetBlogById } from '@/app/server-action/api/post/blog';

interface Blog {
  id: string;
  title: string;
  tag: string;
  content: string;
  excerpt: string;
  author: string;
  date: string;
  views: number;
  userId?: number;
}

export default function BlogViewPage() {
  const params = useParams();
  const blogId = params.id as string;

  const { data: blog, isLoading: loading } = useGetBlogById(blogId);

  if (loading) {
    return (
      <div className="min-h-screen bg-white">
        <nav className="bg-gray-900 text-white sticky top-0 z-50">
          <div className="max-w-7xl mx-auto px-4 py-4 flex items-center justify-between">
            <Link href="/" className="text-xl font-bold">
              freeCodeCamp
            </Link>
          </div>
        </nav>
        <div className="max-w-3xl mx-auto px-4 py-12 text-center">
          <p className="text-gray-600">Loading blog...</p>
        </div>
      </div>
    );
  }

  if (!blog) {
    return (
      <div className="min-h-screen bg-white">
        <div className="max-w-3xl mx-auto px-4 py-12 text-center">
          <p className="text-gray-600 text-lg mb-4">Blog not found</p>
          <Link
            href="/blog"
            className="text-blue-600 hover:text-blue-700 font-semibold"
          >
            ← Back to Blogs
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-white">
      {/* Blog Content */}
      <main className="max-w-3xl mx-auto px-4 py-12">
        {/* Blog Meta */}
        <div className="mb-8">
          <p className="text-sm text-gray-500 font-semibold mb-3">{blog.tag}</p>
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6 leading-tight text-balance">
            {blog.title}
          </h1>

          {/* Author and Date */}
          <div className="flex flex-col md:flex-row md:items-center gap-4 pb-6 border-b border-gray-200">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-full bg-gradient-to-br from-blue-500 to-purple-500 flex items-center justify-center text-white font-bold">
                {blog.author.charAt(0)}
              </div>
              <div>
                <p className="font-semibold text-gray-900">{blog.author}</p>
                <p className="text-sm text-gray-500">{blog.date}</p>
              </div>
            </div>
            <div className="md:ml-auto text-sm text-gray-500">
              <span>{blog.views} views</span>
            </div>
          </div>
        </div>

        {/* Blog Excerpt */}
        <div className="mb-8 p-4 bg-blue-50 border-l-4 border-blue-600 rounded">
          <p className="text-lg text-gray-700 italic">{blog.excerpt}</p>
        </div>

        {/* Blog Content - Rich HTML */}
        <article className="prose prose-lg max-w-none">
          <div
            className="text-gray-800 leading-relaxed space-y-6 ProseMirror"
            dangerouslySetInnerHTML={{
              __html: blog.content,
            }}
          />
        </article>
      </main>

      {/* Footer */}
      <footer className="bg-gray-900 text-white mt-16">
        <div className="max-w-7xl mx-auto px-4 py-8 text-center text-gray-400">
          <p>&copy; 2025 Blog. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
}
