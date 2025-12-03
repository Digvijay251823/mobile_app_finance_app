import { AssetType } from "../store/actions/CompoundThunk";
import { TransactionInterface, UserAssetInterface } from "../types/interfaces";
import { InterestCalculator } from "./InterestCalculator";

export class CompoundManager {
    private asset: UserAssetInterface;
    private updatedTransactionHistory: any[] = [];
    public totalInterestEarned: number = 0;
    public totalProfit: number = 0;
    public currentNav: number = 0;
    public period: number = 0;
    constructor(asset: UserAssetInterface, currentNav: number, month: number) {
        this.asset = asset;
        this.currentNav = currentNav;
        this.period = month;
        this.processTransactions();
    }

    private processTransactions() {
        const { assetType, transactionHistory }: { assetType: string, transactionHistory: TransactionInterface[] } = this.asset;
        for (const transaction of transactionHistory) {
            if (transaction?.period === this.period) {
                if (["FD", "SAVING", "BOND"].includes(assetType)) {
                    this.updatedTransactionHistory?.push({ ...transaction, entry: this.currentNav, exit: transaction.exit ?? 0 })
                    console.log("data putting into the new transaction ", assetType, ": ", { ...transaction, entry: this.currentNav, exit: transaction.exit ?? 0 })
                } else {
                    this.updatedTransactionHistory?.push({ ...transaction, entry: this.currentNav, exit: transaction.exit ?? 0 })
                    console.log("data putting into the new transaction for ", assetType, " : ", { ...transaction, entry: this.currentNav, exit: transaction.exit ?? 0 })
                }
                return;
            }
            let currentAmount = transaction.currentAmount ?? 0;
            let interest = 0;
            let profit = 0;
            if (!transaction?.rate) {
                throw new Error("This is a bug reporting to the team")
            }
            if (["SAVING"].includes(assetType)) {
                const entryPrice = transaction.entry ?? 0;
                const exitPrice = this.currentNav;
                console.log("This is entry and exit for ", assetType, " : ", `entry : ${entryPrice}, exit : ${exitPrice}`)
                if (!entryPrice || !exitPrice) continue;
                const interestCalculator = new InterestCalculator(
                    currentAmount,
                    Number(transaction.rate) ?? 0,
                    "LIQUID",
                    entryPrice,
                    exitPrice
                );
                const compoundedValue = interestCalculator.getCompoundInterest();
                console.log("This is compounded value for ", assetType, " compounded value: ", `${compoundedValue}`)
                interest = compoundedValue - currentAmount;
                console.log("This is % interest for ", assetType, " interest: ", `${interest}`)
                profit = interest;
                this.totalInterestEarned += interest
                this.totalProfit += profit
                this.updatedTransactionHistory.push({
                    ...transaction,
                    profit: profit,
                    currentAmount: transaction.currentAmount + profit,
                });
                const newAsset = { ...this.asset, totalInterestEarned: this.asset?.totalInterestEarned + interest, profit: profit, currentPeriod: this.period, compoundedValue: this.asset?.compoundedValue + compoundedValue, transactionHistory: this.updatedTransactionHistory, balance: this.asset?.balance + profit }
                console.log("Storing the asset", assetType, " compounded value: ", `${compoundedValue}`)
                this.asset = newAsset
            } else if (["FD", "BOND"].includes(assetType)) {
                const entryPrice = transaction.entry ?? 0;
                const exitPrice = this.currentNav;
                console.log("This is entry and exit for ", assetType, " : ", `entry : ${entryPrice}, exit : ${exitPrice}`)
                if (!entryPrice || !exitPrice) continue;
                const interestCalculator = new InterestCalculator(
                    currentAmount,
                    Number(transaction.rate) ?? 0,
                    "LIQUID",
                    entryPrice,
                    exitPrice
                );
                const compoundedValue = interestCalculator.getCompoundInterest();
                console.log("This is compounded value for ", assetType, " compounded value: ", `${compoundedValue}`)
                interest = compoundedValue - currentAmount;
                profit = interest;
                this.totalInterestEarned += interest
                this.totalProfit += profit
                this.updatedTransactionHistory.push({
                    ...transaction,
                    profit: profit,
                    currentAmount: transaction.currentAmount + profit,
                });
                const newAsset = { ...this.asset, totalInterestEarned: this.asset?.totalInterestEarned + interest, profit: profit, currentPeriod: this.period, compoundedValue: this.asset?.compoundedValue + compoundedValue, transactionHistory: this.updatedTransactionHistory, balance: this.asset?.balance + profit }
                console.log("Storing the asset", assetType, " compounded value: ", `${compoundedValue}`)
                this.asset = newAsset
            } else {
                const entryPrice = transaction.entry ?? 0;
                const exitPrice = this.currentNav;
                console.log("This is entry and exit for ", assetType, " : ", `entry : ${entryPrice}, exit : ${exitPrice}`)
                if (!entryPrice || !exitPrice) continue;
                const interestCalculator = new InterestCalculator(
                    currentAmount,
                    0,
                    "LIQUID",
                    entryPrice,
                    exitPrice
                );

                const compoundedValue = interestCalculator.getCompoundInterest();
                console.log("This is compounded value for ", assetType, " compounded value: ", `${compoundedValue}`)
                interest = compoundedValue - currentAmount;
                profit = interest,
                    this.totalInterestEarned += interest
                this.totalProfit += profit
                this.updatedTransactionHistory.push({
                    ...transaction,
                    entry: entryPrice,
                    exit: exitPrice,
                    currentAmount: transaction.currentAmount + profit,
                    compoundedValue: compoundedValue,
                    profit: transaction.profit ?? 0 + profit,
                })
                const newAsset = { ...this.asset, totalInterestEarned: this.asset?.totalInterestEarned + interest, profit: this.totalProfit, currentPeriod: this.period, compoundedValue: this.asset.compoundedValue + compoundedValue, transactionHistory: this.updatedTransactionHistory, balance: this.asset?.balance + profit }
                console.log("Storing the asset", assetType, " compounded value: ", `${compoundedValue}`)
                this.asset = newAsset
            }
        }
    }

    public getUpdatedTransactionHistory() {
        return this.updatedTransactionHistory;
    }

    public getInterestSummary() {
        return {
            asset: this.asset,
        };
    }
}
