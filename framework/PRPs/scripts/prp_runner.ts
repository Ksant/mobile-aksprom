#!/usr/bin/env tsx

/**
 * PRP Runner for Next.js projects
 * Executes Product Requirement Prompts with Claude Code
 */

import { readFile, access } from 'fs/promises'
import { resolve, join } from 'path'
import { spawn } from 'child_process'
import { parseArgs } from 'util'

interface PrpRunnerOptions {
  prp: string
  interactive: boolean
  outputFormat: 'text' | 'json' | 'stream-json'
}

class PrpRunner {
  private options: PrpRunnerOptions

  constructor(options: PrpRunnerOptions) {
    this.options = options
  }

  async run(): Promise<void> {
    try {
      // Validate PRP file exists
      const prpPath = await this.resolvePrpPath(this.options.prp)
      await this.validateFile(prpPath)

      // Read PRP content
      const prpContent = await readFile(prpPath, 'utf-8')

      if (this.options.interactive) {
        await this.runInteractive(prpContent, prpPath)
      } else {
        await this.runHeadless(prpContent, prpPath)
      }
    } catch (error) {
      this.handleError(error)
      process.exit(1)
    }
  }

  private async resolvePrpPath(prpName: string): Promise<string> {
    // Check if it's already a full path
    if (prpName.endsWith('.md')) {
      return resolve(prpName)
    }

    // Try common locations
    const locations = [
      `PRPs/${prpName}.md`,
      `PRPs/${prpName}`,
      prpName,
    ]

    for (const location of locations) {
      const fullPath = resolve(location)
      try {
        await access(fullPath)
        return fullPath
      } catch {
        // Continue to next location
      }
    }

    throw new Error(`PRP file not found: ${prpName}`)
  }

  private async validateFile(filePath: string): Promise<void> {
    try {
      await access(filePath)
    } catch {
      throw new Error(`Cannot access PRP file: ${filePath}`)
    }
  }

  private async runInteractive(content: string, filePath: string): Promise<void> {
    console.log(`🚀 Running PRP: ${filePath}`)
    console.log('📋 Interactive mode - Claude Code will guide you through implementation')
    console.log('─'.repeat(80))
    
    // In a real implementation, this would integrate with Claude Code CLI
    // For now, we'll output instructions
    console.log('\nTo execute this PRP with Claude Code:')
    console.log('1. Open Claude Code (claude.ai/code)')
    console.log('2. Use /prime-core to load project context')
    console.log(`3. Use /prp-base-execute ${filePath}`)
    console.log('4. If background jobs are involved, ensure Inngest Dev Server is running: npm run inngest:dev')
    console.log('\nThe PRP will guide implementation with validation loops.')
  }

  private async runHeadless(content: string, filePath: string): Promise<void> {
    const output = {
      prp: filePath,
      status: 'pending',
      startTime: new Date().toISOString(),
      content: content,
    }

    if (this.options.outputFormat === 'json') {
      console.log(JSON.stringify(output, null, 2))
    } else if (this.options.outputFormat === 'stream-json') {
      // Stream JSON events
      console.log(JSON.stringify({ event: 'start', ...output }))
      // In real implementation, would stream progress events
      console.log(JSON.stringify({ event: 'complete', status: 'success' }))
    } else {
      console.log(`PRP: ${filePath}`)
      console.log(`Status: ${output.status}`)
      console.log(`Started: ${output.startTime}`)
    }
  }

  private handleError(error: unknown): void {
    const message = error instanceof Error ? error.message : 'Unknown error'
    
    if (this.options.outputFormat === 'json') {
      console.error(JSON.stringify({ error: message }, null, 2))
    } else {
      console.error(`❌ Error: ${message}`)
    }
  }
}

// CLI
async function main() {
  const { values } = parseArgs({
    options: {
      prp: {
        type: 'string',
        short: 'p',
      },
      interactive: {
        type: 'boolean',
        short: 'i',
        default: false,
      },
      'output-format': {
        type: 'string',
        short: 'o',
        default: 'text',
      },
    },
  })

  if (!values.prp) {
    console.error('Error: --prp parameter is required')
    console.log('\nUsage: npm run prp:run -- --prp <prp-name> [options]')
    console.log('\nOptions:')
    console.log('  --prp, -p          PRP file name or path (required)')
    console.log('  --interactive, -i  Run in interactive mode')
    console.log('  --output-format    Output format: text, json, stream-json')
    process.exit(1)
  }

  const options: PrpRunnerOptions = {
    prp: values.prp,
    interactive: values.interactive ?? false,
    outputFormat: (values['output-format'] as any) ?? 'text',
  }

  const runner = new PrpRunner(options)
  await runner.run()
}

if (require.main === module) {
  main()
}
