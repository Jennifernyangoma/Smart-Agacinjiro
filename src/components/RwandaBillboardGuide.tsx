import { Card } from "./ui/card";
import { Badge } from "./ui/badge";
import { CheckCircle2, AlertCircle, Lightbulb, Globe, Palette, Type, Eye, MapPin } from "lucide-react";

export function RwandaBillboardGuide() {
  const bestPractices = [
    {
      icon: Eye,
      title: "Keep It Simple",
      description: "3-5 seconds visibility: Use 7 words or less for your main message. Drivers need to read quickly.",
      tip: "✓ DO: 'Visit Rwanda - Land of a Thousand Hills' | ✗ DON'T: Long paragraphs",
    },
    {
      icon: Type,
      title: "Large, Bold Typography",
      description: "Text must be readable from 100+ meters away. Use high contrast and sans-serif fonts.",
      tip: "Minimum font size should be visible from the average traffic speed in the area.",
    },
    {
      icon: Palette,
      title: "Use Rwanda's Colors Wisely",
      description: "Rwanda flag colors (Blue #00A1DE, Yellow #FAD201, Green #26953A) create national pride and recognition.",
      tip: "Blue = sky/peace, Yellow = economic development, Green = prosperity/nature",
    },
    {
      icon: Globe,
      title: "Language Considerations",
      description: "Rwanda has 4 official languages. Choose based on your target audience and location.",
      tip: "Kinyarwanda (most spoken), English (business), French (formal), Swahili (trade)",
    },
    {
      icon: MapPin,
      title: "Location Matters",
      description: "Consider placement: Kigali vs rural areas, traffic direction, sight lines, and local regulations.",
      tip: "Premium locations: Airport road, downtown Kigali, major highways like RN1, RN3",
    },
    {
      icon: Lightbulb,
      title: "Call-to-Action",
      description: "Include one clear action: phone number, website, or location. Make it memorable and easy.",
      tip: "Use short codes (e.g., *182#) or easy-to-remember numbers popular in Rwanda",
    },
  ];

  const culturalConsiderations = [
    {
      title: "Visual Pride",
      description: "Rwandans are proud of their country's progress, cleanliness, and innovation. Showcase modernity while respecting tradition.",
      color: "blue",
    },
    {
      title: "Family & Community",
      description: "Messages emphasizing family values, community development, and collective progress resonate strongly.",
      color: "green",
    },
    {
      title: "Aspirational Messaging",
      description: "Rwanda's vision is forward-looking. Show how your product/service contributes to development and progress.",
      color: "purple",
    },
    {
      title: "Cleanliness Standards",
      description: "Rwanda is known for being clean. Ensure billboard is well-maintained, as damaged ads reflect poorly on your brand.",
      color: "yellow",
    },
  ];

  const regulations = [
    "Billboards must comply with City of Kigali urban planning regulations",
    "Environmental impact assessments may be required for large installations",
    "No plastic bags or banned materials in billboard construction (Rwanda banned plastic bags in 2008)",
    "Regular maintenance is required - damaged/faded billboards must be repaired or removed",
    "Size and placement restrictions apply, especially in heritage and residential areas",
  ];

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="text-center space-y-4">
        <Badge className="bg-gradient-to-r from-[#00A1DE] via-[#FAD201] to-[#26953A] text-white border-0 px-4 py-2">
          Rwanda Billboard Design Guide
        </Badge>
        <h2 className="text-5xl bg-gradient-to-r from-[#00A1DE] via-[#26953A] to-[#FAD201] bg-clip-text text-transparent">
          Create Effective Billboards for Rwanda
        </h2>
        <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
          Learn the best practices, cultural insights, and regulations for designing impactful billboards 
          in Rwanda's dynamic market. From Kigali to the countryside.
        </p>
      </div>

      {/* Best Practices Grid */}
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        {bestPractices.map((practice, index) => {
          const Icon = practice.icon;
          return (
            <Card key={index} className="p-6 hover:shadow-lg transition-shadow border-2">
              <div className="flex items-start gap-4">
                <div className="p-3 bg-gradient-to-br from-blue-500 to-blue-600 text-white rounded-lg shrink-0">
                  <Icon className="w-6 h-6" />
                </div>
                <div className="space-y-2">
                  <h4 className="text-lg">{practice.title}</h4>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    {practice.description}
                  </p>
                  <div className="mt-3 p-3 bg-blue-50 rounded-lg border border-blue-200">
                    <p className="text-xs text-blue-900">{practice.tip}</p>
                  </div>
                </div>
              </div>
            </Card>
          );
        })}
      </div>

      {/* Cultural Considerations */}
      <Card className="p-8 bg-gradient-to-br from-slate-50 to-white border-2">
        <div className="flex items-center gap-3 mb-6">
          <div className="p-3 bg-gradient-to-br from-green-500 to-green-600 text-white rounded-lg">
            <Globe className="w-6 h-6" />
          </div>
          <h3 className="text-2xl">Cultural Considerations for Rwanda</h3>
        </div>
        <div className="grid md:grid-cols-2 gap-4">
          {culturalConsiderations.map((item, index) => (
            <div key={index} className="flex items-start gap-3 p-4 bg-white rounded-lg border-2">
              <CheckCircle2 className={`w-5 h-5 shrink-0 mt-1 ${
                item.color === 'blue' ? 'text-blue-600' :
                item.color === 'green' ? 'text-green-600' :
                item.color === 'purple' ? 'text-purple-600' :
                'text-yellow-600'
              }`} />
              <div>
                <h5 className="mb-1">{item.title}</h5>
                <p className="text-sm text-muted-foreground">{item.description}</p>
              </div>
            </div>
          ))}
        </div>
      </Card>

      {/* Regulations */}
      <Card className="p-8 bg-gradient-to-br from-yellow-50 to-white border-2 border-yellow-200">
        <div className="flex items-center gap-3 mb-6">
          <div className="p-3 bg-gradient-to-br from-yellow-500 to-yellow-600 text-white rounded-lg">
            <AlertCircle className="w-6 h-6" />
          </div>
          <h3 className="text-2xl">Important Regulations & Guidelines</h3>
        </div>
        <div className="space-y-3">
          {regulations.map((rule, index) => (
            <div key={index} className="flex items-start gap-3 p-4 bg-white rounded-lg border">
              <div className="w-6 h-6 rounded-full bg-yellow-100 text-yellow-700 flex items-center justify-center shrink-0 mt-0.5">
                <span className="text-xs">{index + 1}</span>
              </div>
              <p className="text-sm">{rule}</p>
            </div>
          ))}
        </div>
      </Card>

      {/* Quick Tips */}
      <div className="grid md:grid-cols-3 gap-4">
        <Card className="p-6 bg-gradient-to-br from-[#00A1DE] to-[#0080b3] text-white border-0">
          <h4 className="mb-2 flex items-center gap-2">
            <Lightbulb className="w-5 h-5" />
            Color Psychology
          </h4>
          <p className="text-sm opacity-90">
            Use Rwanda's national colors to evoke patriotism. Blue for trust, green for growth, yellow for optimism.
          </p>
        </Card>
        
        <Card className="p-6 bg-gradient-to-br from-[#26953A] to-[#1e7a2e] text-white border-0">
          <h4 className="mb-2 flex items-center gap-2">
            <Type className="w-5 h-5" />
            Typography Tips
          </h4>
          <p className="text-sm opacity-90">
            Sans-serif fonts work best. Popular choices: Arial Black, Helvetica Bold, or Futura for maximum readability.
          </p>
        </Card>
        
        <Card className="p-6 bg-gradient-to-br from-[#FAD201] to-[#d4b001] text-black border-0">
          <h4 className="mb-2 flex items-center gap-2">
            <MapPin className="w-5 h-5" />
            Prime Locations
          </h4>
          <p className="text-sm opacity-90">
            Kigali Airport Road, KN3 Ave, RN1 Highway, and downtown CBD areas offer highest visibility and traffic.
          </p>
        </Card>
      </div>
    </div>
  );
}
