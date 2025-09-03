import { Play, Volume2 } from "lucide-react";
import { Button } from "./ui/button";

const VideoSection = () => {
  return (
    <section className="slide-page bg-black">
      <div className="max-w-7xl mx-auto px-4 py-16">
        <h2 className="text-4xl font-bold text-center mb-12 text-white">
          感动中国2024颁奖盛典
        </h2>
        
        <div className="relative max-w-5xl mx-auto">
          {/* 视频容器 */}
          <div className="relative bg-gray-900 rounded-2xl overflow-hidden shadow-2xl aspect-video">
            {/* 视频播放器 */}
            <video
              className="w-full h-full object-cover"
              controls
              poster="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 800 450'%3E%3Crect width='800' height='450' fill='%23dc2626'/%3E%3Ctext x='50%25' y='50%25' text-anchor='middle' dy='.3em' fill='white' font-size='24' font-family='Arial'%3E感动中国2024颁奖盛典%3C/text%3E%3C/svg%3E"
            >
              <source 
                src="https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4" 
                type="video/mp4" 
              />
              您的浏览器不支持视频播放。
            </video>
            
            {/* 播放按钮覆盖层 */}
            <div className="absolute inset-0 bg-black/30 flex items-center justify-center opacity-0 hover:opacity-100 transition-opacity duration-300">
              <Button size="lg" className="btn-china">
                <Play className="mr-2 h-6 w-6" />
                播放视频
              </Button>
            </div>
          </div>

          {/* 视频信息 */}
          <div className="mt-8 text-center text-white space-y-4">
            <p className="text-lg leading-relaxed max-w-3xl mx-auto">
              《感动中国2024年度人物颁奖盛典》完整版，见证这些平凡而伟大的人物，
              感受他们用生命书写的动人故事。让我们一起为这些时代楷模致敬！
            </p>
            
            <div className="flex justify-center space-x-6 text-sm text-gray-300">
              <div className="flex items-center space-x-2">
                <Volume2 className="h-4 w-4" />
                <span>中文配音</span>
              </div>
              <div>时长: 90分钟</div>
              <div>制作: 中央电视台</div>
            </div>
          </div>
        </div>

        {/* 相关链接 */}
        <div className="mt-12 text-center">
          <h3 className="text-2xl font-semibold text-white mb-6">更多精彩内容</h3>
          <div className="grid md:grid-cols-3 gap-6 max-w-4xl mx-auto">
            <div className="bg-white/10 backdrop-blur rounded-lg p-6 hover:bg-white/20 transition-colors cursor-pointer">
              <h4 className="text-white font-semibold mb-2">颁奖典礼花絮</h4>
              <p className="text-gray-300 text-sm">幕后精彩瞬间</p>
            </div>
            <div className="bg-white/10 backdrop-blur rounded-lg p-6 hover:bg-white/20 transition-colors cursor-pointer">
              <h4 className="text-white font-semibold mb-2">人物专访</h4>
              <p className="text-gray-300 text-sm">深度对话感动人物</p>
            </div>
            <div className="bg-white/10 backdrop-blur rounded-lg p-6 hover:bg-white/20 transition-colors cursor-pointer">
              <h4 className="text-white font-semibold mb-2">历年回顾</h4>
              <p className="text-gray-300 text-sm">感动中国精选集锦</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default VideoSection;