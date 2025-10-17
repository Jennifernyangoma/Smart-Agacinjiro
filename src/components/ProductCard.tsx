import { ShoppingCart, Heart } from "lucide-react";
import { Button } from "./ui/button";
import { Badge } from "./ui/badge";
import { Card } from "./ui/card";
import { ImageWithFallback } from "./figma/ImageWithFallback";

export interface Product {
  id: number;
  name: string;
  category: string;
  price: number;
  unit: string;
  image: string;
  inStock: boolean;
  discount?: number;
  badge?: string;
}

interface ProductCardProps {
  product: Product;
  onAddToCart: (product: Product) => void;
}

export function ProductCard({ product, onAddToCart }: ProductCardProps) {
  const discountedPrice = product.discount
    ? product.price - (product.price * product.discount) / 100
    : product.price;

  return (
    <Card className="group overflow-hidden hover:shadow-xl transition-all duration-300 bg-white border-2">
      <div className="relative aspect-square overflow-hidden bg-gray-100">
        <ImageWithFallback
          src={product.image}
          alt={product.name}
          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
        />
        {product.badge && (
          <Badge className="absolute top-3 left-3 bg-orange-500 text-white border-0">
            {product.badge}
          </Badge>
        )}
        {product.discount && (
          <Badge className="absolute top-3 right-3 bg-red-600 text-white border-0">
            -{product.discount}%
          </Badge>
        )}
        <Button
          size="icon"
          variant="ghost"
          className="absolute top-3 right-3 opacity-0 group-hover:opacity-100 transition-opacity bg-white/90 hover:bg-white"
        >
          <Heart className="w-4 h-4" />
        </Button>
      </div>

      <div className="p-4 space-y-3">
        <div>
          <p className="text-xs text-orange-600 uppercase tracking-wide">
            {product.category}
          </p>
          <h3 className="text-lg mt-1 line-clamp-2">{product.name}</h3>
        </div>

        <div className="flex items-baseline gap-2">
          {product.discount ? (
            <>
              <span className="text-2xl text-orange-600">
                {discountedPrice.toLocaleString()} RWF
              </span>
              <span className="text-sm text-gray-400 line-through">
                {product.price.toLocaleString()} RWF
              </span>
            </>
          ) : (
            <span className="text-2xl text-orange-600">
              {product.price.toLocaleString()} RWF
            </span>
          )}
          <span className="text-sm text-gray-500">/{product.unit}</span>
        </div>

        <div className="pt-2">
          {product.inStock ? (
            <Button
              onClick={() => onAddToCart(product)}
              className="w-full bg-orange-600 hover:bg-orange-700 text-white"
            >
              <ShoppingCart className="w-4 h-4 mr-2" />
              Add to Cart
            </Button>
          ) : (
            <Button disabled className="w-full" variant="secondary">
              Out of Stock
            </Button>
          )}
        </div>
      </div>
    </Card>
  );
}
