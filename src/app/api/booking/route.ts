import { handleBookingRequest } from "@/lib/booking-handler";
import { webhookNotifier } from "@/lib/notify";

export async function POST(req: Request) {
  return handleBookingRequest(req, webhookNotifier());
}
