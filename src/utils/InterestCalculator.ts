type InvestmentType = "STABLE" | "LIQUID";

export class InterestCalculator {
    private principal: number;
    private rate: number; // Interest rate in decimal
    private investmentType: InvestmentType;
    private entryPrice?: number;
    private exitPrice?: number;

    constructor(
        principal: number,
        rate: number,
        investmentType: InvestmentType,
        entryPrice?: number,
        exitPrice?: number
    ) {
        this.principal = principal;
        this.rate = rate / 100; // Convert percentage to decimal
        this.investmentType = investmentType;
        this.entryPrice = entryPrice;
        this.exitPrice = exitPrice;
    }

    private calculateFDOrSavingsInterest(): number {
        return this.principal * (1 + this.rate); // Interest earned only
    }

    private calculateArbitrageInterest(): number {
        if (this.entryPrice === undefined || this.exitPrice === undefined) {
            throw new Error("Entry and exit prices are required for arbitrage calculation.");
        }
        console.log(`This is the calculation : ${(this.exitPrice / this.entryPrice) * this.principal} entry: ${this.entryPrice} exit: ${this.exitPrice} principal: ${this.principal}`);
        return (this.exitPrice / this.entryPrice) * this.principal;
    }

    public getCompoundInterest(): number {
        switch (this.investmentType) {
            case "STABLE":
                return this.calculateFDOrSavingsInterest();
            case "LIQUID":
                return this.calculateArbitrageInterest();
            default:
                throw new Error("Invalid investment type");
        }
    }
}
