# 100 Days of Code — JavaScript Learning Journey

Hi, I'm Kyenshak. This repo is where I'm documenting my self-directed 100 Days of Code challenge — starting from complete beginner level in JavaScript, and eventually working toward React, TypeScript, Python, and AI engineering.

I'm not rushing through this just to say I finished 100 days. My goal is to actually understand how JavaScript works, not just memorize syntax — so this repo will grow slowly, with real practice, real bugs I've debugged, and real projects along the way.

## How I'm learning

My process for each new topic follows:
Research → Explain in my own words → Get challenged on it → Predict code output → Practice → Debug → Build → Reflect

## Progress

- ✅ **Module 1: JavaScript Basics** (Days 1–5)
  Variables (`let`/`const`), all 8 data types, arithmetic/assignment/comparison/logical operators, template literals, type conversion, truthy & falsy values
- ✅ **Module 2: Conditional Logic** (Day 6)
  `if`/`else`/`else if`, nested conditions, ternary operator, `switch` statements, logical operators (`&&`, `||`, `!`)

- ✅ **Module 3: Functions** (Day 7 and 8)
  Function declarations, parameters/arguments, return values, function expressions, arrow functions, default parameters, scope, Boolean functions, functions + conditions

- ✅ **Module 4: Arrays** (Day 9)
  Creating/accessing/updating arrays, `.length`, `push()`/`pop()`, `shift()`/`unshift()`, `includes()`/`indexOf()`, `slice()`/`splice()`

- ✅ **Module 5: Loops** (Day 10 - 12)
  `for`, `while`, `do...while`, `for...of`, looping through arrays, `break`, `continue`, nested loops

- ✅ **Module 6: Objects** (Day 13-15)
  Object literals, properties, methods, dot/bracket notation, adding/updating/deleting properties, nested objects, arrays of objects

- 🔜 **Module 7: Higher-Order Functions & Array Methods** — up next

## Mini Projects

- [Age Calculator](MODULE1/ageCalculator.js): calculates age from birth year
- [Temperature Converter](MODULE1/temperature-converter.js): converts Celsius to Fahrenheit and Kelvin
- [Tip Calculator](MODULE1/tipCalculator.js): calculates tip amount and total bill
- [Grade Checker](MODULE2/grade_checker.js): checks grade based on score, using Nigeria's university grading scale
- [Calculator](MODULE3/mini-calculator.js): Started with four separate functions (add, subtract, multiply, divide), each reusable on its own. Then combined them into a single `calculate(a, b, operation)` function using a switch statement, so one function can handle any operation by calling the right one internally. Also handles divide-by-zero with a friendly message instead of letting it silently return Infinity.
- [Student List Manager](MODULE4/studentListManager.js) — six reusable functions (add, remove, check enrollment, find position, update name, count) working together on a shared student array, using every core array method from this module
- [Number Analyzer](MODULE5/numberAnalyzer.js) — Takes an array of numbers and analyzes it in a single pass through a loop, tracking the sum, average, largest, smallest, and count of even/odd numbers all at once — rather than looping through the array separately for each stat. Prints a readable summary and also returns everything as an object, so the results can be reused elsewhere in code if needed.
- [Student Profile System](MODULE6/studentProfileSystem.js) — six functions (add, find, update GPA, add/remove course, display profile) operating on an array of richly nested student objects (personal info, address, and academics all nested together). Reuses a single search function across multiple operations instead of duplicating lookup logic, and handles edge cases like duplicate courses and missing students gracefully using truthy/falsy checks.

## Why I'm doing this

I'm a student based in Jos, Nigeria, I am a cybersecurity student at federal university of technology Minna, I am interested in Network and security Engineering and Cloud Security. Learning to code is part of a bigger push into web application security and building things myself instead of just studying theory.

I'm posting daily updates about this journey on LinkedIn and Facebook too  this repo is the code behind those posts.