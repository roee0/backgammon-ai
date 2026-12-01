
export default {
  async fetch(request, env) {
    const url = new URL(request.url);

    // בדיקת תקינות השרת
    if (url.pathname === "/api/health") {
      return Response.json({
        status: "online",
        application: "Backgammon AI",
        engine: "not_connected",
        message: "Server is ready"
      });
    }

    // הצגת האתר
    if (env.ASSETS) {
      return env.ASSETS.fetch(request);
    }

    return new Response("Website assets unavailable", {
      status: 500
    });
  }
};
