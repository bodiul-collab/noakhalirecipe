interface CloudflareLocation {
  city?: string | null;
  region?: string | null;
  regionCode?: string | null;
  country?: string | null;
  latitude?: string | null;
  longitude?: string | null;
  timezone?: string | null;
}

interface EventContext {
  request: Request & { cf?: CloudflareLocation };
}

export async function onRequestGet(context: EventContext): Promise<Response> {
  const cf = context.request.cf;

  const latitudeValue = cf?.latitude;
  const longitudeValue = cf?.longitude;
  const timeZone = cf?.timezone;

  const latitude = typeof latitudeValue === "string" && latitudeValue.trim() !== ""
    ? Number(latitudeValue)
    : NaN;
  const longitude = typeof longitudeValue === "string" && longitudeValue.trim() !== ""
    ? Number(longitudeValue)
    : NaN;

  const headers = {
    "Content-Type": "application/json",
    "Cache-Control": "no-store, no-cache, must-revalidate",
  };

  if (
    !cf ||
    !Number.isFinite(latitude) ||
    !Number.isFinite(longitude) ||
    latitude < -90 ||
    latitude > 90 ||
    longitude < -180 ||
    longitude > 180 ||
    typeof timeZone !== "string" ||
    timeZone.trim() === ""
  ) {
    return new Response(
      JSON.stringify({ success: false, message: "Visitor location unavailable." }),
      { status: 200, headers }
    );
  }

  const name = [cf.city, cf.regionCode || cf.region, cf.country]
    .filter((part): part is string => typeof part === "string" && part.trim() !== "")
    .join(", ");

  return new Response(
    JSON.stringify({
      success: true,
      location: {
        type: "coords",
        name: name || "Your approximate location",
        stateCode: cf.regionCode || cf.country || "AUTO",
        latitude,
        longitude,
        timeZone,
      },
    }),
    { status: 200, headers }
  );
}
