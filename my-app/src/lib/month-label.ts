export function currentMonthName() {
  return new Date().toLocaleDateString("en-IN", {
    month: "long",
    timeZone: "Asia/Kolkata",
  });
}