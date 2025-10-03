import arcjet from "arcjet";

const aj = arcjet({
  key: process.env.ARCJET_KEY,
  characteristics: ["ip.src", "http.request.uri.path"],
  rules: [
    // Basic rate limiting
    {
      type: "RATE_LIMIT",
      mode: "LIVE",
      characteristics: ["ip.src"],
      window: "1m",
      max: 10,
    },
  ],
});

export default aj;
