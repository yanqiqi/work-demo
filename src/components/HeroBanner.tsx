import { cn } from "@/lib/utils";

const HeroBanner = () => {
  return (
    <section className="slide-page">
      {/* 大红色横幅 Banner */}
      <div className="banner-china w-full py-8 px-4">
        <div className="max-w-7xl mx-auto text-center">
          <h1 className="text-5xl md:text-7xl font-bold text-white mb-4 animate-fade-up">
            感动中国
          </h1>
          <h2 className="text-2xl md:text-3xl text-white/90 font-semibold animate-fade-up">
            2024年度人物颁奖盛典
          </h2>
        </div>
      </div>

      {/* 白底文本框 */}
      <div className="flex-1 flex items-center justify-center bg-background px-4 py-12">
        <div className="max-w-4xl w-[70%] bg-white border-2 border-border rounded-lg p-8 shadow-lg animate-fade-up">
          <p className="text-lg leading-relaxed text-foreground text-center">
            《感动中国2024年度人物颁奖盛典》人物评选紧扣新时代国家发展主旋律，兼顾平凡人物的感人故事。获奖者从各行各业中走来，从我们身边走来，其中有穿越抗战烽火的老战士，为中国探月工程作出巨大贡献的科学家，有奥运会上勇创佳绩的运动员，扎根西部用教育托起孩子梦想的支教者，还有在风浪中舍利取义英勇救人的渔船船长。
            <span className="text-primary font-semibold block mt-4">
              用梦想托起梦想，用力量激荡力量！
            </span>
          </p>
        </div>
      </div>
    </section>
  );
};

export default HeroBanner;