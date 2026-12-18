# Merge three sorted collections

`merge(collection_1, collection_2, collection_3)` accepts three arrays of integers and returns a new ascending array with duplicates preserved. Collections 1 and 3 are already in ascending order. Collection 2 is in descending order.

## Setup and commands

Install Node.js 24 or later with npm. The project uses Node's built-in TypeScript support and test runner, so there are no third-party dependencies.

```sh
npm ci
npm start
npm test
```

`npm start` runs the example. `npm test` runs the unit tests.

## Algorithm

Start at the first element of collections 1 and 3 and the last element of collection 2. Compare the next available values, append the smallest, and move only that collection's index. The algorithm reads each input in ascending order without using a sort function or modifying the arrays.

With N total input elements, the algorithm takes O(N) time and O(1) auxiliary space, excluding the O(N) output array.
