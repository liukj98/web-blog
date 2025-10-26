import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { Navbar } from '../components/Navbar';
import { Footer } from '../components/Footer';
import { GlitchText } from '../components/GlitchText';
import { BlogPost as BlogPostType } from '../components/PostCard';

/**
 * 博客文章详情页面
 */
export default function BlogPost() {
  const { id } = useParams<{ id: string }>();
  const [post, setPost] = useState<BlogPostType | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  
  // 模拟获取文章数据
  useEffect(() => {
    setIsLoading(true);
    
    // 模拟网络请求延迟
    setTimeout(() => {
      // 模拟文章数据
      const mockPost: BlogPostType = {
        id,
        title: id === '1' ? '2077年的数字反叛：赛博朋克文化的崛起' : '神经接口：人类与机器的新边界',
        excerpt: id === '1' 
          ? '探索赛博朋克文化如何从科幻文学演变为当代数字反抗的象征...' 
          : '深入了解神经接口技术的最新进展，以及它如何重新定义人类与数字世界的互动方式...',
        coverImage: id === '1' 
          ? "https://space.coze.cn/api/coze_space/gen_image?image_size=landscape_16_9&prompt=Cyberpunk%20night%20city%20scape%20with%20neon%20lights%20tall%20buildings%20futuristic%20technology&sign=7d32458b2b16ca1a109e43c7eac6e519" 
          : "https://space.coze.cn/api/coze_space/gen_image?image_size=landscape_16_9&prompt=Neural%20interface%20technology%20human%20brain%20connected%20to%20digital%20network&sign=4965471aaebb6eb4ef6dcd58b5c20bc0",
        date: '2025-10-25',
        category: id === '1' ? '文化' : '技术',
        readTime: '12分钟',
        author: {
          name: id === '1' ? 'Neo' : 'TechGhost',
          avatar: id === '1' 
            ? "https://space.coze.cn/api/coze_space/gen_image?image_size=square&prompt=Cyberpunk%20character%20male%20with%20neon%20blue%20glasses%20digital%20face&sign=e7897b52b2dfa611ff3ea79a96c46629" 
            : "https://space.coze.cn/api/coze_space/gen_image?image_size=square&prompt=Anonymous%20hacker%20with%20digital%20mask&sign=745d87655ab60579f7bb601e4300b078"
        },
        tags: id === '1' 
          ? ['赛博朋克', '数字文化', '未来主义', '社会评论'] 
          : ['神经技术', 'AI', '人机融合', '未来科技']
      };
      
      setPost(mockPost);
      setIsLoading(false);
    }, 1000);
  }, [id]);
  
  // 加载状态
  if (isLoading) {
    return (
      <div className="min-h-screen bg-[#0a0b14] text-[#e0e0e0]">
        <Navbar />
        <div className="flex flex-col items-center justify-center h-[80vh]">
          <div className="w-16 h-16 border-4 border-t-[#00f3ff] border-r-[#ff00c1] border-b-[#a300ff] border-l-transparent rounded-full animate-spin"></div>
          <p className="mt-6 text-[#00f3ff] font-medium">正在加载文章内容...</p>
        </div>
      </div>
    );
  }
  
  // 格式化日期
  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('zh-CN', {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
  };
  
  if (!post) {
    return (
      <div className="min-h-screen bg-[#0a0b14] text-[#e0e0e0]">
        <Navbar />
        <div className="flex flex-col items-center justify-center h-[80vh] p-4">
          <div className="text-6xl mb-4 text-[#ff00c1]">
            <i className="fa-solid fa-exclamation-circle"></i>
          </div>
          <h2 className="text-2xl font-bold mb-2">文章不存在</h2>
          <p className="text-[#999] mb-6 text-center">抱歉，您请求的文章不存在或已被删除。</p>
          <Link to="/" className="px-6 py-3 bg-[#00f3ff] text-[#0a0b14] font-medium rounded-md hover:bg-[#00f3ff]/80 transition-colors">
            返回首页
          </Link>
        </div>
      </div>
    );
  }
  
  return (
    <div className="min-h-screen bg-[#0a0b14] text-[#e0e0e0] grid-bg">
      <Navbar />
      
      <main className="container mx-auto px-4 pt-32 pb-20">
        {/* 文章头部 */}
        <section className="mb-10 text-center max-w-4xl mx-auto">
          {/* 文章分类 */}
          <div className="inline-block bg-[#1e2240] text-[#00f3ff] text-xs px-4 py-2 rounded-full border border-[#00f3ff]/30 mb-4">
            {post.category}
          </div>
          
          {/* 文章标题 */}
          <h1 className="text-3xl md:text-4xl font-bold mb-6 leading-tight">
            <GlitchText text={post.title} className="neon-blue" />
          </h1>
          
          {/* 文章元信息 */}
          <div className="flex flex-wrap justify-center items-center gap-6 mb-8 text-sm text-[#999]">
            <div className="flex items-center gap-2">
              <i className="fa-regular fa-calendar"></i>
              <span>{formatDate(post.date)}</span>
            </div>
            <div className="flex items-center gap-2">
              <i className="fa-regular fa-clock"></i>
              <span>{post.readTime} 阅读</span>
            </div>
            <div className="flex items-center gap-2">
              <i className="fa-regular fa-eye"></i>
              <span>2.4k 浏览</span>
            </div>
          </div>
          
          {/* 作者信息 */}
          <div className="flex items-center justify-center gap-4 pb-6 border-b border-[#1e2240]">
            <img 
              src={post.author.avatar} 
              alt={post.author.name}
              className="w-12 h-12 rounded-full object-cover border-2 border-[#00f3ff]/30"
            />
            <div>
              <p className="font-medium">{post.author.name}</p>
              <p className="text-xs text-[#999]">赛博朋克文化研究者</p>
            </div>
          </div>
        </section>
        
        {/* 文章封面 */}
        <section className="mb-12 max-w-4xl mx-auto">
          <div className="relative rounded-lg overflow-hidden border border-[#1e2240]">
            <img 
              src={post.coverImage} 
              alt={post.title}
              className="w-full h-auto"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#0a0b14]/80 via-transparent to-[#0a0b14]/80"></div>
          </div>
        </section>
        
        {/* 文章内容 */}
        <section className="mb-16 max-w-3xl mx-auto">
          <div className="prose prose-invert prose-lg prose-headings:text-[#00f3ff] prose-a:text-[#00f3ff] prose-p:text-[#e0e0e0] prose-strong:text-[#ff00c1] prose-img:rounded-lg prose-blockquote:border-[#00f3ff] prose-code:bg-[#1e2240] prose-code:text-[#a300ff] max-w-none">
            <p>
              在数字化浪潮的席卷下，我们正站在一个前所未有的历史节点。{id === '1' ? '赛博朋克文化' : '神经接口技术'}不再是科幻小说中的幻想，而是正在塑造我们现实生活的一股强大力量。本文将深入探讨{id === '1' ? '这一文化现象的起源、发展与未来' : '这项革命性技术的原理、应用与伦理挑战'}。
            </p>
            
            <h2>{id === '1' ? '从小说到现实：赛博朋克的诞生' : '突破界限：神经接口的工作原理'}</h2>
            <p>
              {id === '1' 
                ? '赛博朋克文化的根源可以追溯到20世纪80年代的科幻文学，其中威廉·吉布森的《神经漫游者》被认为是这一流派的开山之作。小说中描绘的高科技、低生活的反乌托邦世界，以及人机融合的概念，为后来的赛博朋克文化奠定了基础。' 
                : '神经接口技术通过在人脑与外部设备之间建立直接的通信通道，实现了思想与机器的无缝连接。这项技术主要分为侵入式和非侵入式两种类型，前者通过手术将电极植入大脑，后者则通过外部设备读取脑电波信号。'}
            </p>
            
            <h2>{id === '1' ? '数字时代的反抗精神' : '改变生活：神经接口的实际应用'}</h2>
            <p>
              {id === '1' 
                ? '在当代社会，赛博朋克已经超越了文学和电影的范畴，成为一种反抗主流文化的精神象征。它质疑科技进步的伦理边界，批判资本对技术的垄断，同时探索数字时代的身份认同问题。从黑客文化到加密货币，从数字艺术到虚拟现实，赛博朋克的影响无处不在。' 
                : '目前，神经接口技术已经在医疗领域取得了突破性进展，帮助瘫痪患者重新获得行动能力，让失明人士重见光明。在消费电子领域，我们也看到了越来越多的脑机交互设备，从游戏控制器到智能家居系统，神经接口正在改变我们与技术的互动方式。'}
            </p>
            
            <blockquote>
              {id === '1' 
                ? '"未来已来，只是分布不均。" —— 威廉·吉布森' 
                : '"人类与机器的融合不是终点，而是新的开始。" —— 雷·库兹韦尔'}
            </blockquote>
            
            <h2>{id === '1' ? '2077：赛博朋克的未来图景' : '伦理困境：技术进步的代价'}</h2>
            <p>
              {id === '1' 
                ? '展望未来，随着人工智能、虚拟现实、增强现实等技术的进一步发展，赛博朋克的世界将变得更加真实。数据隐私、数字身份、技术平等将成为我们必须面对的重要议题。在这个过程中，保持对技术的批判性思维，坚守人文主义的价值观，将是我们避免陷入赛博朋克反乌托邦的关键。' 
                : '然而，神经接口技术的快速发展也带来了一系列伦理挑战。数据安全、隐私保护、意识控制等问题引发了广泛的担忧。如何在推动技术进步的同时，确保人类的自由与尊严，是我们需要深入思考的问题。'}
            </p>
            
            <h2>{id === '1' ? '加入数字反叛' : '未来展望：脑机融合的新时代'}</h2>
            <p>
              {id === '1' 
                ? '在这个日益数字化的世界里，我们每个人都可以成为赛博朋克精神的践行者。保持对权力的质疑，拥抱技术的可能性，同时坚守人性的本质，这正是赛博朋克文化带给我们的启示。让我们共同探索数字世界的边界，创造一个更加多元、平等、自由的未来。' 
                : '尽管面临诸多挑战，神经接口技术的未来仍然充满希望。随着技术的不断进步和伦理框架的逐步完善，我们有理由相信，脑机融合将为人类带来前所未有的可能性。从增强认知能力到扩展人类体验，神经接口技术正在引领我们进入一个全新的时代。'}
            </p>
          </div>
        </section>
        
        {/* 文章标签 */}
        <section className="mb-16 max-w-3xl mx-auto">
          <div className="flex flex-wrap gap-3 pt-6 border-t border-[#1e2240]">
            <span className="text-sm text-[#999]">标签：</span>
            {post.tags.map((tag, index) => (
              <a 
                key={index} 
                href="#"
                className="px-4 py-2 bg-[#1e2240] rounded-full text-sm hover:bg-[#00f3ff]/20 transition-colors"
              >
                #{tag}
              </a>
            ))}
          </div>
        </section>
        
        {/* 文章导航 */}
        <section className="mb-16 max-w-3xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <Link to={`/posts/${parseInt(id) > 1 ? parseInt(id) - 1 : 5}`} className="flex items-center gap-3 p-4 bg-[#121428] border border-[#1e2240] rounded-lg hover:border-[#00f3ff] transition-all">
              <i className="fa-solid fa-arrow-left text-[#00f3ff]"></i>
              <div>
                <p className="text-sm text-[#999] mb-1">上一篇</p>
                <p className="text-sm font-medium hover:text-[#00f3ff] transition-colors">
                  {parseInt(id) > 1 ? '神经接口：人类与机器的新边界' : '虚拟世界的法律挑战：元宇宙治理'}
                </p>
              </div>
            </Link>
            
            <Link to={`/posts/${parseInt(id) < 5 ? parseInt(id) + 1 : 1}`} className="flex items-center justify-between gap-3 p-4 bg-[#121428] border border-[#1e2240] rounded-lg hover:border-[#00f3ff] transition-all">
              <div className="text-right">
                <p className="text-sm text-[#999] mb-1">下一篇</p>
                <p className="text-sm font-medium hover:text-[#00f3ff] transition-colors">
                  {parseInt(id) < 5 ? '数据隐私的黄昏：监控社会的兴起' : '2077年的数字反叛：赛博朋克文化的崛起'}
                </p>
              </div>
              <i className="fa-solid fa-arrow-right text-[#00f3ff]"></i>
            </Link>
          </div>
        </section>
        
        {/* 相关文章 */}
        <section className="mb-16 max-w-4xl mx-auto">
          <h2 className="text-2xl font-bold mb-8">
            <GlitchText text="相关文章" className="neon-purple" />
          </h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {[1, 2].map((item) => (
              <Link 
                key={item} 
                to={`/posts/${parseInt(id) + item > 5 ? parseInt(id) + item - 5 : parseInt(id) + item}`}
                className="flex gap-4 p-4 bg-[#121428] border border-[#1e2240] rounded-lg hover:border-[#00f3ff] transition-all"
              >
                <img 
                  src={`https://space.coze.cn/api/coze_space/gen_image?image_size=landscape_4_3&prompt=Cyberpunk%20related%20article%20image%20${item}`} 
                  alt="Related article"
                  className="w-24 h-24 object-cover rounded-md flex-shrink-0"
                />
                <div>
                  <p className="font-medium mb-2 hover:text-[#00f3ff] transition-colors line-clamp-2">
                    {item === 1 
                      ? '赛博朋克美学：从电影到时尚的视觉革命' 
                      : '数字游民：后疫情时代的工作新范式'}
                  </p>
                  <p className="text-xs text-[#999]">
                    {formatDate(`2025-10-${25 - item}`)} · {8 + item} 分钟阅读
                  </p>
                </div>
              </Link>
            ))}
          </div>
        </section>
      </main>
      
      <Footer />
    </div>
  );
}