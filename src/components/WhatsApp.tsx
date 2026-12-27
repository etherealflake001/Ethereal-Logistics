import { company } from "@/lib/company";

export default function WhatsApp() {
  return (
    <a href={`https://wa.me/${company.whatsapp}`} target="_blank" rel="noopener noreferrer" aria-label="Chat with us on WhatsApp"
      className="fixed bottom-4 right-4 z-40 grid h-14 w-14 place-items-center rounded-full bg-[#25D366] shadow-lg transition-transform hover:scale-110">
      <svg width="30" height="30" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="1.8" strokeLinejoin="round" aria-hidden="true">
        <path d="M3 21l1.6-4.8A9 9 0 1 1 8 19.5L3 21z" />
        <path d="M9 8c-.5 3 3 7 6.5 7l1-1.6-2.3-1.200-1 1c-1.3-.5-2.300-1.500-2.800-2.800l1-1L10.300 7z" fill="#fff" stroke="none" />
      </svg>
    </a>
  );
}
