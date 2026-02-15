"use client";

import React from "react";
import {
  Type,
  AlignLeft,
  MousePointerClick,
  ImageIcon,
  ArrowUpDown,
  Minus,
  LayoutDashboard,
  Sparkles,
} from "lucide-react";
import type { ComponentRegistryEntry } from "./types";
import Heading from "@/components/blocks/Heading";
import TextBlock from "@/components/blocks/TextBlock";
import ButtonBlock from "@/components/blocks/ButtonBlock";
import ImageBlock from "@/components/blocks/ImageBlock";
import Spacer from "@/components/blocks/Spacer";
import Divider from "@/components/blocks/Divider";
import Card from "@/components/blocks/Card";
import Hero from "@/components/blocks/Hero";

const registry = new Map<string, ComponentRegistryEntry>();

/* ─── Registration ─────────────────────────────────────────────── */

registry.set("Heading", {
  label: "Heading",
  icon: React.createElement(Type, { size: 20 }),
  category: "Content",
  defaultProps: {
    text: "Heading",
    level: "h2",
    align: "left",
    color: "#1a1a2e",
  },
  propSchema: [
    {
      name: "text",
      label: "Text",
      type: "text",
      placeholder: "Heading text...",
    },
    {
      name: "level",
      label: "Level",
      type: "select",
      options: [
        { label: "H1", value: "h1" },
        { label: "H2", value: "h2" },
        { label: "H3", value: "h3" },
        { label: "H4", value: "h4" },
        { label: "H5", value: "h5" },
        { label: "H6", value: "h6" },
      ],
    },
    {
      name: "align",
      label: "Alignment",
      type: "select",
      options: [
        { label: "Left", value: "left" },
        { label: "Center", value: "center" },
        { label: "Right", value: "right" },
      ],
    },
    { name: "color", label: "Color", type: "color" },
  ],
  render: Heading as React.ComponentType<Record<string, unknown>>,
});

registry.set("TextBlock", {
  label: "Text",
  icon: React.createElement(AlignLeft, { size: 20 }),
  category: "Content",
  defaultProps: {
    content:
      "Write your text here. Click to select and edit properties in the sidebar.",
    align: "left",
    fontSize: 16,
    color: "#333",
  },
  propSchema: [
    {
      name: "content",
      label: "Content",
      type: "textarea",
      placeholder: "Enter text...",
    },
    {
      name: "align",
      label: "Alignment",
      type: "select",
      options: [
        { label: "Left", value: "left" },
        { label: "Center", value: "center" },
        { label: "Right", value: "right" },
      ],
    },
    {
      name: "fontSize",
      label: "Font Size (px)",
      type: "number",
      min: 10,
      max: 72,
      step: 1,
    },
    { name: "color", label: "Color", type: "color" },
  ],
  render: TextBlock as React.ComponentType<Record<string, unknown>>,
});

registry.set("ButtonBlock", {
  label: "Button",
  icon: React.createElement(MousePointerClick, { size: 20 }),
  category: "Content",
  defaultProps: {
    label: "Click Me",
    url: "#",
    variant: "primary",
    fullWidth: false,
    align: "left",
  },
  propSchema: [
    {
      name: "label",
      label: "Label",
      type: "text",
      placeholder: "Button text...",
    },
    { name: "url", label: "URL", type: "text", placeholder: "https://..." },
    {
      name: "variant",
      label: "Variant",
      type: "select",
      options: [
        { label: "Primary", value: "primary" },
        { label: "Secondary", value: "secondary" },
        { label: "Outline", value: "outline" },
        { label: "Ghost", value: "ghost" },
      ],
    },
    { name: "fullWidth", label: "Full Width", type: "checkbox" },
    {
      name: "align",
      label: "Alignment",
      type: "select",
      options: [
        { label: "Left", value: "left" },
        { label: "Center", value: "center" },
        { label: "Right", value: "right" },
      ],
    },
  ],
  render: ButtonBlock as React.ComponentType<Record<string, unknown>>,
});

registry.set("ImageBlock", {
  label: "Image",
  icon: React.createElement(ImageIcon, { size: 20 }),
  category: "Media",
  defaultProps: {
    src: "",
    alt: "Image",
    objectFit: "cover",
    borderRadius: 8,
    maxHeight: 400,
  },
  propSchema: [
    {
      name: "src",
      label: "Image URL",
      type: "image",
      placeholder: "https://...",
    },
    {
      name: "alt",
      label: "Alt Text",
      type: "text",
      placeholder: "Image description",
    },
    {
      name: "objectFit",
      label: "Object Fit",
      type: "select",
      options: [
        { label: "Cover", value: "cover" },
        { label: "Contain", value: "contain" },
        { label: "Fill", value: "fill" },
        { label: "None", value: "none" },
      ],
    },
    {
      name: "borderRadius",
      label: "Border Radius (px)",
      type: "number",
      min: 0,
      max: 100,
    },
    {
      name: "maxHeight",
      label: "Max Height (px)",
      type: "number",
      min: 50,
      max: 1000,
    },
  ],
  render: ImageBlock as React.ComponentType<Record<string, unknown>>,
});

registry.set("Spacer", {
  label: "Spacer",
  icon: React.createElement(ArrowUpDown, { size: 20 }),
  category: "Layout",
  defaultProps: { height: 40 },
  propSchema: [
    {
      name: "height",
      label: "Height (px)",
      type: "number",
      min: 8,
      max: 400,
      step: 8,
    },
  ],
  render: Spacer as React.ComponentType<Record<string, unknown>>,
});

registry.set("Divider", {
  label: "Divider",
  icon: React.createElement(Minus, { size: 20 }),
  category: "Layout",
  defaultProps: { color: "#e2e8f0", thickness: 1, style: "solid" },
  propSchema: [
    { name: "color", label: "Color", type: "color" },
    {
      name: "thickness",
      label: "Thickness (px)",
      type: "number",
      min: 1,
      max: 10,
    },
    {
      name: "style",
      label: "Style",
      type: "select",
      options: [
        { label: "Solid", value: "solid" },
        { label: "Dashed", value: "dashed" },
        { label: "Dotted", value: "dotted" },
      ],
    },
  ],
  render: Divider as React.ComponentType<Record<string, unknown>>,
});

registry.set("Card", {
  label: "Card",
  icon: React.createElement(LayoutDashboard, { size: 20 }),
  category: "Content",
  defaultProps: {
    title: "Card Title",
    description:
      "A brief description of this card. Edit properties in the sidebar.",
    imageUrl: "",
    buttonLabel: "Learn More",
    buttonUrl: "#",
  },
  propSchema: [
    {
      name: "title",
      label: "Title",
      type: "text",
      placeholder: "Card title...",
    },
    {
      name: "description",
      label: "Description",
      type: "textarea",
      placeholder: "Card description...",
    },
    {
      name: "imageUrl",
      label: "Image URL",
      type: "image",
      placeholder: "https://...",
    },
    {
      name: "buttonLabel",
      label: "Button Label",
      type: "text",
      placeholder: "Button text...",
    },
    {
      name: "buttonUrl",
      label: "Button URL",
      type: "text",
      placeholder: "https://...",
    },
  ],
  render: Card as React.ComponentType<Record<string, unknown>>,
});

registry.set("Hero", {
  label: "Hero",
  icon: React.createElement(Sparkles, { size: 20 }),
  category: "Content",
  defaultProps: {
    title: "Build Something Amazing",
    subtitle:
      "Create beautiful pages with our drag-and-drop builder. No coding required.",
    backgroundImage: "",
    backgroundColor: "#0f172a",
    ctaLabel: "Get Started",
    ctaUrl: "#",
    align: "center",
    minHeight: 400,
  },
  propSchema: [
    {
      name: "title",
      label: "Title",
      type: "text",
      placeholder: "Hero title...",
    },
    {
      name: "subtitle",
      label: "Subtitle",
      type: "textarea",
      placeholder: "Subtitle text...",
    },
    {
      name: "backgroundImage",
      label: "Background Image URL",
      type: "image",
      placeholder: "https://...",
    },
    { name: "backgroundColor", label: "Background Color", type: "color" },
    {
      name: "ctaLabel",
      label: "CTA Label",
      type: "text",
      placeholder: "Button text...",
    },
    {
      name: "ctaUrl",
      label: "CTA URL",
      type: "text",
      placeholder: "https://...",
    },
    {
      name: "align",
      label: "Alignment",
      type: "select",
      options: [
        { label: "Left", value: "left" },
        { label: "Center", value: "center" },
        { label: "Right", value: "right" },
      ],
    },
    {
      name: "minHeight",
      label: "Min Height (px)",
      type: "number",
      min: 200,
      max: 800,
      step: 50,
    },
  ],
  render: Hero as React.ComponentType<Record<string, unknown>>,
});

/* ─── Public API ───────────────────────────────────────────────── */

export function getComponentRegistry(): Map<string, ComponentRegistryEntry> {
  return registry;
}

export function getComponentEntry(
  type: string,
): ComponentRegistryEntry | undefined {
  return registry.get(type);
}

export function getComponentsByCategory(): Record<
  string,
  { key: string; entry: ComponentRegistryEntry }[]
> {
  const grouped: Record<
    string,
    { key: string; entry: ComponentRegistryEntry }[]
  > = {};
  registry.forEach((entry, key) => {
    if (!grouped[entry.category]) grouped[entry.category] = [];
    grouped[entry.category].push({ key, entry });
  });
  return grouped;
}
