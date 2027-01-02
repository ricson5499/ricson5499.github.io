import test from 'node:test';
import assert from 'node:assert/strict';
import { detectObjects } from '../detect.js';

function fixture() {
  const w = 50, h = 20, data = new Uint8Array(w * h * 4);
  const fill = (x, y, width, height, alpha = 255) => {
    for (let yy = y; yy < y + height; yy++)
      for (let xx = x; xx < x + width; xx++)
        data[(yy * w + xx) * 4 + 3] = alpha;
  };
  fill(2, 2, 5, 6);
  fill(10, 3, 3, 2);
  fill(35, 4, 6, 7);
  fill(48, 15, 1, 1, 5);
  return { data, w, h };
}

test('detect separate foreground components', () => {
  const {data,w,h} = fixture();
  assert.equal(detectObjects(data,w,h,8,1,0).length, 3);
});
test('merge nearby components but preserve distant sprites', () => {
  const {data,w,h} = fixture();
  const boxes = detectObjects(data,w,h,8,1,4);
  assert.equal(boxes.length, 2);
  assert.deepEqual(boxes[0], {x:2,y:2,w:11,h:6,area:36});
});
test('alpha threshold and minimum area filter noise', () => {
  const {data,w,h} = fixture();
  assert.equal(detectObjects(data,w,h,0,1,0).length, 4);
  assert.equal(detectObjects(data,w,h,0,8,0).length, 2);
});
test('fully transparent image yields no boxes', () => {
  assert.deepEqual(detectObjects(new Uint8Array(16),2,2,0,1,0), []);
});
