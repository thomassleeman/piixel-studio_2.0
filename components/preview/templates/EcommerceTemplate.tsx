// E-commerce Preview Template
// Shows how the design system looks in an e-commerce layout

"use client";

import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

export function EcommerceTemplate() {
  return (
    <div className="min-h-screen" style={{ backgroundColor: "var(--background-color)" }}>
      {/* Header */}
      <header
        className="border-b px-6 py-4"
        style={{ borderColor: "var(--border-color, #e5e7eb)" }}
      >
        <div className="flex items-center justify-between">
          <h1
            className="font-bold text-2xl"
            style={{ color: "var(--primary-color)" }}
          >
            STOREFRONT
          </h1>
          <div className="flex items-center gap-4">
            <Input placeholder="Search products..." className="w-64" />
            <Button variant="outline">Cart (3)</Button>
            <Button dsTheme="primary">Sign In</Button>
          </div>
        </div>

        {/* Navigation */}
        <nav className="flex gap-6 mt-4">
          {["New Arrivals", "Best Sellers", "Categories", "Sale"].map((item) => (
            <button
              key={item}
              className="text-sm hover:underline"
              style={{ color: "var(--text-color)" }}
            >
              {item}
            </button>
          ))}
        </nav>
      </header>

      <div className="p-6 space-y-8">
        {/* Hero Banner */}
        <Card
          className="overflow-hidden"
          style={{
            backgroundColor: "var(--primary-color)",
            color: "var(--background-color)",
          }}
          dsElevation="medium"
        >
          <CardContent className="p-12">
            <h2
              className="font-bold mb-4"
              style={{
                fontSize: "var(--text-h1)",
                lineHeight: "var(--line-height-h1)",
              }}
            >
              Summer Sale
            </h2>
            <p
              className="mb-6 max-w-xl opacity-90"
              style={{
                fontSize: "var(--text-h3)",
                lineHeight: "var(--line-height-h3)",
              }}
            >
              Up to 50% off on selected items
            </p>
            <Button
              size="lg"
              style={{
                backgroundColor: "var(--accent-color)",
                color: "var(--background-color)",
              }}
            >
              Shop Now
            </Button>
          </CardContent>
        </Card>

        {/* Filters and Sorting */}
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-4">
            <Select defaultValue="all">
              <SelectTrigger className="w-40">
                <SelectValue placeholder="Category" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Products</SelectItem>
                <SelectItem value="electronics">Electronics</SelectItem>
                <SelectItem value="clothing">Clothing</SelectItem>
                <SelectItem value="accessories">Accessories</SelectItem>
              </SelectContent>
            </Select>
            <Select defaultValue="featured">
              <SelectTrigger className="w-40">
                <SelectValue placeholder="Sort by" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="featured">Featured</SelectItem>
                <SelectItem value="price-low">Price: Low to High</SelectItem>
                <SelectItem value="price-high">Price: High to Low</SelectItem>
                <SelectItem value="newest">Newest</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <p className="text-sm text-muted-foreground">Showing 12 products</p>
        </div>

        {/* Product Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {Array.from({ length: 8 }).map((_, i) => (
            <Card key={i} dsElevation="medium" className="group cursor-pointer">
              <CardContent className="p-0">
                {/* Product Image Placeholder */}
                <div
                  className="aspect-square flex items-center justify-center text-4xl"
                  style={{
                    backgroundColor: i % 3 === 0
                      ? "var(--primary-color)"
                      : i % 3 === 1
                      ? "var(--secondary-color)"
                      : "var(--accent-color)",
                    color: "var(--background-color)",
                  }}
                >
                  📦
                </div>

                {/* Product Info */}
                <div className="p-4 space-y-2">
                  <h3
                    className="font-medium group-hover:underline"
                    style={{
                      color: "var(--text-color)",
                      fontSize: "var(--text-h4, 1rem)",
                    }}
                  >
                    Product Name {i + 1}
                  </h3>
                  <p className="text-sm text-muted-foreground">
                    High quality product description
                  </p>
                  <div className="flex items-center justify-between pt-2">
                    <span
                      className="font-bold"
                      style={{
                        color: "var(--primary-color)",
                        fontSize: "var(--text-h4, 1rem)",
                      }}
                    >
                      ${(i + 1) * 29}.99
                    </span>
                    <div className="flex gap-1">
                      {Array.from({ length: 5 }).map((_, j) => (
                        <span
                          key={j}
                          style={{ color: "var(--accent-color)" }}
                        >
                          ★
                        </span>
                      ))}
                    </div>
                  </div>
                  <Button
                    className="w-full mt-2"
                    size="sm"
                    dsTheme="primary"
                  >
                    Add to Cart
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Newsletter Section */}
        <Card dsElevation="medium" dsSpacing="spacious">
          <CardHeader className="text-center">
            <CardTitle
              style={{
                fontSize: "var(--text-h2)",
                lineHeight: "var(--line-height-h2)",
              }}
            >
              Subscribe to Our Newsletter
            </CardTitle>
            <CardDescription>
              Get exclusive deals and updates delivered to your inbox
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="flex gap-4 max-w-md mx-auto">
              <Input placeholder="Enter your email" className="flex-1" />
              <Button dsTheme="primary">Subscribe</Button>
            </div>
          </CardContent>
        </Card>

        {/* Featured Categories */}
        <div>
          <h3
            className="mb-6"
            style={{
              fontSize: "var(--text-h2)",
              lineHeight: "var(--line-height-h2)",
              color: "var(--text-color)",
            }}
          >
            Shop by Category
          </h3>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {["Electronics", "Fashion", "Home & Living", "Sports"].map(
              (category, i) => (
                <Card
                  key={category}
                  dsElevation="subtle"
                  className="cursor-pointer hover:shadow-lg transition-shadow"
                >
                  <CardContent className="p-6 text-center">
                    <div
                      className="w-16 h-16 rounded-full flex items-center justify-center text-3xl mx-auto mb-3"
                      style={{
                        backgroundColor:
                          i % 3 === 0
                            ? "var(--primary-color)"
                            : i % 3 === 1
                            ? "var(--secondary-color)"
                            : "var(--accent-color)",
                        color: "var(--background-color)",
                      }}
                    >
                      {i % 4 === 0 ? "💻" : i % 4 === 1 ? "👕" : i % 4 === 2 ? "🏠" : "⚽"}
                    </div>
                    <h4
                      className="font-medium"
                      style={{ color: "var(--text-color)" }}
                    >
                      {category}
                    </h4>
                  </CardContent>
                </Card>
              )
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
