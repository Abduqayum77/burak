console.log('Train started!');

/*
    request join,
    self destroy,
*/

// ******** Q-TASK ********
// Shunday function yozing, u 2 ta parametrgga ega bolib birinchisi object, ikkinchisi string. Agar string parametr objectni propertysi bolsa true bolmasa false qaytarsin. MASALAN: hasProperty({name: "BMW", model: "M3"}, "model") return true; hasProperty({name: "BMW", model: "M3"}, "year") return false.
function hasProperty(a: object, key: string): boolean {
    // return key in a;

    const objectKeys = Object.keys(a);
    console.log(objectKeys);

    return objectKeys.includes(key);
}

console.log(hasProperty({ name: 'BMW', model: 'M3' }, 'model'));

/*
 Traditional Frontend Development => BSSR (Admin) => EJS
 Modern Frontend Development      => SPA (Users' application)  => REACT
*/

// ******** P-TASK ********
// Shunday function yozing, u object qabul qilsin va arrayni object arrayga otkazib arrayni qaytarsin. MASALAN: objectToArray({a: 10, b: 20}) return [["a", 10], ["b", 20]].

// function objectToArray(a: object): [string, unknown][] {
//     return Object.entries(a);
// }

// console.log(objectToArray({ a: 10, b: 20 }));

// ******** O-TASK ********
// Shunday function yozing, u har xil valuelardan iborat array qabul qilsin va array ichidagi sonlar yigindisini hisoblab chiqqan javobni qaytarsin. MASALAN: calculateSumOfNumbers([10, "10", {son: 10}, true, 35]) return 45.

// function calculateSumOfNumbers(numbers: any[]): number {
//     return numbers.reduce(function (calculateTotal, number) {
//         if (typeof number === 'number') {
//             return calculateTotal + number;
//         }
//         return calculateTotal;
//     }, 0);
// }

// console.log(calculateSumOfNumbers([10, '10', { son: 10 }, true, 35]));

/* Project Standards:
 - Logging Standards --> Controller'dagi har bir method'ni log qilamiz
 - Naming Standards:
    function, method, variable => CAMEL CASE    goHome
    class => PASCAL                             MemberService
    folder, file => KEBAB
    css => SNAKE                                button_style
 - Error handling
*/

/*
 Tradinional API
 Rest API
 Graph API
*/

// ******** N-TASK ********
// Shunday function yozing, u string qabul qilsin va string palindrom yani togri oqilganda ham, orqasidan oqilganda ham bir hil oqiladigan soz ekanligini aniqlab boolean qiymat qaytarsin. MASALAN: palindromCheck("dad") return true; palindromCheck("son") return false.

// function palindromCheck(word: string): boolean {
//     const reversedWord = word.split('').reverse().join('');
//     console.log(reversedWord);

//     if (word === reversedWord) {
//         return true;
//     } else {
//         return false;
//     }
// }

// console.log(palindromCheck('dad'));

// ******** M-TASK ********
// Shunday function yozing, u raqamlardan tashkil topgan array qabul qilsin va array ichidagi har bir raqam uchun raqamni ozi va hamda osha raqamni kvadratidan tashkil topgan object hosil qilib, hosil bolgan objectlarni array ichida qaytarsin. MASALAN: getSquareNumbers([1, 2, 3]) return [{number: 1, square: 1}, {number: 2, square: 4}, {number: 3, square: 9}].

// function getSquareNumbers(numbers: number[]): object {
//     const result = [];

//     for (const value of numbers) {
//         result.push({
//             number: value,
//             square: value * value,
//         });
//     }

//     return result;
// }

// console.log(getSquareNumbers([1, 2, 3]));
