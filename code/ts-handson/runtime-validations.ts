/*
Core idea

TypeScript types are erased at build time. 
They do not check data that arrives at runtime from an API, a file, localStorage, or a user

*/

interface User { id: number; name: string }

const res = await fetch("/api/user");
const user: User = await res.json(); // compiles, but nothing checks the shape

// 
/*
Solution Approach: 
One schema gives you both the runtime check and the TypeScript type, so they cannot drift apart.
*/

// { "id": 1, "name": "Pen", "price": 9.5, "tags": ["stationery"] }

import { z } from "zod";

const ProductSchema = z.object({
  id: z.number().int().positive(),
  name: z.string().min(1),
  price: z.number().nonnegative(),
  tags: z.array(z.string()),
});

type Product = z.infer<typeof ProductSchema>;

const ok = ProductSchema.safeParse({ id: 1, name: "Pen", price: 9.5, tags: [] });
console.log(ok.success); // true

const bad = ProductSchema.safeParse({ id: "1", name: "", price: -1, tags: [] });
console.log(bad.success); // false

/*

Cost: runtime checks add bundle size and CPU work. Validate at boundaries, not everywhere.
Duplication: avoid writing the type and the validator separately. Derive one from the other (z.infer).
Errors: decide what the UI does on invalid data (show a message, log, fall back to default).
Contract: for a team, a shared schema can be the source of truth for frontend and backend.x

*/