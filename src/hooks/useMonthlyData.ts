import { useEffect, useMemo, useState } from "react";
import { getRandomContinuousMonths } from "../utils/DataProducer";

/** 
 * A custom hook for fetching monthly data 
 * @param {Object} params - The parameters object 
 * @param {any} params.data - The dataset to process 
 * @param {"FD" | "SAVING" | "STOCK"| "GOLD" | "GRAINS" | "FOOD" | "ARBITRAGE" | "LIQUID"} params.assetType - Type of asset 
 * @param {number} params.duration - Duration in months 
 * @returns {any[]} - The generated monthly data
 */

type AssetType = "FD" | "SAVING" | "STOCK" | "GOLD" | "GRAINS" | "FOOD" | "ARBITRAGE" | "LIQUID";

interface MonthlyDataParams {
    data: any;
    assetType: AssetType;
    duration: number;
}

export default function useMonthlyData({ data, assetType, duration }: MonthlyDataParams) {
    return useMemo(() => getRandomContinuousMonths(data, assetType, duration), []);
    // const [monthlyData, setMonthlyData] = useState<any[]>([]);

    // useEffect(() => {
    //     const generatedData = getRandomContinuousMonths(data, assetType, duration);
    //     setMonthlyData(generatedData);
    // }, [data, assetType, duration]);

    // return monthlyData;
}
