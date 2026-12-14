// A CommonJS module. Don't edit this file — edit the exercise.
function greet(name) {
  return `Hello, ${name}!`;
}
function shout(name) {
  return greet(name).toUpperCase();
}
module.exports = { greet, shout };
