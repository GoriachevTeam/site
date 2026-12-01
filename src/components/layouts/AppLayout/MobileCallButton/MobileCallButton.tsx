import { FC } from "react";
import { Phone } from "lucide-react";

import { Button } from "@/components/ui/button";

const MobileCallButton: FC = () => {
  return (
    <Button
      className="fixed inset-x-4 bottom-3 z-50 p-2 pb-[max(0.75rem,env(safe-area-inset-bottom))] md:hidden"
      variant="primaryFilled"
      asChild
    >
      <a
        href="tel:+380667900090"
        aria-label="Зателефонувати"
        className="flex items-center justify-center gap-4 rounded-full py-2 text-white shadow-lg"
      >
        <Phone className="size-4.75 fill-current" />
        <span className="h-5 w-px bg-white/40" />{" "}
        <span className="font-medium -mb-0.5">Зателефонувати</span>
      </a>
    </Button>
  );
};

export default MobileCallButton;
