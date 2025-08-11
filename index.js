function telephoneCheck(str) {
  const RegExp1 = /^1?\s?\(?(\d{3})\)?\s?\-?(\d{3})\s?\-?(\d{4})$/;
  const RegExp2 = /^1?\s?\((\d{3})\)\s?(\d{3})\s?\-?(\d{4})$/;

  const ReqExp3 = /[\(\)]/;

  if (ReqExp3.test(str)) {
    return RegExp2.test(str);
  }

  return RegExp1.test(str);
}

telephoneCheck('1 555 555-5555');

const testArr = [
  '555-555-5555',
  '(555)555-5555',
  '(555) 555-5555',
  '555 555 5555',
  '5555555555',
  '1 555 555 5555',
  '555-5555',
  '5555555',
  '1 555)555-5555',
  '1 456 789 4444',
  '123**&!!asdf#',
  '55555555',
  '(6054756961)',
  '2 (757) 622-7382',
  '0 (757) 622-7382',
  '-1 (757) 622-7382',
  '2 757 622-7382',
  '10 (757) 622-7382',
  '2(757)6227382',
  '2(757)622-7382',
  '555)-555-5555',
  '(555-555-5555',
  '(555)5(55?)-5555',
  '55 55-55-555-5',
];

function test(arr) {
  for (const number of arr) {
    console.log(`Is number ${number} valid--- `, telephoneCheck(number));
  }
}

test(testArr);
