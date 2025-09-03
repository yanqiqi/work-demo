import { useEffect, useState } from "react";
import { ChevronDown } from "lucide-react";

interface ScrollIndicatorProps {
  currentSection: number;
  totalSections: number;
  onSectionChange: (section: number) => void;
}

const ScrollIndicator = ({ currentSection, totalSections, onSectionChange }: ScrollIndicatorProps) => {
  const [isVisible, setIsVisible] = useState(true);

  useEffect(() => {
    let timeout: NodeJS.Timeout;
    const showIndicator = () => {
      setIsVisible(true);
      clearTimeout(timeout);
      timeout = setTimeout(() => setIsVisible(false), 3000);
    };

    showIndicator();
    window.addEventListener('mousemove', showIndicator);
    window.addEventListener('scroll', showIndicator);

    return () => {
      window.removeEventListener('mousemove', showIndicator);
      window.removeEventListener('scroll', showIndicator);
      clearTimeout(timeout);
    };
  }, [currentSection]);

  return (
    <div className={`fixed right-8 top-1/2 -translate-y-1/2 z-50 transition-opacity duration-300 ${
      isVisible ? 'opacity-100' : 'opacity-30'
    }`}>
      <div className="bg-white/90 backdrop-blur rounded-full p-3 shadow-lg border border-gray-200">
        <div className="space-y-2">
          {Array.from({ length: totalSections }, (_, index) => (
            <button
              key={index}
              onClick={() => onSectionChange(index)}
              className={`w-3 h-3 rounded-full transition-all duration-300 ${
                currentSection === index 
                  ? 'bg-primary scale-125' 
                  : 'bg-gray-300 hover:bg-gray-400'
              }`}
              title={`第${index + 1}屏`}
            />
          ))}
        </div>
      </div>
      
      {/* 滚动提示 */}
      {currentSection === 0 && (
        <div className="absolute -bottom-16 left-1/2 -translate-x-1/2 text-center">
          <div className="animate-float">
            <ChevronDown className="h-6 w-6 text-primary mx-auto mb-1" />
            <p className="text-xs text-gray-600 whitespace-nowrap">滚动查看更多</p>
          </div>
        </div>
      )}
    </div>
  );
};

export default ScrollIndicator;