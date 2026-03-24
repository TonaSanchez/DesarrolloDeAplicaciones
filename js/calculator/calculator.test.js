const calculator = require('./calculator');

test('adds 1 + 2 to equal 3', () => {
  expect(calculator.add(1, 2)).toBe(3);
});

test('adds -4 + 8 to equal 4', () => {
  expect(calculator.add(-4, 8)).toBe(4);
});

test('subtract 5 - 4 to equal 1', () => {
  expect(calculator.subtract(5, 4)).toBe(1);
});

test('subtract -5 - -10 to equal 5', () => {
  expect(calculator.subtract(-5, -10)).toBe(5);
});


test("divide 10 / 2 equal 5",() => {
  expect(calculator.divide(10, 2)).toBe(5);
});


test("divide 390/ 3 equal 130",() => {
  expect(calculator.divide(390, 3)).toBe(130);
});


test("multiply 390 * 3 equal 1170",() => {
  expect(calculator.multiply(390, 3)).toBe(1170);
});

test("multiply 20.7 * 4 equal 82.4",() => {
  expect(calculator.multiply(20.7223, 4)).toBeCloseTo(82.9,1);
});