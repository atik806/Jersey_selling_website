import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { JerseyArt } from "@/components/jersey-art";
import { formatPrice, type Product } from "@/lib/catalog";

export function ProductCard({ product, index = 0 }: { product: Product; index?: number }) {
  return <Link href={`/product/${product.slug}`} className="product-card" style={{ animationDelay: `${index * 55}ms` }}><div className="product-image" style={{ backgroundColor: product.palette.background }}>{product.badge && <span className="product-badge">{product.badge}</span>}<JerseyArt product={product}/><span className="product-arrow" aria-hidden="true"><ArrowUpRight size={20}/></span></div><div className="product-info"><div><span className="eyebrow">{product.sport} / {product.collection}</span><h3>{product.name}</h3></div><p>{formatPrice(product.price)}</p></div></Link>;
}
