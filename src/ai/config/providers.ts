/**
 * AI Provider Configuration
 * Manages API keys and provider settings
 */

/**
 * Check if required API keys are configured
 * @returns true if API keys are available
 */
export function hasApiKey(): boolean {
    // Check for environment variables or config
    return !!process.env.OPENAI_API_KEY || 
           !!process.env.ANTHROPIC_API_KEY || 
           !!process.env.GEMINI_API_KEY;
}

/**
 * Get configured AI provider
 * @returns Provider name (openai, anthropic, gemini, etc.)
 */
export function getProvider(): string {
    if (process.env.OPENAI_API_KEY) return 'openai';
    if (process.env.ANTHROPIC_API_KEY) return 'anthropic';
    if (process.env.GEMINI_API_KEY) return 'gemini';
    return 'none';
}
