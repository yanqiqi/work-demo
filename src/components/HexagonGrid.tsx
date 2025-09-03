import { useState } from "react";
import hexagonData from "@/assets/character.json"


const getName = (name) => {
  let regex = /\[([^\]]+)\]\(([^)]+)\)/;
  let match = name.match(regex);

  return { nameStr:match[1], url: match[2] }
}

// 单个六边形组件
  function Hexagon({ person, index, setSelectedPerson }) {
      return (
          <div
            key={person.id}
            className={`relative cursor-pointer group}`}
            onMouseEnter={() => setSelectedPerson(person)}
            >
            <div className="hexagon overflow-hidden ">
              <img
                src={person.image}
                alt={getName(person.name).nameStr}
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                <div className="text-center text-white">
                  <h4 className="font-bold text-lg">{getName(person.name).nameStr}</h4>
                  <p className="text-sm">{person.title}</p>
                </div>
              </div>
            </div>
          </div>
      );
  }

// 蜂巢行组件
  function HoneycombRow({ persons, isEven,setSelectedPerson }) {
      return (
          <div className={`honeycomb-row ${isEven ? 'even' : ''}`}>
              {persons.map((person, index) => (
                  <Hexagon 
                      index = {index}
                      person = {person}
                      setSelectedPerson={setSelectedPerson }
                  />
              ))}
          </div>
      );
  }

const HexagonGrid = () => {
  const [selectedPerson, setSelectedPerson] = useState<typeof hexagonData[0] | null>(null);
  const HoneycombRows = [];
  const itemsPerRow = 4;

  for (let i = 0; i < hexagonData.length; i += itemsPerRow) {
        HoneycombRows.push(hexagonData.slice(i, i + itemsPerRow));
    }
  
  return (
    <section className="slide-page bg-gradient-to-br from-background to-muted">
      <div className="mx-auto px-4 py-16">
        <h2 className="text-4xl font-bold text-center mb-16 text-primary">
          感动中国人物群像
        </h2>
        <div className="flex flex-col lg:flex-row gap-36 items-start">
          {/* 六边形网格 */}
          <div className="flex-1">
            <div className="justify-items-center  honeycomb ">
              {HoneycombRows.map((row, index) => (
                 <HoneycombRow 
                      key={index}
                      persons ={row}
                      isEven={index % 2 === 1}
                      setSelectedPerson = {setSelectedPerson}
                  />
              ))}
            </div>
          </div>

          {/* 详细信息面板 */}
          <div className="lg:w-1/2 bg-white rounded-2xl shadow-2xl p-8 min-h-[500px] detailBord">
            {selectedPerson ? (
              <div className="space-y-6">
                <div className="flex items-center space-x-4">
                  <img
                    src={selectedPerson.image}
                    alt={getName(selectedPerson.name).nameStr}
                    className="w-20 h-20 rounded-full object-cover border-4 border-primary"
                  />
                  <div>
                    <h3 className="text-2xl font-bold text-primary">
                      {getName(selectedPerson.name).nameStr}
                    </h3>
                    <p className="text-lg text-secondary font-semibold">
                      {selectedPerson.title}
                    </p>
                  </div>
                </div>
                
                <div className="space-y-4">
                  <div>
                    <h4 className="text-lg font-semibold text-gray-800 mb-2">事迹介绍</h4>
                    <p className="text-gray-700 leading-relaxed">
                      {selectedPerson.description}
                    </p>
                  </div>
                  
                  <div className="bg-muted rounded-lg p-4">
                    <h4 className="text-lg font-semibold text-primary mb-2">主要成就</h4>
                    <p className="text-gray-700 font-medium">
                      {selectedPerson.description}
                    </p>
                  </div>
                </div>
              </div>
            ) : (
              <div className="flex items-center justify-center h-full text-center">
                <div className="space-y-4">
                  <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto">
                    <span className="text-2xl">👆</span>
                  </div>
                  <p className="text-gray-500 text-lg">
                    将鼠标悬停在人物头像上
                    <br />
                    查看详细事迹介绍
                  </p>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};



export default HexagonGrid;