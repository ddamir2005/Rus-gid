import React, { useState } from "react";
import { Link } from "react-router-dom";
import { Button } from "../../components/ui/button";
import { Header } from "../../components/Header";
import { InfoCard } from "../../components/InfoCard";

const navigationItems = [
  { label: "Главная", path: "/", active: false },
  { label: "Карта", path: "/map", active: true },
  { label: "Маршруты", path: "/routes", active: false },
];

const typeOptions = [
  "Архитектура",
  "Музеи",
  "Природные объекты",
  "Религиозные объекты",
];

export const Map = (): JSX.Element => {
  const [isTypeOpen, setIsTypeOpen] = useState(false);
  const [selectedType, setSelectedType] = useState<string>("Архитектура");
  const [selectedLocation, setSelectedLocation] = useState<string | null>(null);
  const [showDot, setShowDot] = useState(false);
  const [showInfoCard, setShowInfoCard] = useState(false);

  const handleTypeSelect = (option: string) => {
    setSelectedType(option);
    setIsTypeOpen(false);
    setShowDot(true);
    setShowInfoCard(false); // Close info card when a new type is selected
  };

  return (
    <div className="bg-white w-full min-h-screen flex flex-col">
      <Header navigationItems={navigationItems} />

      <main className="flex-1 bg-[#e0b4b4] bg-opacity-20 flex flex-col p-8">
        <div className="flex gap-4 mb-8">
          <div className="relative">
            <Button
              onClick={() => setIsTypeOpen(!isTypeOpen)}
              className={`px-6 py-2 rounded-full [font-family:'Segoe_UI-Regular',Helvetica] text-base ${
                isTypeOpen
                  ? "bg-black text-white"
                  : "bg-gray-300 text-black hover:bg-gray-400"
              }`}
            >
              Тип
            </Button>
            {isTypeOpen && (
              <div className="absolute top-full left-0 mt-2 bg-gray-200 rounded-lg p-4 w-64 z-20">
                {typeOptions.map((option) => (
                  <Button
                    key={option}
                    onClick={() => handleTypeSelect(option)}
                    className="w-full text-left justify-start mb-2 last:mb-0 bg-white hover:bg-gray-100 text-black"
                  >
                    {option}
                  </Button>
                ))}
              </div>
            )}
          </div>
          <Button
            onClick={() => setSelectedLocation(selectedLocation === "location" ? null : "location")}
            className={`px-6 py-2 rounded-full [font-family:'Segoe_UI-Regular',Helvetica] text-base ${
              selectedLocation === "location"
                ? "bg-black text-white"
                : "bg-gray-300 text-black hover:bg-gray-400"
            }`}
          >
            Местоположение
          </Button>
        </div>

        <div className="flex-1 bg-white rounded-3xl flex items-center justify-center relative">
          {showInfoCard ? (
            <InfoCard onClose={() => setShowInfoCard(false)} />
          ) : (
            <>
              <h2 className="[font-family:'Segoe_UI-Bold',Helvetica] font-bold text-black text-6xl">
                Карта
              </h2>
              {showDot && (
                <div
                  onClick={() => setShowInfoCard(true)}
                  className="absolute bg-red-500 w-6 h-6 rounded-full cursor-pointer"
                  style={{ top: "50%", right: "30%" }}
                ></div>
              )}
            </>
          )}
        </div>
      </main>
    </div>
  );
};
