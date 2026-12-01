import test from 'node:test';
import assert from 'node:assert/strict';
import { getPortalTransform, getSignedCircularOffset, wrapIndex } from './carousel';

test('wrapIndex wraps negative and overflowing indices cleanly', () => {
  assert.equal(wrapIndex(-1, 6), 5);
  assert.equal(wrapIndex(6, 6), 0);
  assert.equal(wrapIndex(8, 6), 2);
});

test('getSignedCircularOffset computes shortest signed arc across 6 portals', () => {
  assert.equal(getSignedCircularOffset(0, 0, 6), 0);
  assert.equal(getSignedCircularOffset(5, 0, 6), -1);
  assert.equal(getSignedCircularOffset(1, 0, 6), 1);
  assert.equal(getSignedCircularOffset(0, 5, 6), 1);
  assert.equal(getSignedCircularOffset(4, 0, 6), -2);
});

test('getPortalTransform centers active portal at front with higher zIndex and scale', () => {
  const center = getPortalTransform(2, 2, 6);
  const adjacent = getPortalTransform(3, 2, 6);
  const far = getPortalTransform(0, 2, 6);

  assert.equal(center.isCenter, true);
  assert.equal(center.scale, 1);
  assert.ok(center.zIndex > adjacent.zIndex);
  assert.ok(adjacent.zIndex > far.zIndex);
  assert.ok(adjacent.opacity > far.opacity);
});
