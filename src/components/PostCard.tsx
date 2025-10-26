import { useState } from 'react';
import { Link } from 'react-router-dom';
import { cn } from '@/lib/utils';

// 博客文章数据类型
export interface BlogPost {
  id: string;
  title: string;
  excerpt: string;
  coverImage: string;
  date: string;
  category: string;
  readTime: string;
  author: {
    name: string;
    avatar: string;
  };
  tags: string[];
}

interface PostCardProps {
  post: BlogPost;
  className?: string;
}

/**
 * 博客文章卡片组件
 */
export function PostCard({ post, className = "" }: PostCardProps) {
  const [isHovered, setIsHovered] = useState(false);
  
  // 格式化日期
  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('zh-CN', {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
  };
  
  return (
    <Link 
      to={`/posts/${post.id}`}
      className={cn(
        'group relative bg-[#121428] border border-[#1e2240] rounded-lg overflow-hidden hover:border-[#00f3ff] transition-all duration-300',
        className
      )}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {/* 文章封面 */}
      <div className="relative h-48 overflow-hidden">
        <img 
          src={post.coverImage} 
          alt={post.title}
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
        />
        {/* 霓虹效果遮罩 */}
        <div className="absolute inset-0 bg-gradient-to-t from-[#0a0b14]/90 to-transparent"></div>
        
        {/* 文章分类 */}
        <div className="absolute top-4 right-4 bg-[#0a0b14]/80 backdrop-blur-sm text-[#00f3ff] text-xs px-3 py-1 rounded-full border border-[#00f3ff]/30">
          {post.category}
        </div>
        
        {/* 文章日期 */}
        <div className="absolute bottom-4 left-4 text-[#e0e0e0] text-sm font-medium">
          {formatDate(post.date)}
        </div>
      </div>
      
      {/* 文章内容 */}
      <div className="p-6">
        {/* 文章标题 */}
        <h3 className="text-xl font-bold mb-3 group-hover:text-[#00f3ff] transition-colors">
          {post.title}
        </h3>
        
        {/* 文章摘要 */}
        <p className="text-[#999] text-sm mb-4 line-clamp-2">
          {post.excerpt}
        </p>
        
        {/* 标签 */}
        <div className="flex flex-wrap gap-2 mb-4">
          {post.tags.slice(0, 3).map((tag, index) => (
            <span 
              key={index} 
              className="text-xs px-2 py-1 rounded-full bg-[#1e2240] text-[#999] hover:bg-[#00f3ff]/20 hover:text-[#00f3ff] transition-colors cursor-pointer"
            >
              #{tag}
            </span>
          ))}
          {post.tags.length > 3 && (
            <span className="text-xs px-2 py-1 rounded-full bg-[#1e2240] text-[#666]">
              +{post.tags.length - 3}
            </span>
          )}
        </div>
        
        {/* 文章元信息 */}
        <div className="flex justify-between items-center pt-4 border-t border-[#1e2240]">
          <div className="flex items-center gap-3">
            <img 
              src={post.author.avatar} 
              alt={post.author.name}
              className="w-8 h-8 rounded-full object-cover border border-[#1e2240]"
            />
            <span className="text-sm text-[#999]">{post.author.name}</span>
          </div>
          <span className="text-xs text-[#666]">{post.readTime} 阅读</span>
        </div>
      </div>
      
      {/* 悬停时显示的"阅读更多"指示器 */}
      <div className={`absolute bottom-6 right-6 flex items-center gap-2 text-[#00f3ff] text-sm font-medium transition-opacity duration-300 ${isHovered ? 'opacity-100' : 'opacity-0'}`}>
        <span>阅读更多</span>
        <i className="fa-solid fa-arrow-right text-xs group-hover:translate-x-1 transition-transform"></i>
      </div>
    </Link>
  );
}