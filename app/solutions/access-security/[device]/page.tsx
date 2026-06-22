import { notFound } from "next/navigation";
import { DETAIL_DEVICE_IDS, getDevice, hasDetail } from "@/lib/access-devices";
import { DeviceDetail } from "./device-detail";

/** Only devices that have detail data get a static page; others 404. */
export const dynamicParams = false;

export function generateStaticParams() {
  return DETAIL_DEVICE_IDS.map((device) => ({ device }));
}

export default function Page({ params }: { params: { device: string } }) {
  if (!getDevice(params.device) || !hasDetail(params.device)) notFound();
  return <DeviceDetail id={params.device} />;
}
