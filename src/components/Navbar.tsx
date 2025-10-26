import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { GlitchText } from './GlitchText';
import { cn } from '@/lib/utils';
import { useTheme } from '@/hooks/useTheme';

/**
 * 赛博朋克风格的导航栏组件
 */
export function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const location = useLocation();
  const { theme, toggleTheme } = useTheme();
  
  // 监听滚动事件，控制导航栏样式
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };
    
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);
  
  // 导航链接数据
  const navLinks = [
    { title: '首页', path: '/' },
    { title: '文章', path: '/articles' },
    { title: '关于', path: '/about' },
  ];
  
  return (
    <header 
      className={cn(
        'fixed top-0 left-0 right-0 z-50 transition-all duration-300',
        isScrolled && 'backdrop-blur-md border-b'
      )}
      style={{
        backgroundColor: isScrolled 
          ? theme === 'dark' ? 'rgba(10, 11, 20, 0.9)' : 'rgba(248, 249, 250, 0.95)'
          : 'transparent',
        borderColor: isScrolled
          ? theme === 'dark' ? 'rgba(0, 243, 255, 0.2)' : 'rgba(13, 110, 253, 0.25)'
          : 'transparent'
      }}
    >
      <div className="container mx-auto px-4 py-4 flex justify-between items-center">
        {/* 网站标志 */}
        <Link to="/" className="flex items-center gap-2">
          <div 
            className="h-8 w-8 rounded-full border-2 flex items-center justify-center"
            style={{ 
              borderColor: theme === 'dark' ? '#00f3ff' : '#0d6efd' 
            }}
          >
            <i 
              className="fa-solid fa-n"
              style={{ color: theme === 'dark' ? '#00f3ff' : '#0d6efd' }}
            ></i>
          </div>
          <h1 className="text-xl font-bold tracking-wider">
            <GlitchText text="NEXUS" className="neon-blue" />
            <span style={{ color: 'var(--text-color)' }}>_BLOG</span>
          </h1>
        </Link>
        
        {/* 桌面导航 */}
        <nav className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <Link
              key={link.path}
              to={link.path}
              className={cn(
                'relative py-2 text-sm uppercase tracking-wider transition-all duration-300',
                location.pathname === link.path 
                  ? (theme === 'dark' ? 'text-[#00f3ff]' : 'text-[#0d6efd]')
                  : (theme === 'dark' ? 'text-[#e0e0e0] hover:text-[#00f3ff]' : 'text-[#495057] hover:text-[#0d6efd]')
              )}
            >
              {link.title}
              {location.pathname === link.path && (
                <span 
                  className="absolute bottom-0 left-0 w-full h-0.5"
                  style={{ backgroundColor: theme === 'dark' ? '#00f3ff' : '#0d6efd' }}
                ></span>
              )}
            </Link>
          ))}
          
          {/* 主题切换按钮 */}
          <button 
            onClick={toggleTheme}
            className="p-2 rounded-full transition-colors"
            style={{ 
              color: 'var(--text-color)',
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.backgroundColor = theme === 'dark' ? 'rgba(18, 20, 40, 0.8)' : 'rgba(233, 236, 239, 0.6)';
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.backgroundColor = 'transparent';
            }}
            title={theme === 'dark' ? '切换到浅色主题' : '切换到深色主题'}
          >
            {theme === 'dark' ? (
              <i className="fa-solid fa-sun text-[#ffaa00]"></i>
            ) : (
              <i className="fa-solid fa-moon text-[#0d6efd]"></i>
            )}
          </button>
          
          {/* 搜索按钮 */}
          <button 
            className="p-2 rounded-full transition-colors"
            style={{ color: 'var(--text-color)' }}
            onMouseEnter={(e) => {
              e.currentTarget.style.backgroundColor = theme === 'dark' ? 'rgba(18, 20, 40, 0.8)' : 'rgba(233, 236, 239, 0.6)';
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.backgroundColor = 'transparent';
            }}
          >
            <i className="fa-solid fa-search"></i>
          </button>
        </nav>
        
        {/* 移动端菜单按钮 */}
        <button 
          className="md:hidden p-2 rounded-full transition-colors"
          style={{ color: 'var(--text-color)' }}
          onMouseEnter={(e) => {
            e.currentTarget.style.backgroundColor = theme === 'dark' ? 'rgba(18, 20, 40, 0.8)' : 'rgba(37, 41, 64, 0.8)';
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.backgroundColor = 'transparent';
          }}
        >
          <i className="fa-solid fa-bars"></i>
        </button>
      </div>
    </header>
  );
}