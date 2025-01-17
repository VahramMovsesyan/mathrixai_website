import React from "react";

import { sicheroSections } from "../model/constants";

import { SicheroSection } from "./SicheroSection/SicheroSection";

export const SicheroSections: React.FC = () => {
  return (
    <>
      {sicheroSections.map((section, index) => (
        <SicheroSection
          key={section.title}
          image={section.image}
          title={section.title}
          text={section.text}
          index={index}
        />
      ))}
    </>
  );
};
