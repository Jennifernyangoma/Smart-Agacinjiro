import { ImageWithFallback } from "./figma/ImageWithFallback";
import { Button } from "./ui/button";
import { Badge } from "./ui/badge";

export interface BillboardProps {
  id: string;
  type: "standard" | "digital" | "large";
  layout: "image-left" | "image-right" | "centered" | "full-image";
  backgroundColor?: string;
  backgroundImage?: string;
  title: string;
  subtitle?: string;
  description?: string;
  ctaText?: string;
  ctaAction?: () => void;
  logo?: string;
  badge?: string;
  accentColor?: string;
  textColor?: string;
}

export function BillboardTemplate({
  type = "standard",
  layout = "centered",
  backgroundColor = "#0066FF",
  backgroundImage,
  title,
  subtitle,
  description,
  ctaText,
  ctaAction,
  logo,
  badge,
  accentColor = "#FF6B35",
  textColor = "#FFFFFF",
}: BillboardProps) {
  const sizeClasses = {
    standard: "w-full aspect-[3/1]",
    digital: "w-full aspect-[16/9]",
    large: "w-full aspect-[2/1]",
  };

  const renderContent = () => {
    const content = (
      <div className="flex flex-col gap-4 z-10 max-w-2xl">
        {badge && (
          <Badge
            className="w-fit px-4 py-1.5"
            style={{ backgroundColor: accentColor, color: "#000" }}
          >
            {badge}
          </Badge>
        )}
        <h1
          className="text-6xl tracking-tight"
          style={{ color: textColor }}
        >
          {title}
        </h1>
        {subtitle && (
          <h2
            className="text-3xl opacity-90"
            style={{ color: textColor }}
          >
            {subtitle}
          </h2>
        )}
        {description && (
          <p
            className="text-xl opacity-80 max-w-xl"
            style={{ color: textColor }}
          >
            {description}
          </p>
        )}
        {ctaText && (
          <Button
            size="lg"
            className="w-fit px-8 py-6 text-xl mt-4"
            style={{
              backgroundColor: accentColor,
              color: "#000",
            }}
            onClick={ctaAction}
          >
            {ctaText}
          </Button>
        )}
      </div>
    );

    if (layout === "centered") {
      return (
        <div className="flex flex-col items-center justify-center text-center h-full p-12">
          {content}
        </div>
      );
    }

    if (layout === "image-left" || layout === "image-right") {
      return (
        <div className={`flex items-center h-full ${layout === "image-right" ? "flex-row-reverse" : ""}`}>
          <div className="flex-1 h-full">
            {backgroundImage && (
              <ImageWithFallback
                src={backgroundImage}
                alt="Billboard visual"
                className="w-full h-full object-cover"
              />
            )}
          </div>
          <div className="flex-1 p-12 flex items-center justify-center">
            {content}
          </div>
        </div>
      );
    }

    return (
      <div className="flex items-center justify-start h-full p-12">
        {content}
      </div>
    );
  };

  return (
    <div
      className={`${sizeClasses[type]} relative overflow-hidden rounded-xl shadow-2xl`}
      style={{
        backgroundColor: layout !== "image-left" && layout !== "image-right" ? backgroundColor : "#fff",
      }}
    >
      {backgroundImage && layout !== "image-left" && layout !== "image-right" && (
        <div
          className="absolute inset-0 bg-cover bg-center opacity-30"
          style={{ backgroundImage: `url(${backgroundImage})` }}
        />
      )}
      {logo && (
        <div className="absolute top-8 left-8 z-20">
          <ImageWithFallback src={logo} alt="Company Logo" className="h-12 w-auto" />
        </div>
      )}
      {renderContent()}
    </div>
  );
}
