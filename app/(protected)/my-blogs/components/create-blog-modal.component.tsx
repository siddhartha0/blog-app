'use client';

import { forwardRef, useState } from 'react';
import type React from 'react';
import RichTextEditor from '@/app/components/RichTextEditor';

interface Blog {
  id: string;
  title: string;
  tag: string;
  content: string;
  excerpt: string;
  author: string;
  date: string;
  views: number;
}

interface CreateBlogModalProps {
  blog: Blog | null;
  onSave: (blog: Omit<Blog, 'id' | 'date' | 'views'>) => void;
  onClose: () => void;
}

const CreateBlogModal = forwardRef<HTMLDivElement, CreateBlogModalProps>(
  ({ blog, onSave, onClose }, ref) => {
    const [formData, setFormData] = useState({
      title: blog?.title || '',
      tag: blog?.tag || '#JAVASCRIPT',
      content: blog?.content || '',
      excerpt: blog?.excerpt || '',
      author: blog?.author || 'KEALAN PARR',
    });

    const [errors, setErrors] = useState({
      title: '',
      tag: '',
      content: '',
      excerpt: '',
    });

    const validateForm = () => {
      const newErrors = { title: '', tag: '', content: '', excerpt: '' };
      let isValid = true;

      if (formData.title.trim().length < 5) {
        newErrors.title = 'Title must be at least 5 characters';
        isValid = false;
      }

      if (formData.tag.trim().length < 2) {
        newErrors.tag = 'Tag is required';
        isValid = false;
      }

      // Strip HTML tags to check actual content length
      const textContent = formData.content.replace(/<[^>]*>/g, '').trim();
      if (textContent.length < 10) {
        newErrors.content = 'Content must be at least 10 characters';
        isValid = false;
      }

      if (formData.excerpt.trim().length < 5) {
        newErrors.excerpt = 'Excerpt must be at least 5 characters';
        isValid = false;
      }

      setErrors(newErrors);
      return isValid;
    };

    const handleSubmit = (e: React.FormEvent) => {
      e.preventDefault();
      if (validateForm()) {
        onSave(formData);
      }
    };

    return (
      <div className="fixed inset-0 bg-black bg-opacity-50 z-50 flex items-center justify-center p-4 overflow-y-auto">
        <div
          ref={ref}
          className="bg-white rounded-lg shadow-xl w-full max-w-2xl my-8"
        >
          {/* Modal Header */}
          <div className="flex items-center justify-between p-6 border-b border-gray-200">
            <h2 className="text-2xl font-bold text-gray-900">
              {blog ? 'Edit Blog' : 'Create New Blog'}
            </h2>
            <button
              onClick={onClose}
              className="text-gray-500 hover:text-gray-700 transition text-2xl w-8 h-8 flex items-center justify-center"
            >
              ×
            </button>
          </div>

          <form
            onSubmit={handleSubmit}
            className="p-6 space-y-6 max-h-[80vh] overflow-y-auto"
          >
            {/* Title Input */}
            <div className="space-y-2">
              <label className="block text-sm font-semibold text-gray-700">
                Blog Title
              </label>
              <input
                type="text"
                value={formData.title}
                onChange={(e) =>
                  setFormData({ ...formData, title: e.target.value })
                }
                placeholder="Enter blog title"
                className={`w-full px-4 py-3 border rounded-lg transition-all duration-300 ${
                  errors.title
                    ? 'border-red-500 bg-red-50 focus:outline-none focus:ring-2 focus:ring-red-200'
                    : 'border-gray-300 focus:border-blue-500 focus:ring-2 focus:ring-blue-100'
                }`}
              />
              {errors.title && (
                <p className="text-sm text-red-600">{errors.title}</p>
              )}
            </div>

            {/* Tag and Author Row */}
            <div className="grid grid-cols-2 gap-4">
              {/* Tag Input */}
              <div className="space-y-2">
                <label className="block text-sm font-semibold text-gray-700">
                  Tag
                </label>
                <input
                  type="text"
                  value={formData.tag}
                  onChange={(e) =>
                    setFormData({ ...formData, tag: e.target.value })
                  }
                  placeholder="#JAVASCRIPT"
                  className={`w-full px-4 py-3 border rounded-lg transition-all duration-300 ${
                    errors.tag
                      ? 'border-red-500 bg-red-50 focus:outline-none focus:ring-2 focus:ring-red-200'
                      : 'border-gray-300 focus:border-blue-500 focus:ring-2 focus:ring-blue-100'
                  }`}
                />
                {errors.tag && (
                  <p className="text-sm text-red-600">{errors.tag}</p>
                )}
              </div>

              {/* Author Input */}
              <div className="space-y-2">
                <label className="block text-sm font-semibold text-gray-700">
                  Author
                </label>
                <input
                  type="text"
                  value={formData.author}
                  onChange={(e) =>
                    setFormData({ ...formData, author: e.target.value })
                  }
                  placeholder="Your name"
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:border-blue-500 focus:ring-2 focus:ring-blue-100 transition-all duration-300"
                />
              </div>
            </div>

            {/* Excerpt Input */}
            <div className="space-y-2">
              <label className="block text-sm font-semibold text-gray-700">
                Excerpt
              </label>
              <textarea
                value={formData.excerpt}
                onChange={(e) =>
                  setFormData({ ...formData, excerpt: e.target.value })
                }
                placeholder="Brief summary of your blog"
                rows={2}
                className={`w-full px-4 py-3 border rounded-lg transition-all duration-300 resize-none ${
                  errors.excerpt
                    ? 'border-red-500 bg-red-50 focus:outline-none focus:ring-2 focus:ring-red-200'
                    : 'border-gray-300 focus:border-blue-500 focus:ring-2 focus:ring-blue-100'
                }`}
              />
              {errors.excerpt && (
                <p className="text-sm text-red-600">{errors.excerpt}</p>
              )}
            </div>

            {/* Rich Text Editor */}
            <div className="space-y-2">
              <label className="block text-sm font-semibold text-gray-700">
                Content
              </label>
              <RichTextEditor
                content={formData.content}
                onChange={(content) => setFormData({ ...formData, content })}
                error={errors.content}
                placeholder="Start writing your blog content here..."
              />
            </div>

            {/* Form Actions */}
            <div className="flex gap-3 pt-6 border-t border-gray-200">
              <button
                type="button"
                onClick={onClose}
                className="flex-1 px-4 py-3 border border-gray-300 text-gray-700 font-bold rounded-lg hover:bg-gray-50 transition-all duration-300"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="flex-1 px-4 py-3 bg-blue-600 hover:bg-blue-700 text-white font-bold rounded-lg transition-all duration-300"
              >
                {blog ? 'Update Blog' : 'Create Blog'}
              </button>
            </div>
          </form>
        </div>
      </div>
    );
  }
);

CreateBlogModal.displayName = 'CreateBlogModal';

export default CreateBlogModal;
