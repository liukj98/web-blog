import { useEffect, useState } from 'react';
import { cn } from "@/lib/utils";
import { toast } from "sonner";

interface GlitchTextProps {
  text: string;
  className?: string;
  glitchInterval?: number;
}

/**
 * 赛博朋克风格的故障文字效果组件
 */
export function GlitchText({ text, className = "", glitchInterval = 1500 }: GlitchTextProps) {
  const [isGlitching, setIsGlitching] = useState(false);
  
  // 设置周期性故障效果
  useEffect(() => {
    const interval = setInterval(() => {
      setIsGlitching(true);
      // 故障效果持续时间
      setTimeout(() => setIsGlitching(false), 400);
    }, glitchInterval);
    
    return () => clearInterval(interval);
  }, [glitchInterval]);
  
  return (
    <span 
      className={cn("relative inline-block", className, isGlitching && "glitch")}
      data-text={text}
    >
      {text}
    </span>
  );
}

// 保留原有Empty组件，确保兼容性
export function Empty() {
  return (
    <div className={cn("flex h-full items-center justify-center")} onClick={() => toast('Coming soon')}>Empty</div>
  );
}