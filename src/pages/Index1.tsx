import { useEffect, useState } from "react";
import HeroBanner from "@/components/HeroBanner";
import CharacterCarousel from "@/components/CharacterCarousel";
import HexagonGrid from "@/components/HexagonGrid";
import VideoSection from "@/components/VideoSection";
import ScrollIndicator from "@/components/ScrollIndicator";

const Index = () => {
  const [currentSection, setCurrentSection] = useState(0);
  const totalSections = 4;

  // 滚动切换页面
  useEffect(() => {
    const handleWheel = (e: WheelEvent) => {
      e.preventDefault();
      
      if (e.deltaY > 0 && currentSection < totalSections - 1) {
        // 向下滚动
        setCurrentSection(prev => prev + 1);
      } else if (e.deltaY < 0 && currentSection > 0) {
        // 向上滚动
        setCurrentSection(prev => prev - 1);
      }
    };

    // 键盘切换
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'ArrowDown' && currentSection < totalSections - 1) {
        setCurrentSection(prev => prev + 1);
      } else if (e.key === 'ArrowUp' && currentSection > 0) {
        setCurrentSection(prev => prev - 1);
      }
    };

    window.addEventListener('wheel', handleWheel, { passive: false });
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      window.removeEventListener('wheel', handleWheel);
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [currentSection, totalSections]);

  // 滚动到指定页面
  const scrollToSection = (sectionIndex: number) => {
    setCurrentSection(sectionIndex);
  };

  return (
    <div className="relative overflow-hidden">
      {/* 页面容器 */}
      <div 
        className="transition-transform duration-700 ease-in-out"
        style={{
          transform: `translateY(-${currentSection * 100}vh)`,
          height: `${totalSections * 100}vh`
        }}
      >
        {/* 第一屏：英雄横幅 */}
        <HeroBanner />
        
        {/* 第二屏：人物轮播 */}
        <CharacterCarousel />
        
        {/* 第三屏：六边形人物网格 */}
        <HexagonGrid />
        
        {/* 第四屏：视频播放 */}
        <VideoSection />
      </div>

      {/* 滚动指示器 */}
      <ScrollIndicator 
        currentSection={currentSection}
        totalSections={totalSections}
        onSectionChange={scrollToSection}
      />
    </div>
  );
};

export default Index;
