export function getRandomContinuousMonths(
    data: { Date: string;[key: string]: number | string | null }[],
    column: string,
    monthCount: number = 10
): number[] {
    const groupedByMonth = new Map<string, number[]>();
    let lastValidValue: number | null = null;

    data.forEach((entry) => {
        const date = new Date(entry.Date);
        const key = `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, "0")}`;

        if (!groupedByMonth.has(key)) {
            groupedByMonth.set(key, []);
        }

        let value = entry[column];
        if (value === null) {
            value = lastValidValue ?? 0;
        } else {
            lastValidValue = value as number;
        }

        groupedByMonth.get(key)?.push(value as number);
    });

    const months = Array.from(groupedByMonth.keys()).sort();
    if (months.length < monthCount) {
        throw new Error(`Not enough months available to pick ${monthCount} continuous months.`);
    }

    const startIndex = Math.floor(Math.random() * (months.length - monthCount + 1));
    const selectedMonths = months.slice(startIndex, startIndex + monthCount);

    return selectedMonths.flatMap((month) => groupedByMonth.get(month) ?? []);
}

export const applyLogScaling = (data: number[]) => {
    return data.map(value => Math.log(value + 1));
};

export const calculateEMA = (data: number[], alpha: number = 0.2) => {
    let ema = [data[0]]; // Start with first value
    for (let i = 1; i < data.length; i++) {
        ema.push(alpha * data[i] + (1 - alpha) * ema[i - 1]);
    }
    return ema;
};

export const calculateMovingAverage = (data: number[], period: number = 7) => {
    let smoothedData = [];
    for (let i = 0; i < data.length; i++) {
        const window = data.slice(Math.max(0, i - period + 1), i + 1);
        const average = window.reduce((sum, val) => sum + val, 0) / window.length;
        smoothedData.push(average);
    }
    return smoothedData;
};