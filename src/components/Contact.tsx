import {
  Mail,
  MapPin,
  Phone,
  Download,
  Linkedin,
  Instagram,
} from "lucide-react";
import { curriculumData } from "../data/content";

export function Contact() {
  // WhatsApp Number
  const whatsappNumber = "5571987628917";
  const whatsappMessage =
    "Olá Ricardo, vi seu portfólio e gostaria de solicitar um orçamento.";
  const whatsappLink = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(
    whatsappMessage
  )}`;

  return (
    <footer className="bg-neutral-950 text-white pt-24 pb-12 border-t border-neutral-900 relative">
      <div className="container mx-auto px-4 md:px-8">
        <div className="flex flex-col md:flex-row justify-between items-center md:items-start gap-12 mb-16">
          {/* Brand */}
          <div className="text-center md:text-left">
            <h2 className="text-3xl font-black tracking-tighter mb-2">
              RICARDO <span className="text-blue-500">MODESTO</span>
            </h2>
            <p className="text-neutral-500 text-sm max-w-xs">
              Excelência em manutenção elétrica industrial e gestão de ativos de
              alta complexidade.
            </p>
          </div>

          {/* Actions */}
          <div className="flex flex-col items-center md:items-end gap-6">
            <a
              href="/Curriculo_Ricardo_Modesto.pdf"
              download
              className="flex items-center gap-3 bg-blue-600 hover:bg-blue-700 text-white px-8 py-4 rounded-lg font-bold transition-all shadow-lg hover:shadow-blue-600/25 group"
            >
              <Download className="w-5 h-5 group-hover:-translate-y-1 transition-transform" />
              Baixar Currículo PDF
            </a>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 border-t border-neutral-900 pt-12">
          {/* Contact Info */}
          <div className="flex flex-col items-center md:items-start gap-4">
            <a
              href={whatsappLink}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-3 text-neutral-400 hover:text-green-400 transition-colors"
            >
              <Phone className="w-5 h-5 text-blue-500" />
              <span>Whatsapp: {curriculumData.header.phone}</span>
            </a>
            <a
              href={`mailto:${curriculumData.header.email}`}
              className="flex items-center gap-3 text-neutral-400 hover:text-white transition-colors"
            >
              <Mail className="w-5 h-5 text-blue-500" />
              <span>{curriculumData.header.email}</span>
            </a>
            <div className="flex items-center gap-3 text-neutral-400">
              <MapPin className="w-5 h-5 text-blue-500" />
              <span>{curriculumData.header.location}</span>
            </div>
          </div>

          {/* Socials Placeholder */}
          <div className="flex justify-center items-center gap-6">
            <a
              href="#"
              className="w-10 h-10 bg-neutral-900 rounded-full flex items-center justify-center text-neutral-400 hover:bg-blue-500 hover:text-white transition-all"
            >
              <Linkedin className="w-5 h-5" />
            </a>
            <a
              href="#"
              className="w-10 h-10 bg-neutral-900 rounded-full flex items-center justify-center text-neutral-400 hover:bg-pink-600 hover:text-white transition-all"
            >
              <Instagram className="w-5 h-5" />
            </a>
          </div>

          {/* Copyright */}
          <div className="text-center md:text-right text-neutral-600 text-sm flex flex-col justify-center">
            <p>&copy; {new Date().getFullYear()} Ricardo Modesto.</p>
            <p>Todos os direitos reservados.</p>
          </div>
        </div>
      </div>

      {/* Floating WhatsApp Button */}
      {/* Official WhatsApp Brand Color #25D366 */}
      <a
        href={whatsappLink}
        target="_blank"
        rel="noopener noreferrer"
        className="fixed bottom-6 right-6 z-50 flex items-center justify-center w-16 h-16 bg-[#25D366] rounded-full shadow-[0_4px_12px_rgba(37,211,102,0.4)] animate-bounce-slow hover:scale-110 transition-transform duration-300 group"
        aria-label="Falar no WhatsApp"
      >
        {/* WhatsApp Icon SVG */}
        <svg
          width="35"
          height="35"
          viewBox="0 0 24 24"
          fill="white"
          xmlns="http://www.w3.org/2000/svg"
          className="drop-shadow-sm"
        >
          <path
            fillRule="evenodd"
            clipRule="evenodd"
            d="M18.403 5.633A8.919 8.919 0 0 0 12.053 3c-4.948 0-8.976 4.027-8.978 8.977 0 1.582.413 3.126 1.198 4.488L3 21.116l4.759-1.249a8.981 8.981 0 0 0 4.29 1.093h.004c4.947 0 8.975-4.027 8.977-8.977a8.926 8.926 0 0 0-2.627-6.35m-6.35 13.812h-.003a7.446 7.446 0 0 1-3.798-1.041l-.272-.162-2.824.741.753-2.753-.177-.282a7.448 7.448 0 0 1-1.141-3.971c.002-4.114 3.349-7.461 7.465-7.461a7.413 7.413 0 0 1 5.275 2.188 7.42 7.42 0 0 1 2.183 5.279c-.002 4.114-3.349 7.462-7.466 7.462m4.093-5.584c-.225-.113-1.327-.655-1.533-.73-.205-.075-.354-.112-.504.112-.15.224-.58.73-.71.879-.13.15-.26.168-.486.056-.225-.112-.953-.351-1.815-1.12-.673-.6-1.125-1.34-1.257-1.567-.132-.224-.014-.345.098-.458.101-.1.224-.26.336-.393.112-.132.15-.224.224-.374.075-.15.038-.281-.019-.393-.056-.113-.504-1.217-.69-1.666-.181-.435-.366-.377-.504-.383-.13-.006-.28-.008-.429-.008-.15 0-.393.056-.6.28-.205.225-.786.767-.786 1.871 0 1.104.804 2.17.916 2.32.112.15 1.582 2.415 3.832 3.387.536.231.954.369 1.279.473.538.171 1.028.147 1.413.089.43-.064 1.327-.542 1.514-1.066.187-.524.187-.973.131-1.066-.056-.094-.206-.15-.43-.263"
          />
        </svg>

        {/* Tooltip/Dot */}
        <span className="absolute top-0 right-0 flex h-4 w-4">
          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-red-400 opacity-75"></span>
          <span className="relative inline-flex rounded-full h-4 w-4 bg-red-500"></span>
        </span>
      </a>

      {/* Custom Styles for Bounce Animation to avoid Tailwind config conflict */}
      <style>{`
        @keyframes bounce-slow {
            0%, 100% { transform: translateY(0); }
            50% { transform: translateY(-10px); }
        }
        .animate-bounce-slow {
            animation: bounce-slow 3s infinite;
        }
      `}</style>
    </footer>
  );
}
