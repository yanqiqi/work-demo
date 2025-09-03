import { useEffect, useState } from 'react';

interface FullScreenScrollerProps {
  children: React.ReactNode[];
}

const FullScreenScroller = ({ children }: FullScreenScrollerProps) => {
  const [currentSection, setCurrentSection] = useState(0);
  const [isAnimating, setIsAnimating] = useState(false);
  const [touchStart, setTouchStart] = useState<number | null>(null);
  const [touchEnd, setTouchEnd] = useState<number | null>(null);

  const totalSections = children.length;

  const goToSection = (sectionIndex: number) => {
    if (isAnimating || sectionIndex < 0 || sectionIndex >= totalSections) return;
    
    setIsAnimating(true);
    setCurrentSection(sectionIndex);
    
    setTimeout(() => setIsAnimating(false), 1000);
  };

  const nextSection = () => {
    if (currentSection < totalSections - 1) {
      goToSection(currentSection + 1);
    }
  };

  const prevSection = () => {
    if (currentSection > 0) {
      goToSection(currentSection - 1);
    }
  };

  const minSwipeDistance = 50;

  const handleTouchStart = (e: TouchEvent) => {
    setTouchEnd(null);
    setTouchStart(e.targetTouches[0].clientY);
  };

  const handleTouchMove = (e: TouchEvent) => {
    setTouchEnd(e.targetTouches[0].clientY);
  };

  const handleTouchEnd = () => {
    if (!touchStart || !touchEnd) return;
    
    const distance = touchStart - touchEnd;
    const isDownSwipe = distance > minSwipeDistance;
    const isUpSwipe = distance < -minSwipeDistance;

    if (isDownSwipe && !isAnimating) {
      nextSection();
    }
    if (isUpSwipe && !isAnimating) {
      prevSection();
    }
  };

  useEffect(() => {
    const handleWheel = (e: WheelEvent) => {
      e.preventDefault();
      
      if (isAnimating) return;

      if (e.deltaY > 0) {
        nextSection();
      } else {
        prevSection();
      }
    };

    const handleKeyDown = (e: KeyboardEvent) => {
      if (isAnimating) return;

      switch (e.key) {
        case 'ArrowDown':
        case 'PageDown':
          e.preventDefault();
          nextSection();
          break;
        case 'ArrowUp':
        case 'PageUp':
          e.preventDefault();
          prevSection();
          break;
      }
    };

    window.addEventListener('wheel', handleWheel, { passive: false });
    window.addEventListener('keydown', handleKeyDown);
    window.addEventListener('touchstart', handleTouchStart, { passive: false });
    window.addEventListener('touchmove', handleTouchMove, { passive: false });
    window.addEventListener('touchend', handleTouchEnd);

    return () => {
      window.removeEventListener('wheel', handleWheel);
      window.removeEventListener('keydown', handleKeyDown);
      window.removeEventListener('touchstart', handleTouchStart);
      window.removeEventListener('touchmove', handleTouchMove);
      window.removeEventListener('touchend', handleTouchEnd);
    };
  }, [currentSection, isAnimating]);

  return (
    <div className="fixed inset-0 overflow-hidden">
      {/* Main Content */}
      <div
        className="flex flex-col transition-transform duration-1000 ease-out"
        style={{
          transform: `translateY(-${currentSection * 100}vh)`,
          height: `${totalSections * 100}vh`,
        }}
      >
        {children.map((child, index) => (
          <div
            key={index}
            className="section-fullscreen scroll-section"
            style={{ height: '100vh' }}
          >
            {child}
          </div>
        ))}
      </div>

      {/* Navigation Dots */}
      <nav className="fixed right-6 top-1/2 transform -translate-y-1/2 z-50">
        <div className="flex flex-col space-y-3">
          {children.map((_, index) => (
            <button
              key={index}
              onClick={() => goToSection(index)}
              className={`w-3 h-3 rounded-full border-2 transition-all duration-300 ${
                currentSection === index
                  ? 'bg-primary border-primary scale-125'
                  : 'bg-transparent border-primary/50 hover:border-primary'
              }`}
              disabled={isAnimating}
            />
          ))}
        </div>
      </nav>

      {/* Page Indicator */}
      <div className="fixed bottom-6 left-1/2 transform -translate-x-1/2 z-50">
        <div className="flex items-center space-x-2 px-4 py-2 bg-black/20 backdrop-blur-sm rounded-full">
          <span className="text-primary-foreground text-sm">
            {currentSection + 1} / {totalSections}
          </span>
        </div>
      </div>
    </div>
  );
};

export default FullScreenScroller;