import { CircleCheck } from "lucide-react";
import { contact } from "@/content/company";
import { whatsappLink } from "@/lib/utils";

export function FormSuccess({ title, text, whatsappMessage, onReset }: { title: string; text: string; whatsappMessage: string; onReset: () => void }) {
  return (
    <div role="status" className="flex flex-col items-center py-10 text-center">
      <span className="grid size-20 place-items-center rounded-full bg-leaf-100 text-leaf-700">
        <CircleCheck size={40} strokeWidth={1.5} />
      </span>
      <h3 className="t-h3 mt-6">{title}</h3>
      <p className="t-body mt-3 max-w-md">{text}</p>
      <div className="mt-8 flex flex-wrap justify-center gap-3">
        <a href={whatsappLink(contact.whatsapp, whatsappMessage)} target="_blank" rel="noopener noreferrer" className="btn bg-[#25D366] text-white hover:bg-[#1ebe5b]">
          Continue on WhatsApp
        </a>
        <button type="button" onClick={onReset} className="btn btn-outline">Send another</button>
      </div>
    </div>
  );
}
