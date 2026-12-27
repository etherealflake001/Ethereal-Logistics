import Policy from "@/components/Policy";

export const metadata = { title: "Delivery and refund policy | Ethereal Logistics" };

export default function Page() {
  return <Policy title="Delivery and refund policy" sections={[["Delivery", "Same-day delivery covers trips within about 40 km where our riders operate, currently around Enugu. Other deliveries are standard or express, and international shipments go by land, sea or air."], ["Receiving a parcel", "Make sure someone is available at the address. If delivery fails, we will contact you to arrange another attempt, which may carry a fee."], ["Cancelling", "Cancel before pickup for a full refund. After pickup, the delivery fee is not normally refundable."], ["Lost or damaged items", "Report it within 48 hours of delivery, or of the expected date, with your tracking ID and photos. We will investigate and agree a fair remedy."], ["When we refund", "We refund if we cannot carry out a paid delivery. Approved refunds go back to your original payment method, usually within 14 days."]]} />;
}
