import { prisma } from "@/lib/prisma";

export async function GET(request) {
  const { searchParams } = new URL(request.url);
  const sessionId = searchParams.get("session");

  if (!sessionId) {
    return new Response("Missing session ID", { status: 400 });
  }

  const stream = new ReadableStream({
    async start(controller) {
      const encoder = new TextEncoder();

      controller.enqueue(encoder.encode("event: connected\ndata: {}\n\n"));

      const checkStatus = async () => {
        const order = await prisma.order.findUnique({
          where: { stripeSessionId: sessionId },
        });

        if (order) {
          controller.enqueue(
            encoder.encode(
              `event: order_success\ndata: ${JSON.stringify({ orderId: order.id })}\n\n`,
            ),
          );
          controller.close();
          return true;
        }
        return false;
      };

      let attempts = 0;
      const maxAttempts = 30;

      const interval = setInterval(async () => {
        attempts++;
        const found = await checkStatus();

        if (found || attempts >= maxAttempts) {
          clearInterval(interval);
          if (!found) {
            controller.enqueue(
              encoder.encode(`event: order_timeout\ndata: {}\n\n`),
            );
            controller.close();
          }
        }
      }, 2000);
    },
  });

  return new Response(stream, {
    headers: {
      "Content-Type": "text/event-stream",
      "Cache-Control": "no-cache",
      Connection: "keep-alive",
    },
  });
}
