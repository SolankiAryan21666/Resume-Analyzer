// Extract email, phone number, GitHub and LinkedIn from resume text
const extractContactInformation = (resumeText = "") => {
  // Extract email address
  const email =
    resumeText.match(/[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}/)?.[0] ||
    "";

  // Extract Indian mobile number
  const phone =
    resumeText
      .match(/(?:\+91[\s-]*)?([6-9][\d\s]{9,12})/)?.[0]
      ?.replace(/\D/g, "") || "";

  // Extract GitHub profile URL or username
  const github =
    resumeText.match(
      /(https?:\/\/)?(www\.)?github\.com\/[A-Za-z0-9_-]+/i,
    )?.[0] ||
    resumeText.match(/GitHub\s*[:-]\s*([^\n|]+)/i)?.[1]?.trim() ||
    "";

  // Extract LinkedIn profile URL or username
  const linkedin =
    resumeText.match(
      /(https?:\/\/)?(www\.)?linkedin\.com\/in\/[A-Za-z0-9_-]+/i,
    )?.[0] ||
    resumeText.match(/LinkedIn\s*[:-]\s*([^\n|]+)/i)?.[1]?.trim() ||
    "";

  return {
    email,
    phone,
    github,
    linkedin,
  };
};

module.exports = extractContactInformation;
