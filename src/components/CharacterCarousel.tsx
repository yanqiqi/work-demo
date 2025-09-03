import { useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { Button } from "./ui/button";
import person1 from "@/assets/person1.png";
import person2 from "@/assets/person2.png";
import person3 from "@/assets/person3.png";
import person4 from "@/assets/person4.png";
import person5 from "@/assets/person5.png";
import person6 from "@/assets/person6.png";
import person7 from "@/assets/person7.png";
import person8 from "@/assets/person8.png";
import person9 from "@/assets/person9.png";
import person10 from "@/assets/person10.png";
import person11 from "@/assets/person11.png";


const characters = [

  {
    id: 1,
    name: "[栾恩杰](https://baike.baidu.com/item/%E6%A0%BE%E6%81%A9%E6%9D%B0/1763248?fromModule=lemma_inlink)",
    title: "月球探索的先锋",
    description: "中国探月工程总设计师，为嫦娥系列任务的成功作出巨大贡献。她的智慧和坚持，让中国人的足迹延伸到太空深处。",
    image: person1,
    year: "2024"
  },
  {
    id: 2,
    name: "[郑钦文](https://baike.baidu.com/item/%E9%83%91%E9%92%A6%E6%96%87/7679103?fromModule=lemma_inlink)",
    title: "中国网球运动员，2024年巴黎奥运会网球女单冠军",
    description: "山海可平，桂冠已揽；你是进攻的火，升腾的箭；红土上的后浪，奥运场的强者。在路的尽头出发，自信冲破壁垒，汗水浇灌梦想，你用球拍向世界展示中国的力量。",
    image: person2,
    year: "2024"
  },
   {
    id: 3,
    name: "[范振喜](https://baike.baidu.com/item/%E8%8[郑钦文](https://baike.baidu.com/item/%E9%83%91%E9%92%A6%E6%96%87/7679103?fromModule=lemma_inlink)C%83%E6%8C%AF%E5%96%9C/7810743?fromModule=lemma_inlink)",
    title: "河北省承德市滦平县周台子村党委书记",
    description: "拔穷根，千钧重担扛在肩，抗病魔，一心为公富乡亲，谋创新，树立乡村振兴的典范，一个新时代的农民铁人，用40年光阴，留住青山，垒起金山，无愧于燕山。",
    image: person3,
    year: "2024"
  },
  {
    id: 4,
    name: "[曲亚波](https://baike.baidu.com/item/%E6%9B%B2%E4%BA%9A%E6%B3%A2/63120942?fromModule=lemma_inlink)",
    title: "吉林省前郭县洪泉乡人民政府民政办公室微机员",
    description: "要改变命运，就站出来向命运挑战，身怀炽爱的女人，守心中诺言，扛肩上责任，不离不弃，无怨无悔，一个人撑起一大家生活的重担，让你比世人更懂什么是幸福。",
    image: person4,
    year: "2024"
  },
  {
    id: 5,
    name: "[吕明玉](https://baike.baidu.com/item/%E5%90%95%E6%98%8E%E7%8E%89/72593?fromModule=lemma_inlink)",
    title: "全国最美志愿者",
    description: "为陌生人两次捐献干细胞，跨越生死；为乡亲们三年驻守薄弱村，走向富裕，扶危济困，热血不冷，聚水成川，初心燎原，你站在时代的前沿，脚下有泥，手上有力，心中有光",
    image: person5,
    year: "2024"
  },
  {
    id: 6,
    name: "[保定学院西部支教群体](https://baike.baidu.com/item/%E4%BF%9D%E5%AE%9A%E5%AD%A6%E9%99%A2%E8%A5%BF%E9%83%A8%E6%94%AF%E6%95%99%E7%BE%A4%E4%BD%93/66315421?fromModule=lemma_inlink)",
    title: "保定学院西部支教群体",
    description: "曾经在城市的校园里苦读，如今到原野的风暴中驰骋，教育的根 锁住流沙，年轻的心点燃梦想，大风刮过山岗，你们已经在祖国最需要的地方，长成一棵大树。",
    image: person6,
    year: "2024"
  },
    {
    id: 7,
    name: "[沈华忠](https://baike.baidu.com/item/%E6%B2%88%E5%8D%8E%E5%BF%A0/60083411?fromModule=lemma_inlink)",
    title: "浙江省舟山市岱山县“浙岱渔11492”船船长",
    description: "一艘大船四面波，东海大洋捕海货，碰到南风转北暴，总有危急难预料，砍两刀，抛蟹笼，一心只为救人命，沈老大，船顶风，镇浪平涛显英雄。",
    image: person7,
    year: "2024"
  },
  {
    id: 8,
    name: "[李东](https://baike.baidu.com/item/%E6%9D%8E%E4%B8%9C/64619688?fromModule=lemma_inlink)",
    title: "湖南省岳阳市岳阳县毛田镇应急办原主任",
    description: "父母的顶梁柱，百姓的主心骨；长路泥泞，你用脚板丈量民情；暴雨将至，你为乡亲们撑起伞，风里来，雨里去，来时总有好消息去时，你带走了人们的思念。",
    image: person8,
    year: "2024"
  },
  {
    id: 9,
    name: "[庞众望](https://baike.baidu.com/item/%E5%BA%9E%E4%BC%97%E6%9C%9B/22024970?fromModule=lemma_inlink)",
    title: "清华大学在读博士生",
    description: "背影留给坎坷，笑容交给阳光，名字里写着责任，步履中充满力量，磨砺过的剑，破茧后的蝶，你一直向前，一直向上，不辜负妈妈的目光，不辜负时代的期望。",
    image: person9,
    year: "2024"
  },
  {
    id: 10,
    name: "[李登月](https://baike.baidu.com/item/%E6%9D%8E%E7%99%BB%E6%9C%88/66314775?fromModule=lemma_inlink)",
    title: "抗战老兵",
    description: "目睹过亲人们的死难，见证了新中国的诞生，半生披着战场的硝烟，一生迈着必胜的步伐，信脚下的土地，信头顶的红星，新时代，强军梦圆，盛世如愿，你还是那个少年。",
    image: person10,
    year: "2024"
  },
  {
    id: 11,
    name: "[刘老庄连](https://baike.baidu.com/item/%E5%88%98%E8%80%81%E5%BA%84%E8%BF%9E/1005063?fromModule=lemma_inlink)",
    title: "中国人民解放军英模部队之一",
    description: "千古敬丰碑",
    image: person11,
    year: "2024"
  },
];

const getName = (name) => {
  let regex = /\[([^\]]+)\]\(([^)]+)\)/;
  let match = name.match(regex);

  return { nameStr:match[1], url: match[2] }
}



const CharacterCarousel = () => {
  const [currentIndex, setCurrentIndex] = useState(0);

  const nextSlide = () => {
    setCurrentIndex((prev) => (prev + 1) % characters.length);
  };

  const prevSlide = () => {
    setCurrentIndex((prev) => (prev - 1 + characters.length) % characters.length);
  };

  const currentCharacter = characters[currentIndex];

  return (
    <section className="slide-page bg-muted">
      <div className="max-w-7xl mx-auto px-4 py-16">
        <h2 className="text-4xl font-bold text-center mb-12 text-primary">
          感动中国人物风采
        </h2>
        
        <div className="relative bg-white rounded-2xl shadow-2xl overflow-hidden">
          <div className="grid md:grid-cols-2 gap-0">
            {/* 人物图片 */}
            <div className="relative h-96 md:h-[500px] overflow-hidden">
              <img
                src={currentCharacter.image}
                alt={getName(currentCharacter.name).nameStr}
                className="w-full h-full object-cover transition-transform duration-500 hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
              <div className="absolute bottom-4 left-4 text-  white">
                <p className="text-sm font-medium">{currentCharacter.year}</p>
              </div>
            </div>

            {/* 人物信息 */}
            <div className="p-8 flex flex-col justify-center">
              <div className="space-y-6">
                <div>
                  <h3 className="text-3xl font-bold text-primary mb-2">
                    <a href={getName(currentCharacter.name).url}> {getName(currentCharacter.name).nameStr}</a>
                  </h3>
                  <p className="text-xl text-secondary font-semibold">
                    {currentCharacter.title}
                  </p>
                </div>
                
                <p className="text-gray-700 leading-relaxed text-lg">
                  {currentCharacter.description}
                </p>

                {/* 指示器 */}
                <div className="flex space-x-2">
                  {characters.map((_, index) => (
                    <div
                      key={index}
                      className={`w-3 h-3 rounded-full transition-colors duration-300 ${
                        index === currentIndex ? 'bg-primary' : 'bg-gray-300'
                      }`}
                    />
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* 切换按钮 */}
          <Button
            variant="outline"
            size="icon"
            className="absolute left-4 top-1/2 -translate-y-1/2 bg-white/90 hover:bg-white shadow-lg border-2 w-12 h-12"
            onClick={prevSlide}
          >
            <ChevronLeft className="h-6 w-6 text-primary" />
          </Button>
          
          <Button
            variant="outline"
            size="icon"
            className="absolute right-4 top-1/2 -translate-y-1/2 bg-white/90 hover:bg-white shadow-lg border-2 w-12 h-12"
            onClick={nextSlide}
          >
            <ChevronRight className="h-6 w-6 text-primary" />
          </Button>
        </div>

        {/* 人物列表 */}
        <div className="grid grid-cols-2 md:grid-cols-5 gap-4 mt-8">
          {characters.map((character, index) => (
            <button
              key={character.id}
              onClick={() => setCurrentIndex(index)}
              className={`character-card p-4 rounded-xl transition-all duration-300 ${
                index === currentIndex 
                  ? 'bg-primary text-white shadow-lg scale-105' 
                  : 'bg-white hover:bg-gray-50'
              }`}
            >
              <img
                src={character.image}
                alt={getName(currentCharacter.name).nameStr}
                className="w-16 h-16 rounded-full mx-auto mb-2 object-cover"
              />
              <p className="text-sm font-medium text-center">{getName(currentCharacter.name).nameStr}</p>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
};


export default CharacterCarousel;