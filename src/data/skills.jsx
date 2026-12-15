// Skills, grouped and worded to match the CV.
import React from "react";
import { FaReact, FaNodeJs, FaAws, FaDocker, FaDatabase } from "react-icons/fa";
import {
  SiNextdotjs,
  SiExpo,
  SiTypescript,
  SiJavascript,
  SiTailwindcss,
  SiPostgresql,
  SiMysql,
  SiFirebase,
  SiSupabase,
  SiGooglecloud,
  SiGithubactions,
  SiWordpress,
  SiShopify,
  SiJest,
  SiTestinglibrary,
  SiLighthouse,
  SiClaude,
  SiOpenai,
  SiGoogleanalytics,
  SiGoogletagmanager,
} from "react-icons/si";
import { FiSearch } from "react-icons/fi";
import { HiSparkles } from "react-icons/hi2";

// A devicon CSS class (loaded from CDN in index.html) for logos
// react-icons lacks.
const Devi = ({ icon }) => (
  <i className={`${icon} text-[1.1em]`} aria-hidden="true" />
);

export const SKILLS = [
  {
    title: "Front end",
    items: [
      { label: "React", icon: <FaReact /> },
      { label: "Next.js", icon: <SiNextdotjs /> },
      { label: "React Native & Expo", icon: <SiExpo /> },
      { label: "TypeScript", icon: <SiTypescript /> },
      { label: "JavaScript", icon: <SiJavascript /> },
      { label: "Tailwind CSS", icon: <SiTailwindcss /> },
    ],
  },
  {
    title: "Back end & data",
    items: [
      { label: "Node.js (Express)", icon: <FaNodeJs /> },
      { label: "PostgreSQL", icon: <SiPostgresql /> },
      { label: "MySQL", icon: <SiMysql /> },
      { label: "DynamoDB", icon: <FaDatabase /> },
      { label: "Firebase", icon: <SiFirebase /> },
      { label: "Supabase", icon: <SiSupabase /> },
    ],
  },
  {
    title: "Cloud & DevOps",
    items: [
      { label: "AWS (S3, CloudFront, Lambda, ECS, ECR)", icon: <FaAws /> },
      { label: "GCP", icon: <SiGooglecloud /> },
      { label: "Azure", icon: <Devi icon="devicon-azure-plain" /> },
      { label: "Docker", icon: <FaDocker /> },
      { label: "GitHub Actions", icon: <SiGithubactions /> },
    ],
  },
  {
    title: "CMS & e-commerce",
    items: [
      { label: "WordPress (Elementor, PHP, WooCommerce)", icon: <SiWordpress /> },
      { label: "Shopify (Liquid, CLI)", icon: <SiShopify /> },
    ],
  },
  {
    title: "Testing",
    items: [
      { label: "Jest", icon: <SiJest /> },
      { label: "React Testing Library", icon: <SiTestinglibrary /> },
      { label: "Playwright", icon: <Devi icon="devicon-playwright-plain" /> },
      { label: "Lighthouse", icon: <SiLighthouse /> },
    ],
  },
  {
    title: "AI-assisted development",
    items: [
      { label: "Claude Code", icon: <SiClaude /> },
      { label: "Lovable", icon: <HiSparkles /> },
      { label: "OpenAI API", icon: <SiOpenai /> },
    ],
  },
  {
    title: "Tracking & SEO",
    items: [
      { label: "GA4", icon: <SiGoogleanalytics /> },
      { label: "GTM", icon: <SiGoogletagmanager /> },
      { label: "Technical SEO", icon: <FiSearch /> },
    ],
  },
];
