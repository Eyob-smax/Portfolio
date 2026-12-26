import type { IconType } from "react-icons";
import { FaAws, FaJava } from "react-icons/fa6";
import {
  SiBun, SiDocker, SiDrizzle, SiExpress, SiFastapi, SiFastify, SiGithubactions, SiGo, SiGraphql, SiHono, SiLinux,
  SiMongodb, SiN8N, SiNestjs, SiNextdotjs, SiNginx, SiNodedotjs, SiPostgresql, SiPrisma, SiPython, SiReact, SiRedis,
  SiSupabase, SiTailwindcss, SiTelegram, SiTrpc, SiTypescript, SiVitest,
} from "react-icons/si";

/** Skills without a logo of their own are shown as text only. */
export const skillIcons: Record<string, IconType | undefined> = {
  TypeScript: SiTypescript,
  "Node.js": SiNodedotjs,
  NestJS: SiNestjs,
  Prisma: SiPrisma,
  "Telegram bots and Mini Apps": SiTelegram,
  PostgreSQL: SiPostgresql,
  Redis: SiRedis,
  Bun: SiBun,
  Hono: SiHono,
  Express: SiExpress,
  React: SiReact,
  "Next.js": SiNextdotjs,
  "Tailwind CSS": SiTailwindcss,
  Drizzle: SiDrizzle,
  MongoDB: SiMongodb,
  Supabase: SiSupabase,
  Docker: SiDocker,
  Linux: SiLinux,
  Nginx: SiNginx,
  "GitHub Actions": SiGithubactions,
  Vitest: SiVitest,
  n8n: SiN8N,
  Go: SiGo,
  Python: SiPython,
  FastAPI: SiFastapi,
  Java: FaJava,
  GraphQL: SiGraphql,
  tRPC: SiTrpc,
  Fastify: SiFastify,
  AWS: FaAws,
};
