/* Where results go and what takers see. */
window.APT = {
  // Web3Forms access key: each result is emailed to the address that requested it.
  web3formsKey: "463b3c15-6c20-4425-9119-d85818cc0a84",
  // Google Sheet (optional): Apps Script Web app URL ending in /exec. Needed only for admin.html.
  endpoint: "https://script.google.com/macros/s/AKfycbwjwRI4ZVHnwfVICNt_5oCYVua0uRAH3BxIHOzTyHLToBi8bI69hV1Hw6MiBSokwp880A/exec",
  // Show takers their raw score out of 50. IQ figures are never shown to takers.
  showScore: false,
  // Show takers a reasoning profile: a spider chart of six skills relative to each other, their two strongest areas and one area to grow.
  showProfile: true
};
