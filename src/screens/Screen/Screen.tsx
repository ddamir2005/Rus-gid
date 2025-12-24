import React from "react";
import { Link } from "react-router-dom";
import { Button } from "../../components/ui/button";
import { Header } from "../../components/Header";

const navigationItems = [
  { label: "Главная", path: "/", active: true },
  { label: "Карта", path: "/map", active: false },
  { label: "Маршруты", path: "/routes", active: false },
];

export const Screen = (): JSX.Element => {
  return (
    <div className="bg-white w-full min-h-screen flex flex-col">
      <Header navigationItems={navigationItems} />

      <main className="flex-1 bg-black flex flex-col items-center justify-center px-4 py-20">
        <h2 className="[font-family:'Segoe_UI-Semibold',Helvetica] font-normal text-white text-[90px] tracking-[0] leading-[normal] text-center mb-8">
          Открой для себя Россию
          <br />
          заново
        </h2>

        <p className="[font-family:'Segoe_UI-Semilight',Helvetica] font-normal text-white text-[35px] tracking-[0] leading-[normal] text-center mb-12">
          Путеводитель по историческим местам и маршрутам
        </p>

        <Link to="/map">
          <Button className="w-[221px] h-12 bg-[#0b031d] hover:bg-[#0b031d]/90 [font-family:'Segoe_UI-Black',Helvetica] font-black text-white text-xl tracking-[0] leading-[normal]">
            Перейти к карте
          </Button>
        </Link>
      </main>
    </div>
  );
};
