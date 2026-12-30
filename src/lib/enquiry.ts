/** Enquiry rules shared by the form and the API route. */
export type Enquiry = {
  name: string;
  company: string;
  phone: string;
  email: string;
  requirement: string;
  quantity: string;
  message: string;
};

export type EnquiryErrors = Partial<Record<keyof Enquiry, string>>;

export const emptyEnquiry: Enquiry = {
  name: "",
  company: "",
  phone: "",
  email: "",
  requirement: "",
  quantity: "",
  message: "",
};

const limits: Record<keyof Enquiry, number> = {
  name: 100,
  company: 150,
  phone: 25,
  email: 200,
  requirement: 100,
  quantity: 100,
  message: 3000,
};

export function parseEnquiry(input: unknown): Enquiry {
  const source = (input && typeof input === "object" ? input : {}) as Record<string, unknown>;
  const read = (key: keyof Enquiry) => {
    const value = source[key];
    return typeof value === "string" ? value.trim() : "";
  };
  return {
    name: read("name"),
    company: read("company"),
    phone: read("phone"),
    email: read("email"),
    requirement: read("requirement"),
    quantity: read("quantity"),
    message: read("message"),
  };
}

export function validateEnquiry(data: Enquiry): EnquiryErrors {
  const errors: EnquiryErrors = {};
  if (data.name.length < 2) errors.name = "Enter your full name.";
  if (data.company.length < 2) errors.company = "Enter your company name.";
  const digits = data.phone.replace(/\D/g, "");
  if (!/^[+\d][\d\s()-]*$/.test(data.phone) || digits.length < 8 || digits.length > 15)
    errors.phone = "Enter a phone number with 8 to 15 digits.";
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(data.email)) errors.email = "Enter an email address such as name@company.com.";
  if (!data.requirement) errors.requirement = "Choose the type of upper you need.";
  if (data.message.length < 10) errors.message = "Add a sentence or two about your requirement.";
  for (const key of Object.keys(limits) as (keyof Enquiry)[]) {
    if (data[key].length > limits[key]) errors[key] = `Keep this under ${limits[key]} characters.`;
  }
  return errors;
}

export function formatEnquiry(data: Enquiry): string {
  return [
    `Name: ${data.name}`,
    `Company: ${data.company}`,
    `Phone: ${data.phone}`,
    `Email: ${data.email}`,
    `Product requirement: ${data.requirement}`,
    `Estimated quantity: ${data.quantity || "Not specified"}`,
    "",
    data.message,
  ].join("\n");
}
