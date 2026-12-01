export function isNameValid(name) {
   const cleanName = name.trim();
   if (
      cleanName.length > 1 &&
      !cleanName.startsWith("-") &&
      !cleanName.endsWith("-") &&
      !cleanName.includes("--") &&
      !cleanName.includes("  ")
   ) {
      return true;
   } else return false;
}

export function isMailValid(mail) {
   const mailParts = mail.split("@");
   if (
      mailParts.length === 2 &&
      mailParts[0].length > 0 &&
      mailParts[1].includes(".") &&
      !mailParts[1].startsWith(".") &&
      !mailParts[1].endsWith(".")
   ) {
      return true;
   } else return false;
}

export function isPhoneValid(phone) {
   if (phone.length > 5 && phone.length < 16) {
      return true;
   } else return false;
}
