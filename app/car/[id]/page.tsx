import { notFound } from "next/navigation";
import { getCarForMetadata } from "@/lib/getCarForMetadata";
import CarDetailClient from "@/components/car/CarDetailClient";

export default async function CarDetailPage({
  params,
  searchParams,
}: {
  params: Promise<{ id: string }>;
  searchParams?: Promise<{ preview_equipment?: string; pickup_date?: string; return_date?: string }>;
}) {
  const { id } = await params;
  const sp = searchParams ? await searchParams : undefined;
  const car = await getCarForMetadata(id);

  if (!car || car.status === "hidden") {
    notFound();
  }

  if (sp?.preview_equipment === "3") {
    car.equipment = [
      "Air Conditioning",
      "Bluetooth & USB",
      "GPS Navigation",
    ];
  } else if (sp?.preview_equipment === "12") {
    car.equipment = [
      "Air Conditioning",
      "Bluetooth & USB",
      "GPS Navigation",
      "Cruise Control",
      "Keyless Entry",
      "Parking Sensors",
      "Heated Seats",
      "Apple CarPlay / Android Auto",
      "Reversing Camera",
      "Sunroof",
      "USB-C Charging",
      "Child Seat Anchors",
    ];
  }

  // Trip dates carried from the hero search / fleet filters (YYYY-MM-DD).
  // Only forwarded when both are well-formed and the return is after the pick-up.
  const isIsoDate = (v?: string) => !!v && /^\d{4}-\d{2}-\d{2}$/.test(v);
  const tripDates =
    isIsoDate(sp?.pickup_date) && isIsoDate(sp?.return_date) && sp!.return_date! > sp!.pickup_date!
      ? { pickup: sp!.pickup_date!, return: sp!.return_date! }
      : undefined;

  return (
    <CarDetailClient
      car={car}
      initialPickupDate={tripDates?.pickup}
      initialReturnDate={tripDates?.return}
    />
  );
}
