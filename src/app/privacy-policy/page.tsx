import type { Metadata } from "next";
import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";
import { DocumentSection, DocumentShell } from "@/components/document-shell";

export const metadata: Metadata = {
  title: "Politique de confidentialité | Exetatest",
  description:
    "Découvrez quelles données Exetatest collecte, pourquoi elles sont utilisées et comment demander leur suppression.",
};

export default function PrivacyPolicyPage() {
  return (
    <DocumentShell
      title="Politique de confidentialité"
      updated="Dernière mise à jour : 27 décembre 2026"
    >
      <DocumentSection title="1. Introduction">
        <Typography variant="bodyLarge" sx={{ color: "inherit" }}>
          EXETATEST est une application de quiz qui aide les élèves à préparer
          l’Examen d’État en République Démocratique du Congo. Cette politique
          explique quelles données nous collectons, pourquoi, et comment vous
          pouvez demander leur suppression.
        </Typography>
      </DocumentSection>

      <DocumentSection title="2. Données collectées">
        <Stack spacing={2}>
          <Typography variant="bodyLarge" sx={{ color: "inherit" }}>
            Lorsque vous vous connectez avec Google, nous recevons votre adresse
            email, votre nom et, le cas échéant, votre photo de profil.
          </Typography>
          <Typography variant="bodyLarge" sx={{ color: "inherit" }}>
            Vous pouvez aussi renseigner votre pays, votre région et votre
            section d’examen. L’application enregistre vos scores, votre
            progression, votre série, l’historique des quiz, les révisions et
            les parties en live.
          </Typography>
          <Typography variant="bodyLarge" sx={{ color: "inherit" }}>
            En mode invité, une partie de ces données reste sur l’appareil
            (progression, section, cache hors ligne). Des données techniques
            comme la plateforme et la version de l’application peuvent aussi
            être traitées pour le bon fonctionnement du service.
          </Typography>
        </Stack>
      </DocumentSection>
    </DocumentShell>
  );
}
