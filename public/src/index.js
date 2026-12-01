
export default {
  async fetch(request, env) {
    const url = new URL(request.url);

    if (url.pathname.startsWith("/api/")) {
      if (url.pathname === "/api/health") {
        return new Response(
          JSON.stringify({
            status: "online",
            application: "Backgammon AI",
            engine: "not_connected",
            message: "Worker is running"
          }),
          {
            status: 200,
            headers: {
              "Content-Type": "application/json",
              "Cache-Control": "no-store"
            }
          }
        );
      }

      return new Response("API route not found", {
        status: 404
      });
    }

    return env.ASSETS.fetch(request);
  }
};
