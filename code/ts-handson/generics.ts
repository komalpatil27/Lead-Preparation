/*
Generics let a function or type work with many types while keeping type safety. 
The caller's type flows through to the result.
*/

function first<T>(items: T[]): T | undefined {
  return items[0];
}

const n = first([1, 2, 3]);      // number | undefined
const s = first(["a", "b"]);     // string | undefined

// K must be an actual key of T
function getProp<T, K extends keyof T>(obj: T, key: K): T[K] {
  return obj[key];
}

const user = { id: 1, name: "Asha" };
getProp(user, "name");   // string
// getProp(user, "age"); // compile error: "age" is not a key

/*

Utility types (built in)
Utility 	    What it does
=======         ====================
Partial<T> ==>	 All properties optional
Required<T> ==>	 All properties required
Readonly<T> ==>	 All properties readonly
Pick<T, K> ==>	 Keep only keys K
Omit<T, K> ==>	 Remove keys K
Record<K, V> ==> Object with keys K and values V
ReturnType<F>==>	Return type of function F

*/

interface Product {
  id: number;
  name: string;
  price: number;
}

// Updates can change anything except the id
type ProductUpdate = Partial<Omit<Product, "id">>;

function updateProduct(p: Product, changes: ProductUpdate): Product {
  return { ...p, ...changes }; // immutable: returns a new object
}

console.log("Hey Komal")

const orders = [
  { id: 1, status: "paid" },
  { id: 2, status: "pending" },
  { id: 3, status: "paid" },
];

function groupBy<T, K extends string>(
  items: T[],
  keyOf: (item: T) => K
): Record<K, T[]> {
  const result = {} as Record<K, T[]>;
  for (const item of items) {
    const key = keyOf(item);
    (result[key] ??= []).push(item);
  }
  return result;
}

const grouped = groupBy(orders, (o) => o.status);
console.log(grouped);

// grouped.paid is { id: number; status: string }[]