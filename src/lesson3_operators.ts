/*
=========================================================
LESSON 3: OPERATORS (MATH & COMPARISONS) - QUICK NOTES
=========================================================
1. MATH OPERATORS:
   +  Add           (10 + 5  -> 15)
   -  Subtract      (10 - 5  -> 5)
   *  Multiply      (10 * 5  -> 50)
   /  Divide        (10 / 5  -> 2)

2. COMPARISON OPERATORS (Always return boolean: true/false):
   ===  Strictly equal to        (10 === 10 -> true)
   !==  Strictly NOT equal to    (10 !== 5  -> true)
   >    Greater than             (10 > 5    -> true)
   <    Less than                (10 < 5    -> false)
   >=   Greater than or equal to (10 >= 10  -> true)
   <=   Less than or equal to    (5 <= 10   -> true)

3. GOLDEN RULE:
   =    Assigns a value (puts data into a variable)
   ===  Compares two values (asks a true/false question)
   * Never use == (double equals); always use === (triple equals).
=========================================================
*/

const laptopPrice:number=45000;
const mousePrice:number=1500;
const cupounDiscount:number=2500;
const totalPayable:number=((laptopPrice+mousePrice)-cupounDiscount);
console.log(`totalPayable:-  ${totalPayable}`);
const expectedAmount:number=44000;
const isPriceMatching:boolean=(totalPayable===expectedAmount);
console.log(`isPriceMatching result is ${isPriceMatching}`);