export const calculatePercentage = (amount: number, percentage: number) => {
    return (amount * percentage) / 100;
}

export function calculateInvestmentPercentage(investedAmount: number, totalAvailable: number): number {
    if (totalAvailable === 0) return 0; // Avoid division by zero
    return (investedAmount / totalAvailable) * 100;
}