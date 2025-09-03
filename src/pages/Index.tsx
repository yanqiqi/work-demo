import { useEffect, useState } from "react";
import HeroBanner from "@/components/HeroBanner";
import CharacterCarousel from "@/components/CharacterCarousel";
import HexagonGrid from "@/components/HexagonGrid";
import VideoSection from "@/components/VideoSection";
import FullScreenScroller from '@/components/FullScreenScroller';

const Index = () => {
  return (
    <FullScreenScroller>
        {/* 第一屏：英雄横幅 */}
        <HeroBanner />
        {/* 第二屏：人物轮播 */}
        <CharacterCarousel />
        {/* 第三屏：六边形人物网格 */}
        <HexagonGrid />
        {/* 第四屏：视频播放 */}
        <VideoSection />
    </FullScreenScroller>
  );
};

export default Index;
