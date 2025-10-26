import { Link } from 'react-router-dom';
import { GlitchText } from './GlitchText';

/**
 * 赛博朋克风格的页脚组件
 */
export function Footer() {
  const currentYear = new Date().getFullYear();
  
  return (
    <footer className="bg-[#05050a] border-t border-[#00f3ff]/20 py-10 mt-20">
      <div className="container mx-auto px-4">
        <div className="flex flex-wrap justify-center gap-10 max-w-4xl mx-auto">
          {/* 关于区域 */}
          <div>
            <h2 className="text-lg font-bold mb-4">
              <GlitchText text="关于NEXUS" className="neon-blue" />
            </h2>
            <p className="text-sm text-[#999] mb-4">
              NEXUS是一个赛博朋克风格的个人博客，探讨科技、未来与数字世界的边界。
            </p>
            <div className="flex gap-4">
              {['twitter', 'github', 'instagram', 'youtube'].map((social) => (
                <a 
                  key={social} 
                  href="#" 
                  className="p-2 rounded-full border border-[#121428] text-[#999] hover:border-[#00f3ff] hover:text-[#00f3ff] transition-all"
                >
                  <i className={`fa-brands fa-${social}`}></i>
                </a>
              ))}
            </div>
          </div>
          
          {/* 快速链接 */}
          <div>
            <h2 className="text-lg font-bold mb-4">
              <GlitchText text="快速链接" className="neon-pink" />
            </h2>
            <ul className="space-y-2 text-sm">
              {['最新文章', '热门标签', '关于我', '联系我'].map((item) => (
                <li key={item}>
                  <Link to="#" className="text-[#999] hover:text-[#ff00c1] transition-colors">
                    {item}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
        
        {/* 版权信息 */}
        <div className="border-t border-[#121428] mt-10 pt-6 text-center text-sm text-[#666]">
          <p>© {currentYear} NEXUS_BLOG. All rights reserved.</p>
          <p className="mt-2">
            <span className="text-[#00f3ff]">//</span> 赛博朋克 · 数字世界 · 未来主义
            <span className="text-[#00f3ff]"> //</span>
          </p>
        </div>
      </div>
    </footer>
  );
}