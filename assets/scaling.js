// Recipe scaling math. Plain functions, no DOM, no dependencies.

// The amount for `servings` when the recipe gives `baseAmount` for
// `baseServings`. Scaling is linear: double the servings, double the amount.
function scaleAmount(baseAmount, baseServings, servings) {
  return baseAmount * servings / baseServings;
}

// Kitchen text for an amount: grams as whole numbers, anything else
// rounded to the nearest quarter and written as a fraction.
//   formatAmount(312.4, "g")   -> "312 g"
//   formatAmount(1.5, "tsp")   -> "1 1/2 tsp"
//   formatAmount(0.75, "")     -> "3/4"
function formatAmount(value, unit) {
  if (unit === "g") return Math.round(value) + " g";
  var quarters = Math.round(value * 4);
  var whole = Math.floor(quarters / 4);
  var part = ["", "1/4", "1/2", "3/4"][quarters % 4];
  var text = whole && part ? whole + " " + part : String(whole || part || "0");
  return unit ? text + " " + unit : text;
}

// Lets node (and its tests) require this file; browsers skip it.
if (typeof module !== "undefined") {
  module.exports = { scaleAmount: scaleAmount, formatAmount: formatAmount };
}
