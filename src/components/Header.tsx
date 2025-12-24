import React from "react";
import { Link } from "react-router-dom";
import { Input } from "./ui/input";

interface NavItem {
  label: string;
  path: string;
  active: boolean;
}

interface HeaderProps {
  navigationItems: NavItem[];
}

export const Header = ({ navigationItems }: HeaderProps): JSX.Element => {
  return (
    <header className="bg-white w-full h-[142px] flex items-center justify-between px-[26px] relative z-10">
      <Link to="/">
        <h1 className="[font-family:'Segoe_UI-Bold',Helvetica] font-bold text-black text-[50px] tracking-[0] leading-[normal]">
          Русь-Гид
        </h1>
      </Link>

      <nav className="flex gap-11">
        {navigationItems.map((item, index) => (
          <Link
            key={index}
            to={item.path}
            className={`[font-family:'Segoe_UI-Regular',Helvetica] font-normal text-black text-3xl tracking-[0] leading-[normal] ${
              item.active ? "underline" : ""
            }`}
          >
            {item.label}
          </Link>
        ))}
      </nav>

      <div className="flex items-center gap-4">
        <div className="relative">
          <Input
            placeholder="Поиск"
            className="w-[315px] h-[92px] bg-[#e0b4b4] opacity-[0.42] rounded-[20px] border-0 [font-family:'Segoe_UI-Light',Helvetica] font-light text-black text-[40px] pl-6"
          />
          <img
            src="/magnifyiing-glass--1--1.png"
            alt="Search"
            className="absolute right-[9px] top-[calc(50%+20px)] -translate-y-1/2 w-[50px] h-[49px]"
          />
        </div>
      </div>
    </header>
  );
};
