import type { Metadata } from "next";
import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";
import { DataDeletionRequestForm } from "@/components/data-deletion-request-form";
import { DocumentShell } from "@/components/document-shell";

export const metadata: Metadata = {
  title: "Demande de suppression des données | Exetatest",
  description:
    "Demandez la suppression de votre compte EXETATEST et de vos données personnelles.",
};

export default function DeleteDataRequestPage() {
  return (
    <DocumentShell title="Demande de suppression de données">
      <Typography
        variant="bodyLarge"
        sx={{ mt: 2, color: "var(--md-sys-color-on-surface-variant)" }}
      >
        Conformément au RGPD et à la loi congolaise sur le numérique, vous
        pouvez demander la suppression de vos données EXETATEST.
      </Typography>
      <Typography
        variant="bodyLarge"
        sx={{ mt: 1, color: "var(--md-sys-color-on-surface-variant)" }}
      >
        Cette page est aussi disponible sur le web :
        {" https://www.exetatest.live/delete-data-request"}
      </Typography>
      <Box sx={{ mt: 4 }}>
        <DataDeletionRequestForm />
      </Box>
    </DocumentShell>
  );
}
