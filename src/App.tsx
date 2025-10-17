import { useState, useMemo } from "react";
import { Header } from "./components/Header";
import { ProductCard, Product } from "./components/ProductCard";
import { CartSidebar, CartItem } from "./components/CartSidebar";
import { Button } from "./components/ui/button";
import { Card } from "./components/ui/card";
import { Badge } from "./components/ui/badge";
import { Hammer, Wrench, PaintBucket, Zap, Package, Ruler, ShieldCheck, Truck, CreditCard, HeadphonesIcon, Armchair } from "lucide-react";

export default function App() {
  const [cartItems, setCartItems] = useState<CartItem[]>([]);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState<string>("All");

  const products: Product[] = [
    {
      id: 1,
      name: "Premium Portland Cement - 50kg Bags",
      category: "Cement & Concrete",
      price: 12000,
      unit: "bag",
      image: "https://images.unsplash.com/photo-1756007488823-3db98a11faa5?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjb25zdHJ1Y3Rpb24lMjBtYXRlcmlhbHMlMjBjZW1lbnR8ZW58MXx8fHwxNzYwNjk2MTE3fDA&ixlib=rb-4.1.0&q=80&w=1080",
      inStock: true,
      badge: "Best Seller",
    },
    {
      id: 2,
      name: "Professional Tool Set - 150 Pieces",
      category: "Tools & Equipment",
      price: 85000,
      unit: "set",
      image: "https://images.unsplash.com/photo-1602052793312-b99c2a9ee797?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxoYXJkd2FyZSUyMHRvb2xzJTIwd29ya3Nob3B8ZW58MXx8fHwxNzYwNjAxOTY3fDA&ixlib=rb-4.1.0&q=80&w=1080",
      inStock: true,
      discount: 15,
    },
    {
      id: 3,
      name: "Interior Wall Paint - Premium Finish 20L",
      category: "Paint & Finishing",
      price: 45000,
      unit: "bucket",
      image: "https://images.unsplash.com/photo-1610829029572-11bd35d9c2dc?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwYWludCUyMGJydXNoZXMlMjBzdXBwbGllc3xlbnwxfHx8fDE3NjA2OTYxMTh8MA&ixlib=rb-4.1.0&q=80&w=1080",
      inStock: true,
    },
    {
      id: 4,
      name: "Steel Reinforcement Bars - 12mm (6m)",
      category: "Steel & Metal",
      price: 8500,
      unit: "piece",
      image: "https://images.unsplash.com/photo-1745909247906-123b53b70e06?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzdGVlbCUyMHJvZHMlMjBtZXRhbHxlbnwxfHx8fDE3NjA2OTYxMTl8MA&ixlib=rb-4.1.0&q=80&w=1080",
      inStock: true,
    },
    {
      id: 5,
      name: "Red Clay Bricks - Standard Size",
      category: "Bricks & Blocks",
      price: 250,
      unit: "piece",
      image: "https://images.unsplash.com/photo-1696365070450-43cccd994657?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxicmlja3MlMjB3YWxsJTIwY29uc3RydWN0aW9ufGVufDF8fHx8MTc2MDY5NjEyMHww&ixlib=rb-4.1.0&q=80&w=1080",
      inStock: true,
      badge: "Popular",
    },
    {
      id: 6,
      name: "Cordless Power Drill Kit - 20V",
      category: "Tools & Equipment",
      price: 95000,
      unit: "kit",
      image: "https://images.unsplash.com/photo-1689935421853-cb23a0bc92e4?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwb3dlciUyMGRyaWxsJTIwdG9vbHN8ZW58MXx8fHwxNzYwNjA4MjM0fDA&ixlib=rb-4.1.0&q=80&w=1080",
      inStock: true,
      discount: 20,
      badge: "Hot Deal",
    },
    {
      id: 7,
      name: "PVC Plumbing Pipes & Fittings Set",
      category: "Plumbing",
      price: 35000,
      unit: "set",
      image: "https://images.unsplash.com/photo-1650246363606-a2402ec42b08?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwbHVtYmluZyUyMHBpcGVzJTIwZml0dGluZ3N8ZW58MXx8fHwxNzYwNjk2MTIwfDA&ixlib=rb-4.1.0&q=80&w=1080",
      inStock: true,
    },
    {
      id: 8,
      name: "Electrical Wiring Cables - 2.5mm² (100m)",
      category: "Electrical",
      price: 28000,
      unit: "roll",
      image: "https://images.unsplash.com/photo-1692343421570-649b993c28e0?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxlbGVjdHJpY2FsJTIwd2lyZXMlMjBjYWJsZXN8ZW58MXx8fHwxNzYwNjk2MTIzfDA&ixlib=rb-4.1.0&q=80&w=1080",
      inStock: true,
    },
    {
      id: 9,
      name: "Treated Timber Planks - 2x4x12",
      category: "Wood & Timber",
      price: 15000,
      unit: "piece",
      image: "https://images.unsplash.com/photo-1702180448025-985eb7ded33f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxsdW1iZXIlMjB3b29kJTIwcGxhbmtzfGVufDF8fHx8MTc2MDY4ODIxMXww&ixlib=rb-4.1.0&q=80&w=1080",
      inStock: true,
    },
    {
      id: 10,
      name: "Safety Equipment Bundle (Helmet, Gloves, Boots)",
      category: "Safety Gear",
      price: 42000,
      unit: "set",
      image: "https://images.unsplash.com/photo-1673978483693-9e4be55b2a35?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjb25zdHJ1Y3Rpb24lMjB3b3JrZXIlMjBoZWxtZXR8ZW58MXx8fHwxNzYwNjg4NTAyfDA&ixlib=rb-4.1.0&q=80&w=1080",
      inStock: true,
      badge: "Essential",
    },
    {
      id: 11,
      name: "Ceramic Floor Tiles - Premium Quality",
      category: "Tiles & Flooring",
      price: 18000,
      unit: "box",
      image: "https://images.unsplash.com/photo-1604589977707-d161da2edb0f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx0aWxlcyUyMGZsb29yaW5nJTIwY2VyYW1pY3xlbnwxfHx8fDE3NjA2OTYxMjR8MA&ixlib=rb-4.1.0&q=80&w=1080",
      inStock: true,
      discount: 10,
    },
    {
      id: 12,
      name: "Construction Sand - Washed (1 Tonne)",
      category: "Cement & Concrete",
      price: 25000,
      unit: "tonne",
      image: "https://images.unsplash.com/photo-1618843312876-afbe4c91736d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjb25zdHJ1Y3Rpb24lMjBzaXRlJTIwYnVpbGRpbmd8ZW58MXx8fHwxNzYwNjE3NjM5fDA&ixlib=rb-4.1.0&q=80&w=1080",
      inStock: true,
    },
    {
      id: 13,
      name: "Modern Dining Chairs - Set of 4",
      category: "Furniture & Chairs",
      price: 120000,
      unit: "set",
      image: "https://images.unsplash.com/photo-1696654149334-aa3703479bf7?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb2Rlcm4lMjBkaW5pbmclMjBjaGFpcnN8ZW58MXx8fHwxNzYwNjk2NTU5fDA&ixlib=rb-4.1.0&q=80&w=1080",
      inStock: true,
      badge: "New Arrival",
      discount: 15,
    },
    {
      id: 14,
      name: "Executive Office Chair - Ergonomic Design",
      category: "Furniture & Chairs",
      price: 185000,
      unit: "piece",
      image: "https://images.unsplash.com/photo-1758518727193-a8da31447858?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxleGVjdXRpdmUlMjBvZmZpY2UlMjBjaGFpcnxlbnwxfHx8fDE3NjA2OTY1NjB8MA&ixlib=rb-4.1.0&q=80&w=1080",
      inStock: true,
      badge: "Best Seller",
    },
    {
      id: 15,
      name: "Plastic Outdoor Chairs - Durable (Set of 6)",
      category: "Furniture & Chairs",
      price: 45000,
      unit: "set",
      image: "https://images.unsplash.com/photo-1758720813690-440693cad31b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwbGFzdGljJTIwY2hhaXJzJTIwb3V0ZG9vcnxlbnwxfHx8fDE3NjA2OTY1NjB8MA&ixlib=rb-4.1.0&q=80&w=1080",
      inStock: true,
      badge: "Popular",
    },
    {
      id: 16,
      name: "Premium Wooden Dining Chairs - Classic Style",
      category: "Furniture & Chairs",
      price: 95000,
      unit: "piece",
      image: "https://images.unsplash.com/photo-1702018706865-e5306a8fa007?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx3b29kZW4lMjBjaGFpcnMlMjBmdXJuaXR1cmV8ZW58MXx8fHwxNzYwNjk2NTYxfDA&ixlib=rb-4.1.0&q=80&w=1080",
      inStock: true,
    },
    {
      id: 17,
      name: "Comfortable Office Chair - Mesh Back",
      category: "Furniture & Chairs",
      price: 125000,
      unit: "piece",
      image: "https://images.unsplash.com/photo-1700168333927-023e01cc748f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxvZmZpY2UlMjBjaGFpciUyMGNvbWZvcnRhYmxlfGVufDF8fHx8MTc2MDY5NjU1OXww&ixlib=rb-4.1.0&q=80&w=1080",
      inStock: true,
      discount: 10,
    },
    {
      id: 18,
      name: "Luxury 3-Seater Sofa - Modern Living Room",
      category: "Furniture & Chairs",
      price: 450000,
      unit: "piece",
      image: "https://images.unsplash.com/photo-1759722665935-0967b4e0da93?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzb2ZhJTIwbW9kZXJuJTIwbGl2aW5nfGVufDF8fHx8MTc2MDY5NjU2MXww&ixlib=rb-4.1.0&q=80&w=1080",
      inStock: true,
      badge: "Premium",
      discount: 20,
    },
    {
      id: 19,
      name: "Modern Bar Stools - Kitchen Counter (Set of 2)",
      category: "Furniture & Chairs",
      price: 85000,
      unit: "set",
      image: "https://images.unsplash.com/photo-1682888818718-74b9ffa75907?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxiYXIlMjBzdG9vbHMlMjBraXRjaGVufGVufDF8fHx8MTc2MDY5NjU2MXww&ixlib=rb-4.1.0&q=80&w=1080",
      inStock: true,
    },
    {
      id: 20,
      name: "Elegant Rocking Chair - Relaxation",
      category: "Furniture & Chairs",
      price: 135000,
      unit: "piece",
      image: "https://images.unsplash.com/photo-1548346624-cebe41d2433c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxyb2NraW5nJTIwY2hhaXIlMjByZWxheGluZ3xlbnwxfHx8fDE3NjA2OTY1NjJ8MA&ixlib=rb-4.1.0&q=80&w=1080",
      inStock: true,
      badge: "Hot Deal",
    },
  ];

  const categories = [
    { name: "All", icon: Package },
    { name: "Furniture & Chairs", icon: Armchair },
    { name: "Cement & Concrete", icon: Hammer },
    { name: "Tools & Equipment", icon: Wrench },
    { name: "Paint & Finishing", icon: PaintBucket },
    { name: "Electrical", icon: Zap },
    { name: "Plumbing", icon: Wrench },
    { name: "Steel & Metal", icon: Ruler },
  ];

  const filteredProducts = useMemo(() => {
    let result = products;

    if (selectedCategory !== "All") {
      result = result.filter((p) => p.category === selectedCategory);
    }

    if (searchQuery) {
      result = result.filter(
        (p) =>
          p.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
          p.category.toLowerCase().includes(searchQuery.toLowerCase())
      );
    }

    return result;
  }, [selectedCategory, searchQuery]);

  const handleAddToCart = (product: Product) => {
    setCartItems((prev) => {
      const existing = prev.find((item) => item.id === product.id);
      if (existing) {
        return prev.map((item) =>
          item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item
        );
      }
      return [...prev, { ...product, quantity: 1 }];
    });
    setIsCartOpen(true);
  };

  const handleUpdateQuantity = (id: number, quantity: number) => {
    setCartItems((prev) =>
      prev.map((item) => (item.id === id ? { ...item, quantity } : item))
    );
  };

  const handleRemoveItem = (id: number) => {
    setCartItems((prev) => prev.filter((item) => item.id !== id));
  };

  const cartCount = cartItems.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <div className="min-h-screen bg-gray-50">
      <Header
        cartCount={cartCount}
        onCartClick={() => setIsCartOpen(true)}
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
      />

      {/* Hero Section */}
      <div
        className="relative bg-cover bg-center h-[400px] flex items-center"
        style={{
          backgroundImage:
            "linear-gradient(rgba(0,0,0,0.5), rgba(0,0,0,0.5)), url('https://images.unsplash.com/photo-1618843312876-afbe4c91736d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjb25zdHJ1Y3Rpb24lMjBzaXRlJTIwYnVpbGRpbmd8ZW58MXx8fHwxNzYwNjE3NjM5fDA&ixlib=rb-4.1.0&q=80&w=1080')",
        }}
      >
        <div className="container mx-auto px-4 text-white">
          <div className="max-w-2xl">
            <Badge className="bg-orange-600 text-white mb-4 border-0">
              Rwanda's #1 Building Materials & Furniture Store
            </Badge>
            <h1 className="text-5xl mb-4">Quality Materials & Beautiful Furniture for Every Project</h1>
            <p className="text-xl mb-6 opacity-90">
              From construction materials to modern furniture - Get everything delivered to your doorstep
            </p>
            <Button size="lg" className="bg-orange-600 hover:bg-orange-700 text-white h-14 px-8">
              Shop Now
            </Button>
          </div>
        </div>
      </div>

      {/* Features */}
      <div className="bg-white border-b-2 py-8">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 bg-orange-100 rounded-full flex items-center justify-center flex-shrink-0">
                <Truck className="w-6 h-6 text-orange-600" />
              </div>
              <div>
                <p className="text-sm">Free Delivery</p>
                <p className="text-xs text-gray-500">Orders over 100K</p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 bg-orange-100 rounded-full flex items-center justify-center flex-shrink-0">
                <ShieldCheck className="w-6 h-6 text-orange-600" />
              </div>
              <div>
                <p className="text-sm">Quality Guaranteed</p>
                <p className="text-xs text-gray-500">Certified products</p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 bg-orange-100 rounded-full flex items-center justify-center flex-shrink-0">
                <CreditCard className="w-6 h-6 text-orange-600" />
              </div>
              <div>
                <p className="text-sm">Flexible Payment</p>
                <p className="text-xs text-gray-500">Cash & MoMo</p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 bg-orange-100 rounded-full flex items-center justify-center flex-shrink-0">
                <HeadphonesIcon className="w-6 h-6 text-orange-600" />
              </div>
              <div>
                <p className="text-sm">Expert Support</p>
                <p className="text-xs text-gray-500">24/7 assistance</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Category Filter */}
      <div className="bg-white border-b py-6 sticky top-[120px] z-40 shadow-sm">
        <div className="container mx-auto px-4">
          <div className="flex gap-2 overflow-x-auto pb-2 scrollbar-hide">
            {categories.map((cat) => {
              const Icon = cat.icon;
              return (
                <Button
                  key={cat.name}
                  variant={selectedCategory === cat.name ? "default" : "outline"}
                  className={
                    selectedCategory === cat.name
                      ? "bg-orange-600 hover:bg-orange-700 text-white whitespace-nowrap"
                      : "whitespace-nowrap"
                  }
                  onClick={() => setSelectedCategory(cat.name)}
                >
                  <Icon className="w-4 h-4 mr-2" />
                  {cat.name}
                </Button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Products Grid */}
      <div className="container mx-auto px-4 py-8">
        <div className="mb-6">
          <h2 className="text-2xl mb-2">
            {selectedCategory === "All" ? "All Products" : selectedCategory}
          </h2>
          <p className="text-gray-600">{filteredProducts.length} products available</p>
        </div>

        {filteredProducts.length === 0 ? (
          <Card className="p-12 text-center">
            <p className="text-gray-500">No products found matching your search.</p>
          </Card>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {filteredProducts.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
                onAddToCart={handleAddToCart}
              />
            ))}
          </div>
        )}
      </div>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-12 mt-16">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-4 gap-8">
            <div>
              <h3 className="text-xl mb-4">Smart Agacinjiro</h3>
              <p className="text-gray-400 text-sm">
                Rwanda's trusted source for quality building materials, construction supplies, and modern furniture.
              </p>
            </div>
            <div>
              <h4 className="mb-4">Quick Links</h4>
              <ul className="space-y-2 text-sm text-gray-400">
                <li>About Us</li>
                <li>Products</li>
                <li>Delivery Info</li>
                <li>Contact</li>
              </ul>
            </div>
            <div>
              <h4 className="mb-4">Categories</h4>
              <ul className="space-y-2 text-sm text-gray-400">
                <li>Furniture & Chairs</li>
                <li>Cement & Concrete</li>
                <li>Tools & Equipment</li>
                <li>Paint & Finishing</li>
              </ul>
            </div>
            <div>
              <h4 className="mb-4">Contact Us</h4>
              <ul className="space-y-2 text-sm text-gray-400">
                <li>+250 788 123 456</li>
                <li>info@smartagacinjiro.rw</li>
                <li>Kigali, Rwanda</li>
                <li>KN 3 Ave, Nyarugenge</li>
              </ul>
            </div>
          </div>
          <div className="border-t border-gray-800 mt-8 pt-8 text-center text-sm text-gray-400">
            <p>© 2025 Smart Agacinjiro. All rights reserved.</p>
          </div>
        </div>
      </footer>

      <CartSidebar
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
        items={cartItems}
        onUpdateQuantity={handleUpdateQuantity}
        onRemoveItem={handleRemoveItem}
      />
    </div>
  );
}
