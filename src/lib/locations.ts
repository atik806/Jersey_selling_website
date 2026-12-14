/** Divisions of Bangladesh with their districts, used by the checkout address form. */
export const DIVISIONS: Record<string, string[]> = {
  Dhaka: ["Dhaka", "Gazipur", "Narayanganj", "Narsingdi", "Manikganj", "Munshiganj", "Tangail", "Faridpur", "Kishoreganj"],
  Chattogram: ["Chattogram", "Cox's Bazar", "Cumilla", "Feni", "Noakhali", "Brahmanbaria", "Chandpur", "Lakshmipur", "Rangamati"],
  Rajshahi: ["Rajshahi", "Bogura", "Pabna", "Naogaon", "Natore", "Sirajganj", "Chapainawabganj", "Joypurhat"],
  Khulna: ["Khulna", "Jashore", "Kushtia", "Satkhira", "Bagerhat", "Jhenaidah", "Magura", "Chuadanga"],
  Barishal: ["Barishal", "Patuakhali", "Bhola", "Pirojpur", "Barguna", "Jhalokati"],
  Sylhet: ["Sylhet", "Moulvibazar", "Habiganj", "Sunamganj"],
  Rangpur: ["Rangpur", "Dinajpur", "Kurigram", "Gaibandha", "Nilphamari", "Lalmonirhat", "Thakurgaon", "Panchagarh"],
  Mymensingh: ["Mymensingh", "Jamalpur", "Netrokona", "Sherpur"],
};

export const DIVISION_NAMES = Object.keys(DIVISIONS);

/** Inside-Dhaka pricing applies to Dhaka district only. */
export function isInsideDhaka(district: string | undefined): boolean {
  return district === "Dhaka";
}
