
import Button from "../Elements/Button";
import type { CardProps } from "../../types/Globaltypes";

export default function Card({ title, description, message }: CardProps) {
  const handleClick = () => {
    alert(message);
  };

  return (
  <div className="w-full max-w-md mx-auto my-8 p-8 bg-white rounded-2xl border border-gray-100 shadow-lg hover:shadow-2xl hover:-translate-y-2 transition-all duration-300">


      <div className="flex flex-col items-center text-center gap-4">

        <h2 className="text-4xl font-extrabold text-gray-800 tracking-tight">
          {title}
        </h2>

        <div className="w-16 h-1 bg-green-500 rounded-full"></div>

        <p className="text-gray-500 text-base leading-relaxed">
          {description}
        </p>

        {/* Reusable Button */}
        <Button
          title="Explore More"
          onClick={handleClick}
          className="bg-green-600 hover:bg-green-700 text-white font-semibold px-8 py-3 rounded-full shadow-md hover:shadow-lg hover:scale-105 transition-all duration-300"
        />

      </div>
    </div>
  );
}


