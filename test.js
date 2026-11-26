const assert = require("assert");
const { plan } = require("./route");
const layout = ["Produce", "Bakery", "Meat", "Pantry", "Dairy", "Frozen"];
let r = plan("milk\nbananas, bread\nchicken breast\nice cream\nmystery thing\nrice", layout);
assert.deepStrictEqual(r.map((x) => x.section), ["Produce", "Bakery", "Meat", "Pantry", "Dairy", "Frozen", "Not sorted"]);
// longest keyword wins: "ice cream" is Frozen, not Dairy's "cream"
assert.deepStrictEqual(r.find((x) => x.section === "Frozen").items, ["ice cream"]);
// reversed store layout reverses the route
r = plan("milk\nbananas", ["Dairy", "Produce"]);
assert.deepStrictEqual(r.map((x) => x.section), ["Dairy", "Produce"]);
// forced section
r = plan("special oil @Dairy", layout);
assert.deepStrictEqual(r, [{ section: "Dairy", items: ["special oil"] }]);
console.log("ok");
