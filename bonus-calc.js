/* Integer yen/minute arithmetic, without floating-point rounding. */
(() => {
 'use strict';
 function calculate(budget, minutes, override = null, farms = minutes.map(() => 0n)) {
  const totalMinutes = minutes.reduce((sum, value) => sum + value, 0n);
  const farmTotal = farms.reduce((sum, value) => sum + value, 0n);
  const timeBudget = budget;
  const automaticRate = totalMinutes > 0n ? timeBudget * 60n / totalMinutes : 0n;
  const rate = override === null ? automaticRate : override;
  const timeAmounts = minutes.map(value => rate * value / 60n);
  const timePaid = timeAmounts.reduce((sum, value) => sum + value, 0n);
  const amounts = timeAmounts.map((value, i) => value + farms[i]);
  const paid = amounts.reduce((sum, value) => sum + value, 0n);
  return {farmTotal, timeBudget, totalMinutes, automaticRate, rate, farms, timeAmounts, timePaid, amounts, paid, remaining: budget - timePaid};
 }
 if (typeof module !== 'undefined') module.exports = {calculate};
 else window.BonusMath = {calculate};
})();

