// PURE: output depends only on inputs
const add = (a, b) => a + b;

// IMPURE: depends on external variable (can change over time)
let taxRate = 0.18;
const priceWithTax = (price) => price * (1 + taxRate);

// IMPURE: depends on time / randomness
const greet = () => `Hello, it is ${new Date().getHours()}h`;
const roll = () => Math.floor(Math.random() * 6) + 1;

// IMPURE: mutates its argument
const addItemImpure = (cart, item) => {
  cart.push(item);
  return cart;
};

// PURE: returns a new array, input is untouched
const addItemPure = (cart, item) => [...cart, item];

// MUTATION (changes the original object)
const user = { name: "Asha", city: "Pune" };
user.city = "Mumbai";

// IMMUTABLE UPDATE (original stays the same, a new object is returned)
const user1 = { name: "Asha", city: "Pune" };
const user2 = { ...user1, city: "Mumbai" };
console.log(user1.city); // "Pune"
console.log(user2.city); // "Mumbai"

// MIXED: logic and side effects together, hard to test
async function showUser(id) {
  const res = await fetch(`/api/users/${id}`);
  const user = await res.json();
  const label = `${user.firstName} ${user.lastName}`.toUpperCase();
  document.title = label;
  localStorage.setItem("lastUser", id);
}

// SEPARATED: pure logic in the middle, side effects at the edges
const toLabel = (user) =>
  `${user.firstName} ${user.lastName}`.toUpperCase(); // pure

async function loadUser(id) {                         // side effect
  const res = await fetch(`/api/users/${id}`);
  return res.json();
}

async function showUserSeparated(id) {
  const user = await loadUser(id);      // effect
  document.title = toLabel(user);       // effect using pure function
  localStorage.setItem("lastUser", id); // effect
}

/*
    Composition means building bigger behaviour by combining small, focused pieces.
    Function composition: output of one function becomes input of the next.
    Component composition (React): build UIs by nesting components, props, and children.
*/

const trim = (s) => s.trim();
const lower = (s) => s.toLowerCase();
const spacesToDashes = (s) => s.replace(/\s+/g, "-");

// Manual composition (hard to read when long)
const toSlugManual = (s) => spacesToDashes(lower(trim(s)));

// Generic pipe: runs functions left to right
const pipe = (...fns) => (x) => fns.reduce((acc, fn) => fn(acc), x);

const toSlug = pipe(trim, lower, spacesToDashes);

console.log(toSlug("  Hello World  ")); // "hello-world"