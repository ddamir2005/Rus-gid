import React from "react";
import { Button } from "./ui/button";
import { Star } from "lucide-react";

interface InfoCardProps {
  onClose: () => void;
}

const reviews = [
  {
    rating: 4,
    content: "Очень красивое место, всем советую!",
    author: "Анна",
  },
  {
    rating: 5,
    content: "Прекрасный вид, отличные фото получаются.",
    author: "Иван",
  },
  {
    rating: 3,
    content: "Было много людей, но в целом неплохо.",
    author: "Мария",
  },
];

export const InfoCard = ({ onClose }: InfoCardProps): JSX.Element => {
  return (
    <div className="absolute inset-0 bg-white p-8 overflow-y-auto">
      <Button onClick={onClose} className="absolute top-4 right-4">
        X
      </Button>
      <div className="mb-8">
        <h3 className="text-2xl font-bold mb-4">Название объекта</h3>
        <p><span className="font-semibold">Фото:</span> [здесь будет фото]</p>
        <p><span className="font-semibold">Адрес:</span> ул. Примерная, д. 1</p>
        <p><span className="font-semibold">Часы:</span> 10:00 - 18:00</p>
        <p><span className="font-semibold">Цена:</span> 500 руб.</p>
        <p className="mt-4"><span className="font-semibold">Описание:</span> Очень интересный и красивый объект, который стоит посетить.</p>
        <div className="flex items-center mt-4">
          <span className="font-semibold">Рейтинг:</span>
          <div className="flex ml-2">
            {[...Array(5)].map((_, i) => (
              <Star key={i} className={`h-5 w-5 ${i < 4 ? "text-yellow-400 fill-current" : "text-gray-300"}`} />
            ))}
          </div>
        </div>
      </div>

      <div>
        <h3 className="text-2xl font-bold mb-4 text-center">Отзывы</h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {reviews.map((review, index) => (
            <div key={index} className="bg-[#fceeee] p-4 rounded-lg">
              <div className="flex mb-2">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className={`h-5 w-5 ${i < review.rating ? "text-yellow-400 fill-current" : "text-gray-300"}`} />
                ))}
              </div>
              <p className="mb-2">"{review.content}"</p>
              <p className="text-right font-semibold">- {review.author}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
