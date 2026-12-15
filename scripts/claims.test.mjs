import test from 'node:test';
import assert from 'node:assert/strict';
import { componentClaimsUsd, clampedSeniorFraction, enterpriseValueUsd } from './update.mjs';

test('preferred of zero is a balance, not a missing figure', () => {
  assert.equal(componentClaimsUsd(0, 0, 6_831_000, 0), -6_831_000);
  assert.equal(enterpriseValueUsd(150_000_000, 0, 0, 6_831_000), 143_169_000);
  assert.equal(clampedSeniorFraction(-6_831_000, 90_000, 2168, 0), 0);
});

test('a missing preferred balance is not treated as zero', () => {
  assert.equal(componentClaimsUsd(0, null, 1_000_000, 0), null);
  assert.equal(enterpriseValueUsd(150_000_000, 0, null, 1_000_000), null);
  assert.equal(clampedSeniorFraction(null, 90_000, 2168, 0), null);
});

test('positive preferred increases claims and is clamped at 100%', () => {
  assert.equal(componentClaimsUsd(0, 2_500_000, 1_000_000, 0), 1_500_000);
  const fraction = clampedSeniorFraction(1_500_000, 50_000, 10, 0);
  assert.equal(fraction, 1);
  assert.ok(clampedSeniorFraction(1_500_000, 100_000, 2168, 0) > 0);
  assert.ok(clampedSeniorFraction(1_500_000, 100_000, 2168, 0) < 1);
});
