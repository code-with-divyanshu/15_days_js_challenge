// Chapter 14: Object methods
//
// Six tasks, one function each. Write each function in place
// of its throw line, then press Check. Task 6 is broken code to
// fix. The menu and DEFAULTS below are sample data you can try
// your functions on.

export const menu = {
  "Masala chai": 40,
  "Cutting chai": 25,
  "Bun maska": 35,
  "Parle-G": 10,
};

export const DEFAULTS = {
  sugar: "normal",
  size: "regular",
  kulhad: false,
  extraGinger: false,
};

// Task 1: menu board lines from the price object
//
// prices is an object of item names and prices, like menu.
// Return one line per item, in the order of the object's keys,
// written like 'Masala chai: ₹40' (the name, a colon and a
// space, then ₹ and the price).
//
//   Export:   menuLines(prices)
//   Returns:  an array of strings
//   Example:  menuLines(menu) gives
//             ['Masala chai: ₹40', 'Cutting chai: ₹25',
//              'Bun maska: ₹35', 'Parle-G: ₹10']
//   Edge:     an empty object gives []
//
// Stuck? Press "What do I do next?" under this task. Write
// your code in place of the throw line.
export function menuLines(prices) {
  return Object.entries(prices).map(([item, price]) => `${item}: ${price}`);
}

console.log("Task 1: menu board lines from the object ---");

console.log(menuLines(menu)); // ['Masala chai: ₹40', 'Cutting chai: ₹25', 'Bun maska: ₹35', 'Parle-G: ₹10']
console.log(menuLines({})); // []

console.log("\n");

// Task 2: a price rise on a new menu
//
// Return a new object with the same keys in the same order, and
// every price raised by percent percent, rounded to the nearest
// rupee with Math.round (a half rounds up: 27.5 becomes 28).
//
//   Export:   applyHike(prices, percent)
//   Returns:  a new object of prices
//   Example:  applyHike(menu, 10) gives
//             { 'Masala chai': 44, 'Cutting chai': 28,
//               'Bun maska': 39, 'Parle-G': 11 }
//   Edge:     a rise of 0 gives the same prices
//
// Careful: the object you are given must not change (the check
// passes a frozen one).
//
// Stuck? Press "What do I do next?" under this task. Write
// your code in place of the throw line.
export function applyHike(prices, percent) {
  return Object.fromEntries(
    Object.entries(prices).map(([item, price]) => [
      item,
      Math.round(price * (1 + percent / 100)),
    ]),
  );
}

console.log("Task 2: a price rise on a new menu ---");

console.log(applyHike(menu, 10)); // { 'Masala chai': 44, 'Cutting chai': 28, 'Bun maska': 39, 'Parle-G': 11 }
console.log(applyHike(menu, 0)); // { 'Masala chai': 40, 'Cutting chai': 25, 'Bun maska': 35, 'Parle-G': 10 }

console.log("\n");

// Task 3: chai settings filled in from the defaults
//
// Return a new object with every key of DEFAULTS, where any key
// in settings replaces the default.
//
//   Export:   withDefaults(settings)
//   Returns:  a new settings object
//   Example:  withDefaults({ sugar: 'less' }) gives
//             { sugar: 'less', size: 'regular', kulhad: false,
//               extraGinger: false }
//   Edge:     withDefaults({}) gives a copy of DEFAULTS
//
// Careful: neither DEFAULTS nor settings may change, and the
// result is never DEFAULTS itself. A second customer must get
// the real defaults, not the first customer's choices.
//
// Stuck? Press "What do I do next?" under this task. Write
// your code in place of the throw line.
export function withDefaults(settings) {
  return { ...DEFAULTS, ...settings };
}

console.log("Task 3: chai settings filled in from the defaults ---");

console.log(withDefaults({ sugar: "less" })); // { sugar: 'less', size: 'regular', kulhad: false, extraGinger: false }
console.log(withDefaults({})); // { sugar: 'normal', size: 'regular', kulhad: false, extraGinger: false }

console.log("\n");

// Task 4: a bill that can change but cannot grow
//
// Return a new bill { customer, total: 0, items: [] } that is
// sealed: its keys can change, but adding or deleting a key
// throws a TypeError. Sealed, not frozen.
//
//   Export:   openTab(customer)
//   Returns:  a sealed object
//   Example:  openTab('Ravi') gives
//             { customer: 'Ravi', total: 0, items: [] }, and
//             then tab.total = 65 works but
//             tab.discount = 10 throws
//
// Careful: every call makes a new bill with its own items
// array, so one customer's items never reach another's bill.
//
// Stuck? Press "What do I do next?" under this task. Write
// your code in place of the throw line.
export function openTab(customer) {
  return Object.seal({
    customer,
    total: 0,
    items: [],
  });
}

console.log("Task 4: a bill that can change but cannot grow ---");

const tab = openTab("Ravi");
console.log(tab); // { customer: 'Ravi', total: 0, items: [] }
console.log((tab.total = 65)); // 65
try {
  tab.discount = 10;
} catch (e) {
  console.log(e instanceof TypeError); // true
}

console.log("\n");

// Task 5: the menu frozen all the way down
//
// Freeze obj and every object and array inside it, at any
// depth. Return obj itself, the same object, not a copy.
// Values that are not objects are left as they are.
//
//   Export:   deepFreeze(obj)
//   Returns:  obj
//   Example:  const m = deepFreeze({ items: [{ price: 40 }] });
//             then m.items[0].price = 1 throws a TypeError
//   Edge:     a key holding null is left alone
//
// Careful: typeof says 'object' for null too, and null has no
// values to visit.
//
// Stuck? Press "What do I do next?" under this task. Write
// your code in place of the throw line.
export function deepFreeze(obj) {
  if (obj === null || typeof obj !== "object") {
    return obj;
  }

  for (const value of Object.values(obj)) {
    deepFreeze(value);
  }

  return Object.freeze(obj);
}

console.log("Task 5: the menu frozen all the way down ---");

const m = deepFreeze({ items: [{ price: 40 }] });
console.log(m); // { items: [ { price: 40 } ] }
try {
  m.items[0].price = 1;
} catch (e) {
  console.log(e instanceof TypeError); // true
}

console.log("\n");

// Task 6 (interview question): fix the draft that changes the
// real order
//
// This function is broken: making a draft also changes the real
// order. Fix it. It returns a copy of the order with a Parle-G
// ({ name: 'Parle-G', price: 10, qty: 1 }) added at the end of
// its items, and status 'draft'.
//
//   Export:   draftFromOrder(order)
//   Returns:  a new order object
//   Edge:     the order must not change at all, including its
//             items and customer, and changing the draft's
//             customer or items later must not reach it either
//
// The interviewer will ask: what is the difference between a
// shallow copy and a deep copy?
//
// Stuck? Press "What do I do next?" under this task. Fix the
// code below.
export function draftFromOrder(order) {
  const draft = structuredClone(order);
  draft.status = "draft";
  draft.items.push({ name: "Parle-G", price: 10, qty: 1 });
  return draft;
}

console.log("Task 6: fix the draft that changes the real order ---");

const order = {
  customer: { name: "Ravi", phone: "1" },
  items: [{ name: "Masala chai", price: 40, qty: 2 }],
  status: "placed",
};

const draft = draftFromOrder(order);
console.log(draft); // { customer: { name: 'Ravi', phone: '1' }, items: [ { name: 'Masala chai', price: 40, qty: 2 }, { name: 'Parle-G', price: 10, qty: 1 } ], status: 'draft' }
console.log(order); // { customer: { name: 'Ravi', phone: '1' }, items: [ { name: 'Masala chai', price: 40, qty: 2 } ], status: 'placed' }
