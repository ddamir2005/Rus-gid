import React, { useState } from "react";
import { Link } from "react-router-dom";
import { Button } from "../../components/ui/button";
import { Header } from "../../components/Header";

const navigationItems = [
  { label: "Главная", path: "/", active: false },
  { label: "Карта", path: "/map", active: false },
  { label: "Маршруты", path: "/routes", active: true },
];

interface RouteCard {
  id: number;
  title: string;
  description: string;
  duration: string;
}

const mockRoutes: RouteCard[] = [
  {
    id: 1,
    title: "Название",
    description: "Описание",
    duration: "Длительность",
  },
  {
    id: 2,
    title: "Название",
    description: "Описание",
    duration: "Длительность",
  },
  {
    id: 3,
    title: "Название",
    description: "Описание",
    duration: "Длительность",
  },
  {
    id: 4,
    title: "Название",
    description: "Описание",
    duration: "Длительность",
  },
  {
    id: 5,
    title: "Название",
    description: "Описание",
    duration: "Длительность",
  },
  {
    id: 6,
    title: "Название",
    description: "Описание",
    duration: "Длительность",
  },
];

export const Routes = (): JSX.Element => {
  const [selectedFilter, setSelectedFilter] = useState<"location" | "activity">("location");
  const [selectedRoute, setSelectedRoute] = useState<number | null>(1);

  return (
    <div className="bg-white w-full min-h-screen flex flex-col">
      <Header navigationItems={navigationItems} />

      <main className="flex-1 bg-[#e0b4b4] bg-opacity-20 flex flex-col p-8">
        <div className="flex gap-4 mb-8">
          <button
            onClick={() => setSelectedFilter("location")}
            className={`px-6 py-2 rounded-full [font-family:'Segoe_UI-Regular',Helvetica] text-base transition-colors ${
              selectedFilter === "location"
                ? "bg-gray-400 text-black"
                : "bg-gray-200 text-black hover:bg-gray-300"
            }`}
          >
            Местоположение
          </button>
          <button
            onClick={() => setSelectedFilter("activity")}
            className={`px-6 py-2 rounded-full [font-family:'Segoe_UI-Regular',Helvetica] text-base transition-colors ${
              selectedFilter === "activity"
                ? "bg-gray-400 text-black"
                : "bg-gray-200 text-black hover:bg-gray-300"
            }`}
          >
            Деятельность
          </button>
        </div>

        <div className="grid grid-cols-3 gap-6">
          {mockRoutes.map((route) => (
            <div
              key={route.id}
              onClick={() => setSelectedRoute(route.id)}
              className={`bg-white rounded-2xl p-6 cursor-pointer transition-all ${
                selectedRoute === route.id
                  ? "border-4 border-blue-500 shadow-lg"
                  : "border border-gray-200 hover:shadow-md"
              }`}
            >
              <h3 className="[font-family:'Segoe_UI-Regular',Helvetica] font-semibold text-black text-lg mb-2">
                {route.title}
              </h3>
              <p className="[font-family:'Segoe_UI-Regular',Helvetica] text-gray-600 text-sm mb-3">
                {route.description}
              </p>
              <p className="[font-family:'Segoe_UI-Regular',Helvetica] text-gray-600 text-sm mb-4">
                {route.duration}
              </p>
              <Link to="/map">
                <Button className="w-full bg-gray-300 text-black hover:bg-gray-400 [font-family:'Segoe_UI-Regular',Helvetica] text-sm">
                  Посмотреть на карте
                </Button>
              </Link>
            </div>
          ))}
        </div>
      </main>
    </div>
  );
};
