import { BillboardTemplate, BillboardProps } from "./BillboardTemplate";
import { Card } from "./ui/card";

interface ShowcaseProps {
  billboard: BillboardProps;
  name: string;
  description: string;
}

export function BillboardShowcase({ billboard, name, description }: ShowcaseProps) {
  return (
    <Card className="p-6 space-y-4 bg-white border-2">
      <div>
        <h3 className="text-2xl mb-1">{name}</h3>
        <p className="text-muted-foreground">{description}</p>
      </div>
      <BillboardTemplate {...billboard} />
    </Card>
  );
}
