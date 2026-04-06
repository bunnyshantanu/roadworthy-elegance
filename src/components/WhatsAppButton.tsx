import { motion } from "framer-motion";
import whatsappIcon from "@/assets/whatsapp-icon.png";

const WhatsAppButton = () => (
  <motion.a
    href="https://wa.me/919827036135"
    target="_blank"
    rel="noopener noreferrer"
    className="fixed bottom-6 left-6 z-50"
    animate={{ y: [0, -8, 0] }}
    transition={{ repeat: Infinity, duration: 2, ease: "easeInOut" }}
  >
    <div className="relative">
      <div className="absolute inset-0 bg-green-500 rounded-full animate-ping opacity-30" />
      <img src={whatsappIcon} alt="WhatsApp" className="w-14 h-14 relative z-10 drop-shadow-lg" />
    </div>
  </motion.a>
);

export default WhatsAppButton;
