import Policy from "@/components/Policy";

export const metadata = { title: "Terms of service | Ethereal Logistics" };

export default function Page() {
  return <Policy title="Terms of service" sections={[["Using our service", "By booking with us you agree to these terms. Give accurate names, addresses, phone numbers, weights and descriptions, and keep your password private."], ["What you may not send", "Illegal goods, weapons, explosives, hazardous materials, live animals, cash, or anything banned by the law of the origin or destination country."], ["Packaging", "Pack items well enough to survive normal handling. Tell us if something is fragile."], ["Prices and payment", "You see the price before you pay. International shipments are quoted first, and duties, taxes or customs charges may apply."], ["Delivery times", "Times are estimates. Weather, traffic, security checks and customs can cause delays."], ["Law", "These terms are governed by the laws of the Federal Republic of Nigeria. Nothing here removes your rights as a consumer."]]} />;
}
