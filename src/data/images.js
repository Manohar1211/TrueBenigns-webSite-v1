// Local assets for review. Replace illustrative photography with approved files here.
const descriptions = {
  hero: "Software engineers reviewing a laptop together",
  architecture: "Engineering team discussing system architecture",
  hiring: "Recruitment planning meeting",
  cloud: "Engineer monitoring cloud servers",
  workstation: "Developer reviewing code",
  erp: "Integrated business modules on a monitor",
  mobile: "Designers reviewing mobile screens",
  network: "Network engineers inspecting a server room",
  interview: "Panel meeting a candidate",
  payroll: "Payroll reporting interface",
  reception: "Office reception desk",
  coaching: "One-to-one career discussion",
  training: "Technical class with laptops",
  developers: "Application developers collaborating",
  operations: "Operations staff at work",
  celebration: "Colleagues celebrating together",
  security: "Cloud security review",
  workshop: "Instructor leading a workshop",
  budget: "Team reviewing budget figures",
  enterprise: "Security engineers monitoring infrastructure",
  workspace: "Open office with glass meeting rooms",
  dashboard: "Proposed HR dashboard with charts and onboarding tasks",
  wave: "",
  dots: "",
};
export default Object.fromEntries(
  Object.entries(descriptions).map(([key, alt]) => [
    key,
    {
      src: "/images/" + key + ".webp",
      alt: alt ? "Illustration · " + alt : "",
    },
  ]),
);
