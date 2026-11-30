console.log("Script 2 executed");
paragraph.textContent = "hello";
console.log(
  "Paragraph:",
  paragraph ? paragraph.textContent : "NOT FOUND — parser has not reached it"
);