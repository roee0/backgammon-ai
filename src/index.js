
export default {
  async fetch(request, env) {
    const url = new URL(request.url);

    if (url.pathname === "/api/health") {
      return Response.json({
        status: "online",
        application: "Backgammon AI",
        engine: "not_connected",
        message: "Worker is running"
      });
    }

    return env.ASSETS.fetch(request);
  }
};
