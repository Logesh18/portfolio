import React from "react";
import {
  Activity,
  Binary,
  Blocks,
  Bluetooth,
  Bot,
  Brain,
  CheckCircle,
  Cloud,
  Code2,
  Cpu,
  Database,
  FileCode2,
  Flame,
  Globe,
  Layers,
  Layout,
  Maximize2,
  Navigation,
  Network,
  QrCode,
  Radio,
  Server,
  Smartphone,
  Sparkles,
  Terminal,
  Workflow,
  Wrench,
  Zap,
} from "lucide-react";

interface TechIconProps {
  name: string;
  className?: string;
  size?: number;
}

/**
 * High-fidelity branded SVG icons for major tech stacks,
 * with graceful fallback to themed Lucide icons for specialized tools.
 */
export function TechIcon({ name, className = "h-4 w-4", size = 16 }: TechIconProps) {
  const norm = name.toLowerCase().replace(/[^a-z0-9]/g, "");

  // React & React Native
  if (norm.includes("reactnative")) {
    return (
      <svg
        width={size}
        height={size}
        viewBox="0 0 24 24"
        fill="none"
        stroke="#00D8FF"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
        className={className}
      >
        <rect x="5" y="2" width="14" height="20" rx="3" stroke="#00D8FF" />
        <ellipse cx="12" cy="11" rx="4" ry="2" stroke="#61DAFB" />
        <circle cx="12" cy="11" r="0.75" fill="#61DAFB" />
        <line x1="10" y1="18" x2="14" y2="18" stroke="#00D8FF" />
      </svg>
    );
  }

  if (norm.includes("react")) {
    return (
      <svg
        width={size}
        height={size}
        viewBox="0 0 24 24"
        fill="none"
        stroke="#00D8FF"
        strokeWidth="1.6"
        className={className}
      >
        <circle cx="12" cy="12" r="2.2" fill="#00D8FF" />
        <ellipse cx="12" cy="12" rx="10" ry="4" stroke="#00D8FF" />
        <ellipse
          cx="12"
          cy="12"
          rx="10"
          ry="4"
          transform="rotate(60 12 12)"
          stroke="#00D8FF"
        />
        <ellipse
          cx="12"
          cy="12"
          rx="10"
          ry="4"
          transform="rotate(120 12 12)"
          stroke="#00D8FF"
        />
      </svg>
    );
  }

  // Next.js
  if (norm.includes("nextjs") || norm === "next") {
    return (
      <svg
        width={size}
        height={size}
        viewBox="0 0 24 24"
        fill="currentColor"
        className={`${className} text-foreground`}
      >
        <path d="M12 0a12 12 0 1 0 12 12A12.014 12.014 0 0 0 12 0zm5.882 17.525-6.529-8.498v8.498H9.686V6.475h1.667l6.529 8.528V6.475h1.667v11.05z" />
      </svg>
    );
  }

  // Angular
  if (norm.includes("angular")) {
    return (
      <svg
        width={size}
        height={size}
        viewBox="0 0 24 24"
        fill="none"
        className={className}
      >
        <path
          d="M12 2 3.5 5.5l1.3 11.2L12 22l7.2-5.3 1.3-11.2L12 2Z"
          fill="#DD0031"
        />
        <path
          d="M12 2v20l7.2-5.3 1.3-11.2L12 2Z"
          fill="#C3002F"
        />
        <path
          d="M12 5.5 7.5 16h2.1l.9-2.3h3l.9 2.3h2.1L12 5.5Zm-1 6.5 1-2.5 1 2.5h-2Z"
          fill="#FFFFFF"
        />
      </svg>
    );
  }

  // TypeScript
  if (norm.includes("typescript") || norm === "ts") {
    return (
      <svg
        width={size}
        height={size}
        viewBox="0 0 24 24"
        fill="none"
        className={className}
      >
        <rect width="24" height="24" rx="4" fill="#3178C6" />
        <path
          d="M4.5 11.5h7m-3.5 0v7M14 18.5c1 .5 2.2.6 3.2.2 1.3-.5 1.8-1.5 1.8-2.5 0-2.3-3.8-2-3.8-3.7 0-.7.7-1.3 1.7-1.3 1 0 1.9.4 2.6.9m0-2.5"
          stroke="#FFFFFF"
          strokeWidth="2.2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    );
  }

  // JavaScript
  if (norm.includes("javascript") || norm === "js") {
    return (
      <svg
        width={size}
        height={size}
        viewBox="0 0 24 24"
        fill="none"
        className={className}
      >
        <rect width="24" height="24" rx="4" fill="#F7DF1E" />
        <path
          d="M7 13.5v3.5c0 1.2-.8 1.8-1.8 1.8-.8 0-1.5-.4-1.7-1.1M13.5 14c.8-.5 1.8-.8 2.8-.8 1.8 0 2.8 1 2.8 2.4 0 2.4-4 2.2-4 4 0 .8.8 1.4 1.8 1.4 1.1 0 2.1-.5 2.8-1.2"
          stroke="#000000"
          strokeWidth="2.2"
          strokeLinecap="round"
        />
      </svg>
    );
  }

  // Node.js
  if (norm.includes("nodejs") || norm === "node") {
    return (
      <svg
        width={size}
        height={size}
        viewBox="0 0 24 24"
        fill="none"
        className={className}
      >
        <path
          d="M12 2.5 21 7.7v10.4L12 23.3 3 18.1V7.7L12 2.5Z"
          fill="#339933"
        />
        <path
          d="M12 6.5 18 10v7l-6 3.5L6 17v-7l6-3.5Z"
          fill="#43853D"
        />
        <circle cx="12" cy="13.5" r="2.5" fill="#FFFFFF" />
      </svg>
    );
  }

  // PostgreSQL
  if (norm.includes("postgres") || norm.includes("postgresql")) {
    return (
      <svg
        width={size}
        height={size}
        viewBox="0 0 24 24"
        fill="none"
        className={className}
      >
        <path
          d="M12 3c-4.5 0-7.8 3.5-7.8 8 0 3.2 1.8 6 4.6 7.2l.5-1.5c-2.2-.9-3.6-3.2-3.6-5.7 0-3.6 2.8-6.5 6.3-6.5 3.5 0 6.3 2.9 6.3 6.5 0 2.5-1.4 4.8-3.6 5.7l.5 1.5c2.8-1.2 4.6-4 4.6-7.2 0-4.5-3.3-8-7.8-8Z"
          fill="#336791"
        />
        <circle cx="12" cy="11" r="3" fill="#336791" />
        <path d="M12 14v6M9 17l3 3 3-3" stroke="#336791" strokeWidth="2" strokeLinecap="round" />
      </svg>
    );
  }

  // MySQL
  if (norm.includes("mysql")) {
    return (
      <svg
        width={size}
        height={size}
        viewBox="0 0 24 24"
        fill="none"
        className={className}
      >
        <rect width="24" height="24" rx="4" fill="#00758F" />
        <path
          d="M5 16c1.5-4 4-6 7-6s5.5 2 7 6M12 10V6"
          stroke="#F29111"
          strokeWidth="2.5"
          strokeLinecap="round"
        />
      </svg>
    );
  }

  // MongoDB
  if (norm.includes("mongo") || norm.includes("mongodb")) {
    return (
      <svg
        width={size}
        height={size}
        viewBox="0 0 24 24"
        fill="none"
        className={className}
      >
        <path
          d="M12 2C12 2 6 7.5 6 13c0 3.3 2.7 6 6 6s6-2.7 6-6c0-5.5-6-11-6-11Z"
          fill="#47A248"
        />
        <path
          d="M12 2v19"
          stroke="#FFFFFF"
          strokeWidth="1.2"
          strokeLinecap="round"
        />
      </svg>
    );
  }

  // SQLite
  if (norm.includes("sqlite")) {
    return (
      <svg
        width={size}
        height={size}
        viewBox="0 0 24 24"
        fill="none"
        className={className}
      >
        <rect width="24" height="24" rx="4" fill="#003B57" />
        <path
          d="M6 8c0-1.5 2.7-2.5 6-2.5s6 1 6 2.5v8c0 1.5-2.7 2.5-6 2.5s-6-1-6-2.5V8Z"
          stroke="#00A98F"
          strokeWidth="1.8"
        />
        <path d="M6 12c0 1.5 2.7 2.5 6 2.5s6-1 6-2.5" stroke="#00A98F" strokeWidth="1.8" />
      </svg>
    );
  }

  // Prisma ORM
  if (norm.includes("prisma")) {
    return (
      <svg
        width={size}
        height={size}
        viewBox="0 0 24 24"
        fill="none"
        className={className}
      >
        <path
          d="m12 2.5 8.5 17-15.5-2.5L12 2.5Z"
          fill="#2D3748"
          stroke="#5A67D8"
          strokeWidth="1.8"
          strokeLinejoin="round"
        />
        <path d="M12 2.5v17" stroke="#4FD1C5" strokeWidth="1.5" />
      </svg>
    );
  }

  // Tailwind CSS
  if (norm.includes("tailwind")) {
    return (
      <svg
        width={size}
        height={size}
        viewBox="0 0 24 24"
        fill="#38BDF8"
        className={className}
      >
        <path d="M12.001 4.8c-3.2 0-5.2 1.6-6 4.8 1.2-1.6 2.6-2.2 4.2-1.8.913.228 1.565.89 2.288 1.624C13.666 10.618 15.027 12 18.001 12c3.2 0 5.2-1.6 6-4.8-1.2 1.6-2.6 2.2-4.2 1.8-.913-.228-1.565-.89-2.288-1.624C16.335 6.182 14.975 4.8 12.001 4.8zm-6 7.2c-3.2 0-5.2 1.6-6 4.8 1.2-1.6 2.6-2.2 4.2-1.8.913.228 1.565.89 2.288 1.624 1.177 1.194 2.538 2.576 5.512 2.576 3.2 0 5.2-1.6 6-4.8-1.2 1.6-2.6 2.2-4.2 1.8-.913-.228-1.565-.89-2.288-1.624C10.335 13.382 8.975 12 6.001 12z" />
      </svg>
    );
  }

  // Material UI
  if (norm.includes("materialui") || norm === "mui") {
    return (
      <svg
        width={size}
        height={size}
        viewBox="0 0 24 24"
        fill="#007FFF"
        className={className}
      >
        <path d="M0 2.475v10.39l3-1.733V5.94l6 3.465V5.94l-6-3.465zm18 0-6 3.465v3.465l6-3.465v6.93l3 1.732V2.475zm-6 6.93-3 1.733v6.93l3 1.732 3-1.732v-6.93zm-3 5.197 3-1.732 3 1.732-3 1.733z" />
      </svg>
    );
  }

  // Redux Toolkit & RTK Query
  if (norm.includes("redux") || norm.includes("rtk")) {
    return (
      <svg
        width={size}
        height={size}
        viewBox="0 0 24 24"
        fill="none"
        className={className}
      >
        <circle cx="12" cy="12" r="3" fill="#764ABC" />
        <ellipse
          cx="12"
          cy="12"
          rx="9"
          ry="4"
          stroke="#764ABC"
          strokeWidth="1.8"
          transform="rotate(30 12 12)"
        />
        <ellipse
          cx="12"
          cy="12"
          rx="9"
          ry="4"
          stroke="#764ABC"
          strokeWidth="1.8"
          transform="rotate(-30 12 12)"
        />
      </svg>
    );
  }

  // Docker
  if (norm.includes("docker")) {
    return (
      <svg
        width={size}
        height={size}
        viewBox="0 0 24 24"
        fill="#2496ED"
        className={className}
      >
        <path d="M13.983 11.078h2.119a.186.186 0 0 0 .186-.185V9.006a.186.186 0 0 0-.186-.186h-2.119a.185.185 0 0 0-.185.186v1.887c0 .102.083.185.185.185m-2.954-5.43h2.118a.186.186 0 0 0 .186-.186V3.574a.186.186 0 0 0-.186-.185h-2.118a.185.185 0 0 0-.185.185v1.888c0 .102.082.185.185.185m0 2.716h2.118a.187.187 0 0 0 .186-.186V6.29a.186.186 0 0 0-.186-.185h-2.118a.185.185 0 0 0-.185.185v1.887c0 .102.082.186.185.186m-2.93 0h2.12a.186.186 0 0 0 .184-.186V6.29a.185.185 0 0 0-.185-.185H8.1a.185.185 0 0 0-.185.185v1.887c0 .102.083.186.185.186m-2.964 0h2.119a.186.186 0 0 0 .185-.186V6.29a.185.185 0 0 0-.185-.185H5.136a.186.186 0 0 0-.186.185v1.887c0 .102.084.186.186.186m5.893 2.715h2.119a.186.186 0 0 0 .186-.185V9.006a.186.186 0 0 0-.186-.186h-2.119a.185.185 0 0 0-.185.186v1.887c0 .102.083.185.185.185m-2.929 0h2.12a.185.185 0 0 0 .184-.185V9.006a.185.185 0 0 0-.184-.186h-2.12a.185.185 0 0 0-.184.186v1.887c0 .102.083.185.185.185m-2.964 0h2.119a.185.185 0 0 0 .185-.185V9.006a.185.185 0 0 0-.185-.186H5.136a.186.186 0 0 0-.186.186v1.887c0 .102.084.185.186.185m-2.93 0h2.12a.185.185 0 0 0 .184-.185V9.006a.185.185 0 0 0-.185-.186h-2.12a.186.186 0 0 0-.185.186v1.887c0 .102.084.185.186.185m21.824.288c-.37-.258-1.573-.357-2.632-.178-.23-.628-.62-1.196-1.162-1.636-.535-.436-1.19-.718-1.89-.817-.087-.012-.175-.018-.262-.018-.49 0-.96.104-1.393.303a7.35 7.35 0 0 0-2.486-1.42V1.59a.186.186 0 0 0-.186-.186h-2.118a.186.186 0 0 0-.186.186v4.444A14.28 14.28 0 0 0 1.09 10.457c-.645.744-.942 1.62-.835 2.47.16 1.25.96 2.21 2.253 2.7 1.34.51 2.923.63 4.58.35.485.64 1.135 1.13 1.89 1.42 1.025.39 2.185.49 3.355.28 1.48-.26 2.8-1 3.72-2.09.91.13 1.83.09 2.71-.13 1.76-.44 3.14-1.68 3.7-3.32.22-.65.25-1.3.09-1.89" />
      </svg>
    );
  }

  // AWS
  if (norm.includes("aws") || norm.includes("amazon")) {
    return (
      <svg
        width={size}
        height={size}
        viewBox="0 0 24 24"
        fill="none"
        className={className}
      >
        <path
          d="M7 14.5c4.5 3 10 3 13.5-1.5M19 11.5l1.5 1.5-2 .5"
          stroke="#FF9900"
          strokeWidth="2.2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M6 10.5 4 6h2l1 3 1-3h2l-2 4.5m4-4.5 1.5 4.5 1.5-4.5h2l-2 4.5m4-3.5c-.8-.5-1.8-.7-2.6-.4-.7.3-1 .9-.7 1.5.4.8 2.5.6 2.9 1.6.3.7 0 1.5-.7 1.9-1 .5-2.2.3-3-.4"
          stroke="#232F3E"
          className="dark:stroke-white"
          strokeWidth="1.6"
          strokeLinecap="round"
        />
      </svg>
    );
  }

  // GCP
  if (norm.includes("gcp") || norm.includes("googlecloud")) {
    return (
      <svg
        width={size}
        height={size}
        viewBox="0 0 24 24"
        fill="none"
        className={className}
      >
        <path
          d="M17.5 14a4.5 4.5 0 0 0-4-6.4 5.5 5.5 0 0 0-7.8 4.6 4 4 0 0 0 1.3 7.8h10.5a3.5 3.5 0 0 0 0-7Z"
          fill="#4285F4"
        />
        <circle cx="12" cy="13" r="1.5" fill="#34A853" />
      </svg>
    );
  }

  // Git
  if (norm === "git") {
    return (
      <svg
        width={size}
        height={size}
        viewBox="0 0 24 24"
        fill="none"
        className={className}
      >
        <rect
          x="2"
          y="2"
          width="20"
          height="20"
          rx="5"
          transform="rotate(45 12 12)"
          fill="#F05032"
        />
        <circle cx="8" cy="12" r="2" fill="#FFFFFF" />
        <circle cx="16" cy="8" r="2" fill="#FFFFFF" />
        <circle cx="16" cy="16" r="2" fill="#FFFFFF" />
        <path d="M8 12h5l3-4m-3 4 3 4" stroke="#FFFFFF" strokeWidth="1.8" />
      </svg>
    );
  }

  // WordPress
  if (norm.includes("wordpress")) {
    return (
      <svg
        width={size}
        height={size}
        viewBox="0 0 24 24"
        fill="#21759B"
        className={className}
      >
        <circle cx="12" cy="12" r="11" fill="#21759B" />
        <path
          d="M12 2a10 10 0 1 0 10 10A10 10 0 0 0 12 2zm-1.8 15.6L6.5 7.8c.6 0 1.2-.1 1.7-.1.4 0 .7.1 1.1.1l2.4 7.2 2-6.5c-.3 0-.7-.1-1-.1-.3 0-.7.1-1 .1L14 11.5l1.6-4.9c.4 0 .8-.1 1.2-.1.4 0 .7.1 1.1.1l-3.8 11z"
          fill="#FFFFFF"
        />
      </svg>
    );
  }

  // NestJS
  if (norm.includes("nestjs")) {
    return (
      <svg
        width={size}
        height={size}
        viewBox="0 0 24 24"
        fill="#E0234E"
        className={className}
      >
        <path d="M11.9 2C6.4 2 2 6.4 2 11.9c0 4.4 2.9 8.2 6.9 9.4l4.5-9.3-3.2-3.3 5.3 1.2 3.9-3.7-2 6.7 4.2 2.3c-.6 4.4-4.4 7.7-8.9 7.7-5.5 0-9.9-4.4-9.9-9.9S7.2 3.1 12.7 3.1c2.8 0 5.3 1.1 7.2 3l-1.5 1.5c-1.5-1.5-3.5-2.4-5.7-2.4-.4 0-.6-.1-.8-.2z" />
      </svg>
    );
  }

  // Power BI
  if (norm.includes("powerbi")) {
    return (
      <svg
        width={size}
        height={size}
        viewBox="0 0 24 24"
        fill="none"
        className={className}
      >
        <rect width="24" height="24" rx="4" fill="#F2C811" />
        <rect x="5" y="13" width="3" height="6" rx="1" fill="#000000" />
        <rect x="10.5" y="9" width="3" height="10" rx="1" fill="#000000" />
        <rect x="16" y="5" width="3" height="14" rx="1" fill="#000000" />
      </svg>
    );
  }

  // Express
  if (norm.includes("express")) {
    return <Server className={`${className} text-emerald-500`} />;
  }

  // WebSockets / Real-Time
  if (norm.includes("websocket")) {
    return <Zap className={`${className} text-amber-500`} />;
  }

  // MQTT
  if (norm.includes("mqtt")) {
    return <Radio className={`${className} text-purple-500`} />;
  }

  // Bluetooth / BLE
  if (norm.includes("ble") || norm.includes("bluetooth")) {
    return <Bluetooth className={`${className} text-blue-500`} />;
  }

  // RFID / Barcode / Scanner
  if (norm.includes("rfid") || norm.includes("barcode") || norm.includes("zebra")) {
    return <QrCode className={`${className} text-cyan-500`} />;
  }

  // GPS / Geofencing / Telematics
  if (norm.includes("gps") || norm.includes("geofenc") || norm.includes("telematics")) {
    return <Navigation className={`${className} text-rose-500`} />;
  }

  // AI tools
  if (
    norm.includes("antigravity") ||
    norm.includes("openai") ||
    norm.includes("chatgpt") ||
    norm.includes("vibe") ||
    norm.includes("ai") ||
    norm.includes("codex")
  ) {
    return <Sparkles className={`${className} text-violet-500`} />;
  }

  // General fallbacks based on name keywords
  if (norm.includes("api") || norm.includes("rest")) {
    return <Globe className={`${className} text-blue-400`} />;
  }
  if (norm.includes("data") || norm.includes("sql") || norm.includes("db")) {
    return <Database className={`${className} text-teal-400`} />;
  }
  if (norm.includes("cloud") || norm.includes("lambda") || norm.includes("serverless")) {
    return <Cloud className={`${className} text-sky-400`} />;
  }

  return <Code2 className={`${className} text-muted-foreground`} />;
}

interface TechPillProps {
  name: string;
  variant?: "default" | "colorful" | "compact";
  className?: string;
}

export function TechPill({ name, variant = "colorful", className = "" }: TechPillProps) {
  if (variant === "compact") {
    return (
      <span
        className={`inline-flex items-center gap-1.5 rounded-md border border-border/80 bg-background/80 px-2.5 py-1 text-xs font-medium text-foreground transition-all hover:border-blue-500/40 hover:bg-muted/70 ${className}`}
      >
        <TechIcon name={name} size={14} className="h-3.5 w-3.5 shrink-0" />
        <span className="font-mono text-[11px]">{name}</span>
      </span>
    );
  }

  return (
    <span
      className={`group inline-flex items-center gap-2 rounded-lg border border-border/70 bg-card/90 px-3 py-1.5 text-xs font-medium text-foreground shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:border-blue-500/50 hover:bg-card hover:shadow-md dark:hover:border-blue-400/40 ${className}`}
    >
      <div className="flex h-5 w-5 shrink-0 items-center justify-center rounded-md bg-muted/60 p-0.5 group-hover:scale-110 transition-transform">
        <TechIcon name={name} size={15} className="h-3.5 w-3.5" />
      </div>
      <span className="font-mono text-xs tracking-tight">{name}</span>
    </span>
  );
}
