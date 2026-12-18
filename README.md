# TypeScript Merge with Unit Tests

A TypeScript project that merges three sorted arrays into a single array in ascending order.

## 🚀 Features

- Merges arrays in ascending and descending order
- Merges without using a sort function
- Handles duplicate values and empty arrays
- Keeps the original arrays unchanged
- Unit tests for different input cases

## 🛠️ Built With

- TypeScript
- Node.js (24 or later)
- Node.js Test Runner

## 🏃‍♂️ Getting Started

1. Clone the repository and open the project folder.
   ```bash
   git clone https://github.com/NaphatTor/typescript-with-unittest.git
   cd typescript-with-unittest
   ```

2. Install dependencies.
   ```bash
   npm install
   ```

3. Run the example.
   ```bash
   npm start
   ```

## 📝 Example

```typescript
merge([0, 4, 8], [9, 5, 1], [2, 3, 6]);
// [0, 1, 2, 3, 4, 5, 6, 8, 9]
```

## 🧪 Unit Tests

```bash
npm test
```

The tests cover duplicate values, empty arrays, different array lengths and check that the input arrays stay the same.

## ⚙️ How It Works

Collections 1 and 3 are sorted in ascending order, while collection 2 is sorted in descending order. The function reads collections 1 and 3 from the start and collection 2 from the end, always adding the smallest available value to the result.

- Time complexity `O(n)` where `n` is the total number of elements
- Extra space complexity `O(1)` (excluding the result array)

## 📁 Project Structure

```text
typescript-with-unittest/
├── src/
│   ├── merge.ts        # Merge function
│   └── example.ts      # Example usage
├── test/
│   └── merge.test.ts   # Unit tests
├── package.json
└── README.md
```
