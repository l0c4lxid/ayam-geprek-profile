import Image from "next/image";
import { ChefHat, Flame, Tag } from "lucide-react";

import { Button } from "@/components/Button";
import { createWhatsAppLink } from "@/lib/constants";

type MenuCardProps = {
  name: string;
  spiceLevel: string;
  price: string;
  image: string;
  orderMessage: string;
};

export function MenuCard({
  name,
  spiceLevel,
  price,
  image,
  orderMessage,
}: MenuCardProps) {
  return (
    <div className="flex h-full flex-col overflow-hidden rounded-xl bg-white shadow-md">
      <Image
        src={image}
        alt={name}
        width={480}
        height={360}
        className="h-44 w-full object-cover"
      />
      <div className="flex flex-1 flex-col p-6">
        <h3 className="flex items-center gap-2 text-lg font-semibold text-ink">
          <ChefHat className="h-4 w-4 text-primary" aria-hidden="true" />
          {name}
        </h3>
        <div className="mt-2 flex items-center gap-2 text-sm text-muted">
          <Flame className="h-4 w-4 text-primary" aria-hidden="true" />
          <span>{spiceLevel}</span>
        </div>
        <div className="mt-4 flex items-center justify-between">
          <span className="flex items-center gap-2 text-lg font-semibold text-ink">
            <Tag className="h-4 w-4 text-primary" aria-hidden="true" />
            {price}
          </span>
          <Button
            href={createWhatsAppLink(orderMessage)}
            variant="outline"
            size="md"
          >
            Pesan
          </Button>
        </div>
      </div>
    </div>
  );
}
