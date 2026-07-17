const normalizeResumeText = (text) => {
  return text
    .replace(/\r\n/g, "\n")
    .replace(/\t/g, " ")
    .replace(/[ ]{2,}/g, " ")
    .replace(/\n{3,}/g, "\n\n")
    .replace(/\f/g, "")
    .replace(/[\u200B-\u200D\uFEFF]/g, "")
    .trim();
};

module.exports = {
  normalizeResumeText,
};