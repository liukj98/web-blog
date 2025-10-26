import { useState, useEffect } from 'react';
import { Navbar } from '../components/Navbar';
import { Footer } from '../components/Footer';
import { GlitchText } from '../components/GlitchText';

/**
 * 关于页面组件
 */
export default function About() {
  const [isLoading, setIsLoading] = useState(true);
  
  // 模拟加载
  useEffect(() => {
    setTimeout(() => {
      setIsLoading(false);
    }, 800);
  }, []);
  
  // 加载状态
  if (isLoading) {
    return (
      <div className="min-h-screen bg-[#0a0b14] text-[#e0e0e0]">
        <Navbar />
        <div className="flex flex-col items-center justify-center h-[80vh]">
          <div className="w-16 h-16 border-4 border-t-[#00f3ff] border-r-[#ff00c1] border-b-[#a300ff] border-l-transparent rounded-full animate-spin"></div>
          <p className="mt-6 text-[#00f3ff] font-medium">正在连接到核心系统...</p>
        </div>
      </div>
    );
  }
  
  return (
    <div className="min-h-screen bg-[#0a0b14] text-[#e0e0e0] grid-bg">
      <Navbar />
      
      <main className="container mx-auto px-4 pt-32 pb-20">
        {/* 关于页面头部 */}
        <section className="mb-20 text-center max-w-3xl mx-auto">
          <h1 className="text-4xl md:text-5xl font-bold mb-6">
            <GlitchText text="关于 NEXUS" className="neon-blue" />
          </h1>
          <p className="text-[#999] mb-10">
            探索赛博朋克世界，解码数字时代的文化、技术与未来。
          </p>
          
          <div className="relative w-32 h-32 mx-auto mb-10">
            <div className="absolute inset-0 bg-[#00f3ff] rounded-full opacity-20 blur-lg animate-pulse"></div>
            <div className="absolute inset-2 bg-[#121428] rounded-full border-2 border-[#00f3ff] flex items-center justify-center overflow-hidden">
              <img 
                src="https://space.coze.cn/api/coze_space/gen_image?image_size=square&prompt=Cyberpunk%20digital%20nexus%20logo%20glowing%20neon%20blue&sign=38450602dc049140abdc4718f12cf2cc" 
                alt="NEXUS Logo"
                className="w-24 h-24 object-contain"
              />
            </div>
          </div>
        </section>
        
        {/* 关于内容 */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-16 max-w-5xl mx-auto mb-20">
          {/* 左侧：关于我们 */}
          <div>
            <h2 className="text-2xl font-bold mb-6">
              <GlitchText text="我们的使命" className="neon-pink" />
            </h2>
            
            <div className="space-y-6">
              <p className="text-[#e0e0e0] leading-relaxed">
                NEXUS_BLOG诞生于对技术、文化和未来的深深好奇。我们生活在一个前所未有的变革时代，数字技术正在以前所未有的速度重塑我们的生活、工作和思维方式。
              </p>
              <p className="text-[#e0e0e0] leading-relaxed">
                我们的使命是探索这个数字前沿，分析技术发展的趋势，解读其对社会、文化和个人的影响，并激发关于我们共同未来的思考和讨论。
              </p>
              <p className="text-[#e0e0e0] leading-relaxed">
                在NEXUS，我们相信技术本身无所谓善恶，关键在于我们如何使用它。我们致力于在技术乐观主义和批判思维之间找到平衡，为读者提供深入、客观、有洞见的内容。
              </p>
            </div>
            
            <div className="mt-10 space-y-4">
              <h3 className="text-lg font-medium text-[#00f3ff]">我们关注的领域</h3>
              <div className="grid grid-cols-2 gap-3">
                {['赛博朋克文化', '人工智能', '神经技术', '虚拟现实', '数字隐私', '未来城市'].map((topic, index) => (
                  <div 
                    key={index} 
                    className="flex items-center gap-2 p-3 bg-[#121428] border border-[#1e2240] rounded-md"
                  >
                    <i className="fa-solid fa-circle text-[#00f3ff] text-xs"></i>
                    <span className="text-sm">{topic}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
          
          {/* 右侧：数字足迹 */}
          <div>
            <h2 className="text-2xl font-bold mb-6">
              <GlitchText text="数字足迹" className="neon-purple" />
            </h2>
            
            <div className="bg-[#121428] border border-[#1e2240] rounded-lg p-6 mb-6">
              <div className="grid grid-cols-2 gap-6 text-center">
                {[
                  { value: '200+', label: '文章' },
                  { value: '15k+', label: '月访问量' },
                  { value: '42', label: '主题标签' },
                  { value: '2023', label: '创立年份' }
                ].map((stat, index) => (
                  <div key={index} className="p-4 border border-[#1e2240] rounded-lg">
                    <p className="text-3xl font-bold text-[#00f3ff] mb-2">{stat.value}</p>
                    <p className="text-sm text-[#999]">{stat.label}</p>
                  </div>
                ))}
              </div>
            </div>
            
            <div className="bg-[#121428] border border-[#1e2240] rounded-lg p-6">
              <h3 className="text-lg font-medium mb-4 text-[#00f3ff]">核心团队</h3>
              
              <div className="space-y-4">{[
                  { name: 'Neo', role: '创始人 & 主笔', avatar: 'https://space.coze.cn/api/coze_space/gen_image?image_size=square&prompt=Cyberpunk%20character%20male%20with%20neon%20blue%20glasses%20digital%20face&sign=e7897b52b2dfa611ff3ea79a96c46629' },
                  { name: 'TechGhost', role: '技术编辑', avatar: 'https://space.coze.cn/api/coze_space/gen_image?image_size=square&prompt=Anonymous%20hacker%20with%20digital%20mask&sign=745d87655ab60579f7bb601e4300b078' },
                  { name: 'NeonDream', role: '文化编辑', avatar: 'https://space.coze.cn/api/coze_space/gen_image?image_size=square&prompt=Cyberpunk%20DJ%20female%20with%20neon%20pink%20hair&sign=df77174c3820a059837eb73c14ffa34b' }
                ].map((member, index) => (
                  <div key={index} className="flex items-center gap-4">
                    <img 
                      src={member.avatar} 
                      alt={member.name}
                      className="w-12 h-12 rounded-full object-cover border border-[#1e2240]"
                    />
                    <div>
                      <p className="font-medium">{member.name}</p>
                      <p className="text-xs text-[#999]">{member.role}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
        
        {/* 社交媒体 */}
        <section className="max-w-3xl mx-auto text-center">
          <h2 className="text-2xl font-bold mb-8">
            <GlitchText text="加入我们的数字网络" className="neon-pink" />
          </h2>
          
          <div className="flex justify-center gap-6">
            {['twitter', 'github', 'instagram', 'youtube', 'discord', 'telegram'].map((social, index) => (
              <a 
                key={index} 
                href="#" 
                className="w-14 h-14 rounded-full border border-[#1e2240] flex items-center justify-center text-[#999] hover:border-[#00f3ff] hover:text-[#00f3ff] hover:bg-[#00f3ff]/10 transition-all"
              >
                <i className={`fa-brands fa-${social}`}></i>
              </a>
            ))}
          </div>
        </section>
      </main>
      
      <Footer />
    </div>
  );
}