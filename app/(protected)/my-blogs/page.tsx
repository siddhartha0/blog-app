'use client';

import { useState } from 'react';
import BlogList from './components/blog-list.component';
import CreateBlogModal from './components/create-blog-modal.component';
import { useOutsideClick } from '@/app/hooks/useOutsideClick';
import {
  useCreateBlog,
  useDeleteBlog,
  useGetBlogs,
  useUpdateBlog,
} from '@/app/server-action/api/post/blog';
import { useAuth } from '@/app/hooks/useAuth';
import { buildQueryParams } from '@/app/hooks/useBuildParams';
import { Blog } from '@/app/server-action/api/post/blog.type';

export default function MyBlogPage() {
  const { data: userData } = useAuth();

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingBlog, setEditingBlog] = useState<Blog | null>(null);
  const [searchQuery, setSearchQuery] = useState('');

  const queryParams = buildQueryParams({
    userId: userData?.user?.id,
    search: searchQuery,
  });
  const { data: blogData } = useGetBlogs(queryParams);

  const modalRef = useOutsideClick(() => setIsModalOpen(false));

  const { mutateAsync: handleCreateBlog } = useCreateBlog();

  const { mutateAsync: handleUpdateBlog } = useUpdateBlog();

  const { mutateAsync: deleteBlog } = useDeleteBlog();

  const handleAddBlog = async (
    newBlog: Omit<Blog, 'id' | 'date' | 'views'>
  ) => {
    if (editingBlog) {
      setEditingBlog(null);
      await handleUpdateBlog({
        _id: editingBlog.id,
        entityData: newBlog,
      });
    } else {
      const blog: Blog = {
        ...newBlog,
        id: Date.now().toString(),
        userId: userData?.user.id,
        date: new Date()
          .toLocaleDateString('en-US', {
            year: 'numeric',
            month: 'long',
            day: 'numeric',
          })
          .toUpperCase(),
        views: 0,
      };
      await handleCreateBlog(blog);
    }
    setIsModalOpen(false);
  };

  const handleEditBlog = (blog: Blog) => {
    setEditingBlog(blog);
    setIsModalOpen(true);
  };

  const handleDeleteBlog = async (id: string) => {
    if (window.confirm('Are you sure you want to delete this blog?')) {
      await deleteBlog(id);
      // setBlogs(blogs.filter((blog) => blog.id !== id));
    }
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
    setEditingBlog(null);
  };

  return (
    <div className="min-h-screen bg-white">
      {/* Blue Banner */}
      <div className="bg-blue-600 text-white py-4">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <p>Manage Your Blogs — Create, Edit & Share Your Content</p>
        </div>
      </div>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 py-12">
        {/* Header Section */}
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-6 mb-12">
          <div>
            <h1 className="text-4xl font-bold text-gray-900 mb-2">My Blogs</h1>
            <p className="text-gray-600">
              Create and manage your blog posts with our rich editor
            </p>
          </div>
          <button
            onClick={() => setIsModalOpen(true)}
            className="bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 px-6 rounded-lg transition-all duration-300 w-full md:w-auto"
          >
            ✓ Create New Blog
          </button>
        </div>

        {/* Search Bar */}
        <div className="mb-8 flex items-center bg-gray-100 rounded-lg px-4 py-3 border border-gray-300">
          <span className="text-gray-500 mr-3">🔍</span>
          <input
            type="text"
            placeholder="Search by title or tag..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="flex-1 bg-transparent outline-none text-gray-900"
          />
        </div>

        {/* Blog List or Empty State */}
        {blogData?.data?.length > 0 ? (
          <BlogList
            blogs={(blogData as any)?.data as unknown as Blog[]}
            onEdit={handleEditBlog}
            onDelete={handleDeleteBlog}
          />
        ) : (
          <div className="text-center py-12 bg-gray-50 rounded-lg border border-gray-200">
            <p className="text-gray-600 text-lg mb-4">No blogs found</p>
            <p className="text-gray-500 mb-6">
              {searchQuery
                ? 'Try a different search'
                : 'Create your first blog to get started'}
            </p>
            {!searchQuery && (
              <button
                onClick={() => setIsModalOpen(true)}
                className="bg-blue-600 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded-lg transition-all duration-300"
              >
                Create Your First Blog
              </button>
            )}
          </div>
        )}
      </main>

      {isModalOpen && (
        <CreateBlogModal
          blog={editingBlog}
          onSave={handleAddBlog}
          ref={modalRef}
          onClose={handleCloseModal}
        />
      )}
    </div>
  );
}
