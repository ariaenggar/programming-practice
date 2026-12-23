const assert = {
    // --- Reporter Helper ---
    _report(passed, description, fallbackMsg) {
        if (passed) {
            console.log(`\x1b[32m✔ PASS:\x1b[0m ${description}`);
            return true;
        } else {
            console.error(`\x1b[31m✖ FAIL:\x1b[0m ${description}}`);
            return false;
        }
    },

    // Loose equality (==)
    isEqual(a, b) {
        if (a === b) return true;
        if (a == null || b == null) return a === b;
        if (typeof a !== typeof b) return false;

        // Handle primitive wrapper types / dates / regexes
        if (typeof a !== 'object') return false;

        // Handle arrays
        if (Array.isArray(a)) {
            if (!Array.isArray(b) || a.length !== b.length) return false;
            return a.every((val, index) => this.isEqual(val, b[index]));
        }

        // Handle objects
        const keysA = Object.keys(a);
        const keysB = Object.keys(b);
        if (keysA.length !== keysB.length) return false;

        return keysA.every(key => Object.prototype.hasOwnProperty.call(b, key) && this.isEqual(a[key], b[key]));
    },

    // Deep structural/value check
    equals(a, b) {
        const passed = this.isEqual(a, b);
        return this._report(
            passed,
            `Expected ${JSON.stringify(a)} to equal ${JSON.stringify(b)}`
        );
    },

    greaterThan(a, b, desc = `Expected ${a} > ${b}`) {
        return this._report(a > b, desc, `Value ${a} is not greater than ${b}`);
    },

    lessThan(a, b, desc = `Expected ${a} < ${b}`) {
        return this._report(a < b, desc, `Value ${a} is not less than ${b}`);
    },

    includes(container, value, desc = `Expected container to include target value`) {
        let passed = false;
        if (Array.isArray(container)) {
            passed = container.some(item => this.isEqual(item, value));
        } else if (container && typeof container.includes === 'function') {
            passed = container.includes(value);
        }
        return this._report(passed, desc, `Target item not found in container`);
    },

    matches(val, regex, desc = `Expected "${val}" to match ${regex}`) {
        const pattern = typeof regex === 'string' ? new RegExp(regex) : regex;
        const passed = pattern.test(String(val));
        return this._report(passed, desc, `Pattern test failed`);
    }
};

module.exports = assert;
