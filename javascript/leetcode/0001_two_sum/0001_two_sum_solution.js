import assert from './__assert.js'
/**
 * @param {number[]} nums
 * @param {number} target
 * @return {number[]}
 */
const twoSum = function(nums, target) {
    if(nums.length === 2) return [0,1]

    let hash= {}

    for (let i = 0; i < nums.length; i++) {
        let complement = target - nums[i];
        if (complement in hash) {
            return [hash[complement], i]
        }
        hash [nums[i]] = i
    }

    return []
};


let testCases = [
    {"id": 1, "nums": [2, 7, 11, 15], "target": 9, "expected": [0, 1]},
    {"id": 2, "nums": [3, 2, 4], "target": 6, "expected": [1, 2]},
    {"id": 3, "nums": [3, 3], "target": 6, "expected": [0, 1]},
    {"id": 4, "nums": [1, 5, 8, 3], "target": 11, "expected": [2, 3]},
    {"id": 5, "nums": [10, 20, 30, 40], "target": 50, "expected": [1, 2]},
    {"id": 6, "nums": [4, 7, 1, 9, 3], "target": 12, "expected": [3, 4]},
    {"id": 7, "nums": [1, 2, 3, 4, 5], "target": 9, "expected": [3, 4]},
    {"id": 8, "nums": [11, 15, 2, 7], "target": 9, "expected": [2, 3]},
    {"id": 9, "nums": [5, 10, 15, 20, 25], "target": 35, "expected": [2, 3]},
    {"id": 10, "nums": [8, 1, 6, 3, 9], "target": 7, "expected": [1, 2]},
    {"id": 11, "nums": [14, 2, 8, 19, 5], "target": 21, "expected": [1, 3]},
    {"id": 12, "nums": [100, 200, 300], "target": 500, "expected": [1, 2]},
    {"id": 13, "nums": [6, 4, 3, 8], "target": 11, "expected": [2, 3]},
    {"id": 14, "nums": [7, 10], "target": 17, "expected": [0, 1]},
    {"id": 15, "nums": [5, 4, 3, 2, 1], "target": 3, "expected": [3, 4]},
    {"id": 16, "nums": [0, 0], "target": 0, "expected": [0, 1]},
    {"id": 17, "nums": [-1, 1], "target": 0, "expected": [0, 1]},
    {"id": 18, "nums": [100, 200], "target": 300, "expected": [0, 1]},
    {"id": 19, "nums": [5, 5], "target": 10, "expected": [0, 1]},
    {"id": 20, "nums": [-5, -5], "target": -10, "expected": [0, 1]},
];

let testCount = testCases.length;
let testPassed = 0;
let testFailed = 0;
for (let i = 0; i < testCases.length; i++) {
    const testCase = testCases[i];
    const id = testCase.id;
    const nums = testCase.nums;
    const target = testCase.target;
    const expected = testCase.expected;
    const actual = twoSum(nums, target);
    const result = assert.equals(actual, expected)
    console.log(`ID ${id}`, result);

    console.log(`Test Count ${i + 1}, ${testPassed} passed, ${testFailed} failed`);
}


