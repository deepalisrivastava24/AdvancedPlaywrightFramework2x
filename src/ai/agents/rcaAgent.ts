/**
 * RCA (Root Cause Analysis) Agent
 * Analyzes test failures to provide RCA verdicts
 */

export interface RcaVerdict {
    verdict: string;
    confidence: number;
    fixes: string[];
    details?: string;
    severity?: 'low' | 'medium' | 'high' | 'critical';
    priority?: 'low' | 'medium' | 'high';
    rootCause?: string;
}

/**
 * Analyze test failure and provide RCA verdict
 * @param errorInfo - Error information (can be string or object)
 * @param testName - Name of the failed test (optional if errorInfo is object)
 * @returns RCA verdict with fixes
 */
export async function analyzeFailure(
    errorInfo: string | { title?: string; fullTitle?: string; file?: string; error?: string; stack?: string },
    testName?: string
): Promise<RcaVerdict> {
    let testNameValue = testName || '';
    let errorMessage = '';
    
    if (typeof errorInfo === 'string') {
        errorMessage = errorInfo;
        testNameValue = testName || 'Unknown';
    } else {
        testNameValue = errorInfo.title || errorInfo.fullTitle || testName || 'Unknown';
        errorMessage = errorInfo.error || '';
    }
    
    // Stub implementation - can be extended with AI logic
    return {
        verdict: 'Unknown',
        confidence: 0,
        fixes: ['Check test logs for more details'],
        details: `Analysis for: ${testNameValue}`,
        severity: 'medium',
        priority: 'medium',
        rootCause: errorMessage || 'Unable to determine root cause'
    };
}
