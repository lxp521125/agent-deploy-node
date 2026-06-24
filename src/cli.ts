#!/usr/bin/env node
/**
 * Agent Deploy CLI v3.1
 *
 * Main entry point for the agent-deploy command-line tool.
 * Manages Agent, Skill, and MCP Server packages for the agent-hub marketplace.
 *
 * Usage:
 *   agent-deploy skill pack|verify|upload|download|list
 *   agent-deploy mcp pack|upload|download|list
 *   agent-deploy cache status|clean
 *   agent-deploy migrate <path> [--from 3.0] [--to 3.1] [--dry-run]
 */

import { Command } from 'commander';
import { registerSkillCommand } from './commands/skill.js';
import { registerMcpCommand } from './commands/mcp.js';
import { registerCacheCommand } from './commands/cache.js';
import { registerMigrateCommand } from './commands/migrate.js';

// ── Program Setup ──────────────────────────────────────────────────

const program = new Command();

program
  .name('agent-deploy')
  .description('Agent Deploy CLI v3.1 — Package, upload, and manage Agents, Skills, and MCP Servers')
  .version('3.1.0');

// ── Global Options ────────────────────────────────────────────────

program
  .option('--market-url <url>', 'Marketplace API URL (or set MARKET_API_URL env)', process.env.MARKET_API_URL ?? 'https://market.aitboy.cn')
  .option('--api-key <key>', 'API key for marketplace authentication (or set MARKET_API_KEY env)', process.env.MARKET_API_KEY ?? '');

// ── Register Subcommands ───────────────────────────────────────────

registerSkillCommand(program);
registerMcpCommand(program);
registerCacheCommand(program);
registerMigrateCommand(program);

// ── Parse & Execute ───────────────────────────────────────────────

program.parse(process.argv);
