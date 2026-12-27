import Policy from "@/components/Policy";

export const metadata = { title: "Privacy policy | Ethereal Logistics" };

export default function Page() {
  return <Policy title="Privacy policy" sections={[["What we collect", "Your name, email, the pickup and delivery details you enter, and records of your shipments and quote requests. Passwords are stored only in scrambled form. Riders share their location while they choose to during a job."], ["Why we use it", "To run your account, price and deliver shipments, take payment, show tracking and contact you about your order."], ["Who receives it", "Paystack handles payments, so we do not see or store your card details. We also use service providers for hosting, database, email, maps and Google sign-in. Riders receive the details needed to deliver your parcel. We do not sell your information."], ["Cookies", "Some cookies keep you signed in. With your permission, one more remembers the last tracking number you entered on the home page. You can change this under Cookie settings."], ["Your rights", "You can ask to see, correct or delete your information, subject to records we must keep by law. This includes rights under the Nigeria Data Protection Act 2023."], ["Contact", "Message us on WhatsApp or visit 164 Ugwuaji Road, Independence Layout, Enugu."]]} />;
}
