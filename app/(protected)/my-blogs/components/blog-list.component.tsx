'use client';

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

interface BlogListProps {
  blogs: Blog[];
  onEdit: (blog: Blog) => void;
  onDelete: (id: string) => void;
}

export default function BlogList({ blogs, onEdit, onDelete }: BlogListProps) {
  return (
    <div className="space-y-6">
      {blogs.map((blog) => (
        <div
          key={blog.id}
          className="bg-white border border-gray-200 rounded-lg p-6 hover:shadow-lg transition-shadow"
        >
          <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-4 mb-4">
            <div className="flex-1">
              <p className="text-sm text-gray-500 font-semibold mb-2">
                {blog.tag}
              </p>
              <h2 className="text-2xl font-bold text-gray-900 mb-3 leading-tight">
                {blog.title}
              </h2>
              <p className="text-gray-600 mb-4">{blog.excerpt}</p>
              <div className="flex items-center gap-4 text-sm">
                <span className="text-gray-600 font-semibold">
                  {blog.author}
                </span>
                <span className="text-gray-500">{blog.date}</span>
                <span className="text-gray-500">{blog.views} views</span>
              </div>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="flex gap-3 pt-4 border-t border-gray-200">
            <button
              onClick={() => onEdit(blog)}
              className="flex-1 px-4 py-2 bg-blue-100 text-blue-600 font-semibold rounded-lg hover:bg-blue-200 transition-all duration-300"
            >
              ✎ Edit
            </button>
            <button
              onClick={() => onDelete(blog.id)}
              className="flex-1 px-4 py-2 bg-red-100 text-red-600 font-semibold rounded-lg hover:bg-red-200 transition-all duration-300"
            >
              🗑 Delete
            </button>
          </div>
        </div>
      ))}
    </div>
  );
}
