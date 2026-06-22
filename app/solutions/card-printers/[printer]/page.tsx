import { notFound } from "next/navigation";
import { PRINTERS, getPrinter } from "@/lib/printers";
import { PrinterDetail } from "./printer-detail";

/** Pre-render one static page per printer. */
export function generateStaticParams() {
  return PRINTERS.map((p) => ({ printer: p.id }));
}

export default function Page({ params }: { params: { printer: string } }) {
  if (!getPrinter(params.printer)) notFound();
  return <PrinterDetail id={params.printer} />;
}
