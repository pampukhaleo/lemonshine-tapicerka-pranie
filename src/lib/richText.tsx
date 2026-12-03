import React from "react";
import { Link } from "react-router-dom";

// Renderuje **pogrubienie** i [tekst](/link/) w treściach z plików danych.
export const RichText = ({ text }: { text: string }) => {
  const parts = text.split(/(\*\*.+?\*\*|\[.+?\]\(.+?\))/g).filter(Boolean);
  return (
    <>
      {parts.map((part, i) => {
        const bold = part.match(/^\*\*(.+)\*\*$/);
        if (bold) return <strong key={i}>{bold[1]}</strong>;
        const link = part.match(/^\[(.+)\]\((.+)\)$/);
        if (link)
          return (
            <Link key={i} to={link[2]} className="text-mint-700 underline underline-offset-2 hover:text-mint-800">
              {link[1]}
            </Link>
          );
        return <React.Fragment key={i}>{part}</React.Fragment>;
      })}
    </>
  );
};

export default RichText;
