// --- وظائف معالجة النصوص ---

// 1. عكس سلسلة نصية
function reverseString(str) {
    // يمكن أيضاً استخدام: return str.split('').reverse().join('');
    let reversed = "";
    for (let i = str.length - 1; i >= 0; i--) {
        reversed += str[i];
    }
    return reversed;
}

// 2. عد الأحرف
function countCharacters(str) {
    return str.length;
}

// 3. كتابة الكلمات بحروف كبيرة
function capitalizeWords(sentence) {
    let words = sentence.split(" ");
    for (let i = 0; i < words.length; i++) {
        // نأخذ الحرف الأول ونحوله لكبير، ثم نضيف باقي الكلمة
        words[i] = words[i].charAt(0).toUpperCase() + words[i].slice(1);
    }
    return words.join(" ");
}


// --- دوال المصفوفات ---

// 1. إيجاد القيم القصوى والدنيا
function findMax(arr) {
    // يمكن أيضاً استخدام: return Math.max(...arr);
    if (arr.length === 0) return undefined;
    let max = arr[0];
    for (let i = 1; i < arr.length; i++) {
        if (arr[i] > max) max = arr[i];
    }
    return max;
}

function findMin(arr) {
    // يمكن أيضاً استخدام: return Math.min(...arr);
    if (arr.length === 0) return undefined;
    let min = arr[0];
    for (let i = 1; i < arr.length; i++) {
        if (arr[i] < min) min = arr[i];
    }
    return min;
}

// 2. مجموع عناصر المصفوفة
function sumArray(arr) {
    // يمكن أيضاً استخدام: return arr.reduce((a, b) => a + b, 0);
    let sum = 0;
    for (let i = 0; i < arr.length; i++) {
        sum += arr[i];
    }
    return sum;
}

// 3. تصفية المصفوفة بناءً على شرط معين (دالة callback)
function filterArray(arr, conditionCallback) {
    // يمكن أيضاً استخدام: return arr.filter(conditionCallback);
    let filtered = [];
    for (let i = 0; i < arr.length; i++) {
        if (conditionCallback(arr[i])) { // إذا تحقق الشرط نضف العنصر
            filtered.push(arr[i]);
        }
    }
    return filtered;
}


// --- الدوال الرياضية ---

// 1. المضروب (Factorial)
function factorial(n) {
    if (n < 0) return undefined; // لا يوجد مضروب للأعداد السالبة
    if (n === 0 || n === 1) return 1;
    let result = 1;
    for (let i = 2; i <= n; i++) {
        result *= i;
    }
    return result;
}

// 2. التحقق من الأعداد الأولية (Prime Numbers)
function isPrime(num) {
    if (num <= 1) return false; // 0 و 1 ليست أعداداً أولية، وكذلك الأعداد السالبة
    for (let i = 2; i <= Math.sqrt(num); i++) {
        if (num % i === 0) {
            return false; // إذا كان يقبل القسمة على أي عدد فهو ليس أولي
        }
    }
    return true; // إذا لم يقبل القسمة فهو عدد أولي
}

// 3. متتالية فيبوناتشي (Fibonacci Sequence)
function fibonacci(terms) {
    // الدالة تعيد مصفوفة تحتوي على المتتالية حتى عدد الحدود المطلوب
    if (terms <= 0) return [];
    if (terms === 1) return [0];
    
    let sequence = [0, 1];
    for (let i = 2; i < terms; i++) {
        // الحد الجديد هو مجموع الحدين السابقين
        sequence.push(sequence[i - 1] + sequence[i - 2]);
    }
    return sequence;
}

// ----------------------------------------------------
// أمثلة للاختبار والتجربة السريعة:
// ----------------------------------------------------
/*
console.log(reverseString("مرحبا بكم")); // طכב בלקם
console.log(countCharacters("JavaScript")); // 10
console.log(capitalizeWords("hello world from developer")); // Hello World From Developer

console.log(findMax([3, 1, 9, -2, 5])); // 9
console.log(findMin([3, 1, 9, -2, 5])); // -2
console.log(sumArray([1, 2, 3, 4, 5])); // 15
console.log(filterArray([1, 2, 3, 4, 5, 6], num => num % 2 === 0)); // [2, 4, 6] (أعداد زوجية)

console.log(factorial(5)); // 120
console.log(isPrime(11)); // true
console.log(isPrime(15)); // false
console.log(fibonacci(7)); // [0, 1, 1, 2, 3, 5, 8]
*/
