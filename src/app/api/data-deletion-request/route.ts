import {
  isDataDeletionRequest,
  type DataDeletionRequest,
} from "@/lib/data-deletion";

export async function POST(request: Request) {
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return Response.json(
      { message: "Le format de la demande est invalide." },
      { status: 400 },
    );
  }

  if (!isDataDeletionRequest(body)) {
    return Response.json(
      { message: "Vérifiez les informations et confirmez votre demande." },
      { status: 400 },
    );
  }

  const endpoint = process.env.DATA_DELETION_API_URL;
  if (!endpoint) {
    return Response.json(
      { message: "Le service de demande de suppression n’est pas configuré." },
      { status: 503 },
    );
  }

  const payload: DataDeletionRequest = {
    email: body.email,
    requestType: body.requestType,
    dataToDelete: {
      progress: body.dataToDelete.progress,
      quizHistory: body.dataToDelete.quizHistory,
      personalInfo: body.dataToDelete.personalInfo,
      localData: body.dataToDelete.localData,
    },
    reason: body.reason,
    confirmUnderstanding: true,
    accountEmail: body.accountEmail,
    platform: "web",
    company: body.company,
  };

  try {
    const upstream = await fetch(endpoint, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
      cache: "no-store",
      signal: AbortSignal.timeout(10000),
    });

    if (!upstream.ok) {
      console.error("Data deletion API returned status", upstream.status);
      return Response.json(
        {
          message:
            "La demande n’a pas pu être traitée. Réessayez plus tard ou contactez exetatest@gmail.com.",
        },
        { status: upstream.status >= 500 ? 502 : 400 },
      );
    }

    return Response.json({
      message:
        "Votre demande a bien été envoyée. Vous recevrez un accusé de réception sous 48h.",
    });
  } catch (error) {
    console.error("Data deletion API request failed", error);
    return Response.json(
      {
        message:
          "Impossible de joindre le service pour le moment. Réessayez plus tard ou contactez exetatest@gmail.com.",
      },
      { status: 502 },
    );
  }
}
