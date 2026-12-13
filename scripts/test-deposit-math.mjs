import assert from 'node:assert/strict';

function calcDepositPenalty({ withheldAmount, penaltyMultiplier, penaltyAdditive = false, fixedPenaltyUsd = 0, isOverdue = true, badFaith = true }) {
  const principalClaim = withheldAmount;
  let statutoryDamages = 0;
  if (isOverdue || badFaith) {
    if (penaltyAdditive && penaltyMultiplier >= 1) {
      statutoryDamages = Math.round(withheldAmount * penaltyMultiplier) + fixedPenaltyUsd;
    } else if (penaltyMultiplier > 1) {
      statutoryDamages = Math.round(withheldAmount * (penaltyMultiplier - 1)) + fixedPenaltyUsd;
    } else {
      statutoryDamages = fixedPenaltyUsd;
    }
  }
  return { principalClaim, statutoryDamages, totalClaim: principalClaim + statutoryDamages };
}

// CA: Cal. Civ. Code § 1950.5(l) — $2,800 principal + up to 2x ($5,600) bad-faith damages = $8,400 (3x total)
const ca = calcDepositPenalty({ withheldAmount: 2800, penaltyMultiplier: 2, penaltyAdditive: true });
assert.equal(ca.principalClaim, 2800);
assert.equal(ca.statutoryDamages, 5600);
assert.equal(ca.totalClaim, 8400);

// NY: 2x inclusive cap — $2,000 principal + $2,000 penalty = $4,000 (2x total)
const ny = calcDepositPenalty({ withheldAmount: 2000, penaltyMultiplier: 2, penaltyAdditive: false });
assert.equal(ny.totalClaim, 4000);

// TX: 3x inclusive + $100 fixed — $1,500 principal + $3,100 penalty = $4,600
const tx = calcDepositPenalty({ withheldAmount: 1500, penaltyMultiplier: 3, penaltyAdditive: false, fixedPenaltyUsd: 100 });
assert.equal(tx.totalClaim, 4600);

// FL: 1x (principal only, no statutory multiplier)
const fl = calcDepositPenalty({ withheldAmount: 1800, penaltyMultiplier: 1, penaltyAdditive: false });
assert.equal(fl.totalClaim, 1800);

// IL: 2x inclusive
const il = calcDepositPenalty({ withheldAmount: 2200, penaltyMultiplier: 2, penaltyAdditive: false });
assert.equal(il.totalClaim, 4400);

console.log('ALL DEPOSIT MATH TESTS PASSED (CA, NY, TX, FL, IL)');
