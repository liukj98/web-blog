import { useState, useEffect } from 'react';
import { Navbar } from '../components/Navbar';
import { Footer } from '../components/Footer';
import { PostCard, BlogPost } from '../components/PostCard';
import { GlitchText } from '../components/GlitchText';

/**
 * 博客首页组件
 */
export default function Home() {
  const [latestPosts, setLatestPosts] = useState<BlogPost[]>([]);
  const [popularTags, setPopularTags] = useState<{ name: string; count: number }[]>([]);
  
  // 模拟博客数据加载
  useEffect(() => {
    // 模拟加载延迟
    setTimeout(() => {
      // 模拟最新文章数据
      const latest: BlogPost[] = [
        {
          id: '2',
          title: '神经接口：人类与机器的新边界',
          excerpt: '深入了解神经接口技术的最新进展，以及它如何重新定义人类与数字世界的互动方式。',
          coverImage: "https://space.coze.cn/api/coze_space/gen_image?image_size=landscape_16_9&prompt=Neural%20interface%20technology%20human%20brain%20connected%20to%20digital%20network&sign=4965471aaebb6eb4ef6dcd58b5c20bc0",
          date: '2025-10-20',
          category: '技术',
          readTime: '10分钟',
          author: {
            name: 'TechGhost',
            avatar: "https://space.coze.cn/api/coze_space/gen_image?image_size=square&prompt=Anonymous%20hacker%20with%20digital%20mask&sign=745d87655ab60579f7bb601e4300b078"
          },
          tags: ['神经技术', 'AI', '人机融合', '未来科技']
        },
        {
          id: '3',
          title: '数据隐私的黄昏：监控社会的兴起',
          excerpt: '探讨在大数据和人工智能时代，个人隐私面临的挑战，以及我们如何在数字世界中保护自己。',
          coverImage: "https://space.coze.cn/api/coze_space/gen_image?image_size=landscape_16_9&prompt=Surveillance%20society%20concept%20big%20brother%20watching%20through%20digital%20screens&sign=984fa9f248d16f9dd050032dc73271af",
          date: '2025-10-15',
          category: '社会',
          readTime: '15分钟',
          author: {
            name: 'Cipher',
            avatar: "https://space.coze.cn/api/coze_space/gen_image?image_size=square&prompt=Digital%20privacy%20activist%20with%20anonymity%20mask&sign=564914778c267e00c9a2afe262966a63"
          },
          tags: ['数据隐私', '监控社会', '信息安全', '数字权利']
        },
        {
          id: '4',
          title: '赛博朋克音乐：未来之声的探索',
          excerpt: '从电子音乐到工业噪音，探索赛博朋克美学如何塑造当代音乐景观。',
          coverImage: "https://space.coze.cn/api/coze_space/gen_image?image_size=landscape_16_9&prompt=Cyberpunk%20music%20concert%20neon%20lights%20futuristic%20stage%20electronic%20music&sign=34a7c96d7b98e16eed1c884e7cf4ded5",
          date: '2025-10-10',
          category: '艺术',
          readTime: '8分钟',
          author: {
            name: 'NeonDream',
            avatar: "https://space.coze.cn/api/coze_space/gen_image?image_size=square&prompt=Cyberpunk%20DJ%20female%20with%20neon%20pink%20hair&sign=df77174c3820a059837eb73c14ffa34b"
          },
          tags: ['电子音乐', '赛博朋克艺术', '未来主义', '声音设计']
        },
        {
          id: '5',
          title: '虚拟世界的法律挑战：元宇宙治理',
          excerpt: '当我们在虚拟空间花费更多时间，现有的法律框架如何适应数字世界的新现实？',
          coverImage: "https://space.coze.cn/api/coze_space/gen_image?image_size=landscape_16_9&prompt=Metaverse%20concept%20virtual%20reality%20digital%20world%20cyber%20laws&sign=41a71103f510332fe13924f6a6069da7",
          date: '2025-10-05',
          category: '法律',
          readTime: '13分钟',
          author: {
            name: 'CodeJurist',
            avatar: "https://space.coze.cn/api/coze_space/gen_image?image_size=square&prompt=Cyber%20lawyer%20with%20digital%20gavel&sign=6a2a95489cd2617da1f4674e68ae808e"
          },
          tags: ['元宇宙', '数字法律', '虚拟治理', '区块链']
        }
      ];
      
      // 模拟热门标签数据
      const tags = [
        { name: '赛博朋克', count: 42 },
        { name: '未来科技', count: 38 },
        { name: 'AI', count: 35 },
        { name: '数字文化', count: 30 },
        { name: '数据隐私', count: 28 },
        { name: '人机融合', count: 25 },
        { name: '元宇宙', count: 22 },
        { name: '区块链', count: 20 }
      ];
      
      setLatestPosts(latest);
      setPopularTags(tags);
    }, 800);
  }, []);
  
  // 加载状态显示
  if (latestPosts.length === 0) {
    return (
      <div className="min-h-screen bg-[#0a0b14] text-[#e0e0e0]">
        <Navbar />
        <div className="flex flex-col items-center justify-center h-[80vh]">
          <div className="w-16 h-16 border-4 border-t-[#00f3ff] border-r-[#ff00c1] border-b-[#a300ff] border-l-transparent rounded-full animate-spin"></div>
          <p className="mt-6 text-[#00f3ff] font-medium">正在连接到数字世界...</p>
        </div>
      </div>
    );
  }
  
  return (
    <div className="min-h-screen bg-[#0a0b14] text-[#e0e0e0] grid-bg">
      <Navbar />
      
      <main className="container mx-auto px-4 pt-32 pb-20">
        {/* 欢迎区域 */}
        <section className="mb-20 text-center">
          <h1 className="text-4xl md:text-6xl font-bold mb-6">
            <GlitchText 
              text="探索赛博朋克" 
              className="neon-blue" 
              glitchInterval={2000}
            />
            <span className="block text-2xl md:text-4xl mt-2">数字世界的边缘</span>
          </h1>
          <p className="text-[#999] max-w-2xl mx-auto mb-10">
            欢迎来到NEXUS_BLOG，这里是探讨科技、未来和数字文化的前沿阵地。在这个日益数字化的世界里，我们致力于解码赛博朋克的现在与未来。
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <button className="px-6 py-3 bg-[#00f3ff] text-[#0a0b14] font-medium rounded-md hover:bg-[#00f3ff]/80 transition-colors shadow-lg shadow-[#00f3ff]/20">
              探索文章
            </button>
            <button className="px-6 py-3 bg-transparent border border-[#00f3ff] text-[#00f3ff] font-medium rounded-md hover:bg-[#00f3ff]/10 transition-colors">
              了解更多
            </button>
          </div>
        </section>
        
        {/* 最新文章和热门标签 */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
          {/* 最新文章 */}
          <section className="lg:col-span-2">
            <div className="flex justify-between items-center mb-8">
              <h2 className="text-2xl font-bold">
                <GlitchText text="最新文章" className="neon-purple" />
              </h2>
              <a href="#" className="text-sm text-[#00f3ff] hover:underline">更多</a>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {latestPosts.map((post) => (
                <PostCard key={post.id} post={post} />
              ))}
            </div>
          </section>
          
          {/* 热门标签 */}
          <aside className="lg:col-span-1">
            <div className="bg-[#121428] border border-[#1e2240] rounded-lg p-6">
              <h2 className="text-xl font-bold mb-6">
                <GlitchText text="热门标签" className="neon-green" />
              </h2>
              
              <div className="flex flex-wrap gap-3">
                {popularTags.map((tag, index) => (
                  <a 
                    key={index} 
                    href="#"
                    className="px-4 py-2 bg-[#1e2240] rounded-full text-sm hover:bg-[#00f3ff]/20 transition-colors flex items-center gap-2"
                  >
                    <span className="text-[#999]">#{tag.name}</span>
                    <span className="text-xs text-[#666]">({tag.count})</span>
                  </a>
                ))}
              </div>
            </div>
          </aside>
        </div>
      </main>
      
      <Footer />
    </div>
  );
}