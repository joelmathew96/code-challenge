// Undefined variable lhsPriority
const sortedBalances = useMemo(() => {
  return balances.filter((balance: WalletBalance) => {
    const balancePriority = getPriority(balance.blockchain);
    if (lhsPriority > -99) {  // ❌ lhsPriority is undefined
      if (balance.amount <= 0) {
        return true;
      }
    }
    return false;
  })

  // Fixed code - Use the variable already declared (balancePriority) and adjust logic:
  .filter((balance) => getPriority(balance.blockchain) > -1 && balance.amount > 0)

  // Redundant iterations for formatting
  const formattedBalances = sortedBalances.map((balance: WalletBalance) => {
  return { ...balance, formatted: balance.amount.toFixed() }
})

//Fixed code - Combine formatting into the useMemo that also filters and sorts
.map((balance) => ({
  ...balance,
  formatted: balance.amount.toFixed(2),
}));


//.toFixed() without a parameter defaults to 0 decimals — not consistent for currency display.
formatted: balance.amount.toFixed()

//Fixed code -  Include parameter for toFixed()
formatted: balance.amount.toFixed(2)

  