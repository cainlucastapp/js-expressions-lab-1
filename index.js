//! Start by creating the variables for the data recorded
//* Then work on the conversion of the temperature from Celsius to Fahrenheit (or viceversa)


//! Start the calculation of the total temperatures
//* Then apply the conversion to calculate the total in the other unit of measurement
//* Call the variables: tot_temperature_in_fahrenheit and tot_temperature_in_celsius

//! Start the calculation of the average temperatures
//* Call the variables: avg_temperature_in_fahrenheit and avg_temperature_in_celsius

//! Console.log the results for your own inspection if you'd like

//! After creating the four variables mentioned above, uncomment the following lines
//* This way you can export them to the test file, this is essential for the tests to work

const day1TempF = 32;
const day2TempC = 25;
const day3TempF = 70;
const day4TempC = 18;
const day5TempF = 80;
const day6TempC = 15;
const day7TempF = 72;
const day8TempC = 28;
const day9TempF = 68;
const day10TempC = 20;
const day11TempF = 75;
const day12TempC = 23;
const day13TempF = 82;
const day14TempC = 30;
const day15TempF = 65;
const day16TempC = 22;
const day17TempF = 77;
const day18TempC = 26;
const day19TempF = 78;
const day20TempC = 24;
const day21TempF = 73;
const day22TempC = 21;
const day23TempF = 79;
const day24TempC = 27;
const day25TempF = 71;
const day26TempC = 19;
const day27TempF = 74;
const day28TempC = 17;
const day29TempF = 76;
const day30TempC = 29;

//Conversion formulas
// Convert Celsius to Fahrenheit
const convertToFahrenheit = (tempInCelsius) => (tempInCelsius * 9 / 5) + 32;
// Convert Fahrenheit to Celsius
const convertToCelsius = (tempInFahrenheit) => (tempInFahrenheit - 32) * 5 / 9;

//Total in fahrenheit
let tot_temperature_in_fahrenheit =
  day1TempF + convertToFahrenheit(day2TempC) +
  day3TempF + convertToFahrenheit(day4TempC) +
  day5TempF + convertToFahrenheit(day6TempC) +
  day7TempF + convertToFahrenheit(day8TempC) +
  day9TempF + convertToFahrenheit(day10TempC) +
  day11TempF + convertToFahrenheit(day12TempC) +
  day13TempF + convertToFahrenheit(day14TempC) +
  day15TempF + convertToFahrenheit(day16TempC) +
  day17TempF + convertToFahrenheit(day18TempC) +
  day19TempF + convertToFahrenheit(day20TempC) +
  day21TempF + convertToFahrenheit(day22TempC) +
  day23TempF + convertToFahrenheit(day24TempC) +
  day25TempF + convertToFahrenheit(day26TempC) +
  day27TempF + convertToFahrenheit(day28TempC) +
  day29TempF + convertToFahrenheit(day30TempC);

//Average in fahrenheit
let avg_temperature_in_fahrenheit = tot_temperature_in_fahrenheit / 30;

//Total in celsius
let tot_temperature_in_celsius =
  convertToCelsius(day1TempF) + day2TempC +
  convertToCelsius(day3TempF) + day4TempC +
  convertToCelsius(day5TempF) + day6TempC +
  convertToCelsius(day7TempF) + day8TempC +
  convertToCelsius(day9TempF) + day10TempC +
  convertToCelsius(day11TempF) + day12TempC +
  convertToCelsius(day13TempF) + day14TempC +
  convertToCelsius(day15TempF) + day16TempC +
  convertToCelsius(day17TempF) + day18TempC +
  convertToCelsius(day19TempF) + day20TempC +
  convertToCelsius(day21TempF) + day22TempC +
  convertToCelsius(day23TempF) + day24TempC +
  convertToCelsius(day25TempF) + day26TempC +
  convertToCelsius(day27TempF) + day28TempC +
  convertToCelsius(day29TempF) + day30TempC;

//Average in celsius
let avg_temperature_in_celsius = tot_temperature_in_celsius / 30;

module.exports = {
    tot_temperature_in_fahrenheit,
    tot_temperature_in_celsius,
    avg_temperature_in_fahrenheit,
    avg_temperature_in_celsius
};

console.log("Total in Fahrenheit:", tot_temperature_in_fahrenheit);
console.log("Average in Fahrenheit:", avg_temperature_in_fahrenheit);
console.log("Total in Celsius:", tot_temperature_in_celsius);
console.log("Average in Celsius:", avg_temperature_in_celsius);
