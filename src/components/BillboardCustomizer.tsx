import { useState } from "react";
import { BillboardTemplate } from "./BillboardTemplate";
import { Card } from "./ui/card";
import { Label } from "./ui/label";
import { Input } from "./ui/input";
import { Textarea } from "./ui/textarea";
import { Button } from "./ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "./ui/select";
import { Palette, Layout, Download } from "lucide-react";

export function BillboardCustomizer() {
  const [config, setConfig] = useState({
    title: "Visit Rwanda",
    subtitle: "Land of a Thousand Hills",
    description: "Discover breathtaking landscapes and wildlife",
    ctaText: "Book Now",
    badge: "EXPLORE",
    backgroundColor: "#00A1DE",
    accentColor: "#FAD201",
    textColor: "#FFFFFF",
    layout: "centered" as "centered" | "image-left" | "image-right" | "full-image",
    type: "standard" as "standard" | "digital" | "large",
  });

  const rwandaColorPresets = [
    { name: "Rwanda Blue", bg: "#00A1DE", accent: "#FAD201", text: "#FFFFFF" },
    { name: "Rwanda Green", bg: "#26953A", accent: "#FAD201", text: "#FFFFFF" },
    { name: "Rwanda Gold", bg: "#FAD201", accent: "#00A1DE", text: "#000000" },
    { name: "Night Sky", bg: "#1a1a2e", accent: "#00A1DE", text: "#FFFFFF" },
    { name: "Sunset", bg: "#FF6B35", accent: "#FAD201", text: "#FFFFFF" },
  ];

  const layouts = [
    { value: "centered", label: "Centered", desc: "Best for bold messages" },
    { value: "image-left", label: "Image Left", desc: "Visual + text split" },
    { value: "image-right", label: "Image Right", desc: "Text + visual split" },
    { value: "full-image", label: "Full Image", desc: "Text overlay" },
  ];

  const handleInputChange = (field: string, value: string) => {
    setConfig((prev) => ({ ...prev, [field]: value }));
  };

  const applyPreset = (preset: typeof rwandaColorPresets[0]) => {
    setConfig((prev) => ({
      ...prev,
      backgroundColor: preset.bg,
      accentColor: preset.accent,
      textColor: preset.text,
    }));
  };

  return (
    <div className="space-y-6">
      <Card className="p-6 bg-gradient-to-br from-blue-50 to-purple-50 border-2">
        <div className="flex items-center gap-3 mb-4">
          <div className="p-3 bg-gradient-to-br from-blue-600 to-purple-600 text-white rounded-lg">
            <Palette className="w-6 h-6" />
          </div>
          <div>
            <h3 className="text-2xl">Interactive Billboard Customizer</h3>
            <p className="text-sm text-muted-foreground">
              Design your own billboard and see it come to life in real-time
            </p>
          </div>
        </div>
      </Card>

      <div className="grid lg:grid-cols-2 gap-6">
        {/* Controls */}
        <Card className="p-6 space-y-6 h-fit">
          <div>
            <h4 className="mb-4 flex items-center gap-2">
              <Layout className="w-5 h-5" />
              Billboard Settings
            </h4>

            {/* Layout Type */}
            <div className="space-y-2 mb-4">
              <Label>Layout Style</Label>
              <Select
                value={config.layout}
                onValueChange={(value) => handleInputChange("layout", value)}
              >
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {layouts.map((layout) => (
                    <SelectItem key={layout.value} value={layout.value}>
                      {layout.label} - {layout.desc}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            {/* Billboard Type */}
            <div className="space-y-2 mb-4">
              <Label>Billboard Size</Label>
              <Select
                value={config.type}
                onValueChange={(value) => handleInputChange("type", value)}
              >
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="standard">Standard (3:1 ratio)</SelectItem>
                  <SelectItem value="digital">Digital (16:9 ratio)</SelectItem>
                  <SelectItem value="large">Large (2:1 ratio)</SelectItem>
                </SelectContent>
              </Select>
            </div>

            {/* Content */}
            <div className="space-y-4">
              <div>
                <Label htmlFor="title">Main Title *</Label>
                <Input
                  id="title"
                  value={config.title}
                  onChange={(e) => handleInputChange("title", e.target.value)}
                  placeholder="Keep it short (3-5 words)"
                  maxLength={50}
                />
                <p className="text-xs text-muted-foreground mt-1">
                  {config.title.length}/50 characters
                </p>
              </div>

              <div>
                <Label htmlFor="subtitle">Subtitle</Label>
                <Input
                  id="subtitle"
                  value={config.subtitle}
                  onChange={(e) => handleInputChange("subtitle", e.target.value)}
                  placeholder="Supporting message"
                  maxLength={60}
                />
              </div>

              <div>
                <Label htmlFor="description">Description</Label>
                <Textarea
                  id="description"
                  value={config.description}
                  onChange={(e) => handleInputChange("description", e.target.value)}
                  placeholder="Brief details (optional)"
                  maxLength={100}
                  rows={2}
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="badge">Badge Text</Label>
                  <Input
                    id="badge"
                    value={config.badge}
                    onChange={(e) => handleInputChange("badge", e.target.value)}
                    placeholder="NEW, SALE, etc."
                    maxLength={20}
                  />
                </div>
                <div>
                  <Label htmlFor="cta">Call-to-Action</Label>
                  <Input
                    id="cta"
                    value={config.ctaText}
                    onChange={(e) => handleInputChange("ctaText", e.target.value)}
                    placeholder="Learn More, etc."
                    maxLength={25}
                  />
                </div>
              </div>
            </div>
          </div>

          {/* Color Presets */}
          <div>
            <h5 className="mb-3">Rwanda Color Presets</h5>
            <div className="grid grid-cols-2 gap-2">
              {rwandaColorPresets.map((preset, index) => (
                <Button
                  key={index}
                  variant="outline"
                  onClick={() => applyPreset(preset)}
                  className="justify-start gap-2 h-auto py-2"
                >
                  <div className="flex gap-1">
                    <div
                      className="w-4 h-4 rounded-full border"
                      style={{ backgroundColor: preset.bg }}
                    />
                    <div
                      className="w-4 h-4 rounded-full border"
                      style={{ backgroundColor: preset.accent }}
                    />
                  </div>
                  <span className="text-sm">{preset.name}</span>
                </Button>
              ))}
            </div>
          </div>

          {/* Custom Colors */}
          <div className="grid grid-cols-3 gap-4">
            <div>
              <Label htmlFor="bg">Background</Label>
              <div className="flex gap-2 items-center">
                <Input
                  id="bg"
                  type="color"
                  value={config.backgroundColor}
                  onChange={(e) => handleInputChange("backgroundColor", e.target.value)}
                  className="h-10 w-16 p-1 cursor-pointer"
                />
                <Input
                  type="text"
                  value={config.backgroundColor}
                  onChange={(e) => handleInputChange("backgroundColor", e.target.value)}
                  className="flex-1 text-xs"
                />
              </div>
            </div>
            <div>
              <Label htmlFor="accent">Accent</Label>
              <div className="flex gap-2 items-center">
                <Input
                  id="accent"
                  type="color"
                  value={config.accentColor}
                  onChange={(e) => handleInputChange("accentColor", e.target.value)}
                  className="h-10 w-16 p-1 cursor-pointer"
                />
                <Input
                  type="text"
                  value={config.accentColor}
                  onChange={(e) => handleInputChange("accentColor", e.target.value)}
                  className="flex-1 text-xs"
                />
              </div>
            </div>
            <div>
              <Label htmlFor="text">Text</Label>
              <div className="flex gap-2 items-center">
                <Input
                  id="text"
                  type="color"
                  value={config.textColor}
                  onChange={(e) => handleInputChange("textColor", e.target.value)}
                  className="h-10 w-16 p-1 cursor-pointer"
                />
                <Input
                  type="text"
                  value={config.textColor}
                  onChange={(e) => handleInputChange("textColor", e.target.value)}
                  className="flex-1 text-xs"
                />
              </div>
            </div>
          </div>

          <Button className="w-full" size="lg">
            <Download className="w-4 h-4 mr-2" />
            Export Design Specs
          </Button>
        </Card>

        {/* Preview */}
        <div className="space-y-4">
          <Card className="p-4 bg-gradient-to-br from-green-50 to-blue-50 border-2">
            <h4 className="mb-2">Live Preview</h4>
            <p className="text-sm text-muted-foreground">
              This is how your billboard will look. Make adjustments on the left.
            </p>
          </Card>

          <BillboardTemplate
            id="preview"
            type={config.type}
            layout={config.layout}
            backgroundColor={config.backgroundColor}
            title={config.title}
            subtitle={config.subtitle}
            description={config.description}
            ctaText={config.ctaText}
            badge={config.badge}
            accentColor={config.accentColor}
            textColor={config.textColor}
          />

          {/* Tips */}
          <Card className="p-4 bg-yellow-50 border-yellow-200">
            <h5 className="mb-2 flex items-center gap-2">
              💡 Quick Tips
            </h5>
            <ul className="text-sm space-y-1 text-muted-foreground">
              <li>• Keep main title under 7 words for quick readability</li>
              <li>• Use high contrast between text and background</li>
              <li>• Test colors under different lighting conditions</li>
              <li>• Include only one clear call-to-action</li>
              <li>• Consider your audience's language preference</li>
            </ul>
          </Card>
        </div>
      </div>
    </div>
  );
}
