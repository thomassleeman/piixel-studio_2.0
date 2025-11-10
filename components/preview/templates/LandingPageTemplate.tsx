// Landing Page Preview Template
// Shows how the design system looks in a typical landing page layout

"use client";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

export function LandingPageTemplate() {
  return (
    <div className="space-y-0">
      {/* Hero Section */}
      <section className="py-20 px-6 text-center" style={{
        backgroundColor: "var(--primary-color)",
        color: "var(--background-color)"
      }}>
        <h1
          className="font-bold mb-6"
          style={{
            fontSize: "var(--text-h1)",
            lineHeight: "var(--line-height-h1)",
          }}
        >
          Build Better Products Faster
        </h1>
        <p
          className="mb-8 max-w-2xl mx-auto opacity-90"
          style={{
            fontSize: "var(--text-h2)",
            lineHeight: "var(--line-height-h2)",
          }}
        >
          Transform your ideas into reality with our powerful design system
        </p>
        <div className="flex justify-center gap-4 flex-wrap">
          <Button
            size="lg"
            style={{
              backgroundColor: "var(--accent-color)",
              color: "var(--background-color)",
            }}
          >
            Get Started
          </Button>
          <Button
            size="lg"
            variant="outline"
            style={{
              borderColor: "var(--background-color)",
              color: "var(--background-color)",
            }}
          >
            Learn More
          </Button>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-16 px-6" style={{ backgroundColor: "var(--background-color)" }}>
        <div className="max-w-6xl mx-auto">
          <h2
            className="text-center mb-12"
            style={{
              fontSize: "var(--text-h2)",
              lineHeight: "var(--line-height-h2)",
              color: "var(--text-color)",
            }}
          >
            Features That Matter
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <Card dsTheme="primary" dsElevation="medium">
              <CardHeader>
                <div
                  className="w-12 h-12 rounded-full flex items-center justify-center mb-4"
                  style={{ backgroundColor: "var(--primary-color)" }}
                >
                  <span style={{ color: "var(--background-color)" }}>⚡</span>
                </div>
                <CardTitle>Lightning Fast</CardTitle>
                <CardDescription>
                  Optimized for performance and speed
                </CardDescription>
              </CardHeader>
            </Card>

            <Card dsTheme="secondary" dsElevation="medium">
              <CardHeader>
                <div
                  className="w-12 h-12 rounded-full flex items-center justify-center mb-4"
                  style={{ backgroundColor: "var(--secondary-color)" }}
                >
                  <span style={{ color: "var(--background-color)" }}>🎨</span>
                </div>
                <CardTitle>Beautiful Design</CardTitle>
                <CardDescription>
                  Carefully crafted with attention to detail
                </CardDescription>
              </CardHeader>
            </Card>

            <Card dsTheme="neutral" dsElevation="medium">
              <CardHeader>
                <div
                  className="w-12 h-12 rounded-full flex items-center justify-center mb-4"
                  style={{ backgroundColor: "var(--accent-color)" }}
                >
                  <span style={{ color: "var(--background-color)" }}>🔒</span>
                </div>
                <CardTitle>Secure</CardTitle>
                <CardDescription>
                  Enterprise-grade security built in
                </CardDescription>
              </CardHeader>
            </Card>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section
        className="py-16 px-6"
        style={{ backgroundColor: "var(--secondary-color)" }}
      >
        <div className="max-w-4xl mx-auto text-center">
          <h2
            className="mb-6"
            style={{
              fontSize: "var(--text-h2)",
              lineHeight: "var(--line-height-h2)",
              color: "var(--background-color)",
            }}
          >
            Ready to Get Started?
          </h2>
          <p
            className="mb-8 opacity-90"
            style={{
              fontSize: "var(--text-body)",
              lineHeight: "var(--line-height-body)",
              color: "var(--background-color)",
            }}
          >
            Join thousands of teams already building with our platform
          </p>
          <div className="flex justify-center gap-4 max-w-md mx-auto">
            <Input
              placeholder="Enter your email"
              className="flex-1"
              style={{
                backgroundColor: "var(--background-color)",
              }}
            />
            <Button
              style={{
                backgroundColor: "var(--accent-color)",
                color: "var(--background-color)",
              }}
            >
              Sign Up
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
}
