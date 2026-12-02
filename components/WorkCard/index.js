import React from "react";
import { assetPath } from "../../utils/assetPath";

const WorkCard = ({ img, name, description, onClick }) => {
  const imageSrc = img.startsWith("/") ? assetPath(img) : img;

  return (
    <div
      className={`flex flex-col tablet:flex-row gap-4 tablet:gap-8 rounded-lg p-2 laptop:p-4 ${
        onClick && "cursor-pointer"
      }`}
      onClick={onClick}
    >
      <div
        className="relative w-full tablet:w-1/2 h-64 tablet:h-80 shrink-0 rounded-lg overflow-hidden border border-gray-200 shadow-lg shadow-gray-500/40 dark:border-slate-700 dark:shadow-slate-300/20"
      >
        <img
          alt={name}
          className="h-full w-full object-cover hover:scale-105 transition-transform duration-300 ease-out"
          src={imageSrc}
        ></img>
      </div>
      <div className="flex flex-col justify-center w-full tablet:flex-1">
        <h2 className="text-2xl tablet:text-3xl font-medium">
          {name ? name : "Project Name"}
        </h2>
        <p className="mt-2 text-lg tablet:text-xl opacity-50">
          {description ? description : "Description"}
        </p>
      </div>
    </div>
  );
};

export default WorkCard;
