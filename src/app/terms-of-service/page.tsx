import type { Metadata } from "next";
import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";
import { DocumentSection, DocumentShell } from "@/components/document-shell";
import { NextMuiLink } from "@/components/mui-next";

export const metadata: Metadata = {
  title: "Conditions d’utilisation | Exetatest",
  description:
    "Consultez les conditions d’utilisation du service EXETATEST et de son application de révision.",
};

export default function TermsOfServicePage() {
  return (
    <DocumentShell
      title="Conditions d’utilisation"
      updated="Dernière mise à jour : 27 décembre 2026"
    >
      <Typography
        variant="bodyLarge"
        sx={{ mt: 1.5, color: "var(--md-sys-color-on-surface-variant)" }}
      >
        Cette page est publique : https://www.exetatest.live/terms-of-service
      </Typography>

      <DocumentSection title="1. Objet">
        <Typography variant="bodyLarge" sx={{ color: "inherit" }}>
          Les présentes conditions régissent l’utilisation d’EXETATEST,
          application de quiz et de révision destinée à aider les élèves à
          préparer l’Examen d’État en République Démocratique du Congo. En
          utilisant l’application, vous acceptez ces conditions.
        </Typography>
      </DocumentSection>

      <DocumentSection title="2. Service proposé">
        <Stack spacing={2}>
          <Typography variant="bodyLarge" sx={{ color: "inherit" }}>
            EXETATEST propose des items d’examen, des cours, des exercices, des
            révisions, un suivi de progression et de série, ainsi que des
            parties en live. Une partie du contenu peut être consultée hors
            ligne après téléchargement.
          </Typography>
          <Typography variant="bodyLarge" sx={{ color: "inherit" }}>
            L’application est un outil pédagogique. Elle ne remplace pas
            l’enseignement officiel et ne garantit pas un résultat à l’Examen
            d’État.
          </Typography>
        </Stack>
      </DocumentSection>

      <DocumentSection title="3. Compte et mode invité">
        <Stack spacing={2}>
          <Typography variant="bodyLarge" sx={{ color: "inherit" }}>
            Vous pouvez utiliser EXETATEST en mode invité. Dans ce cas, une
            partie de votre progression reste sur l’appareil.
          </Typography>
          <Typography variant="bodyLarge" sx={{ color: "inherit" }}>
            La connexion avec Google permet de sauvegarder et synchroniser votre
            compte, votre profil (pays, région, section), vos scores et votre
            historique. Vous êtes responsable de l’usage de votre compte Google
            associé à EXETATEST.
          </Typography>
        </Stack>
      </DocumentSection>

      <DocumentSection title="4. Règles d’utilisation">
        <Stack spacing={2}>
          <Typography variant="bodyLarge" sx={{ color: "inherit" }}>
            Vous vous engagez à utiliser l’application de manière loyale : ne
            pas perturber les parties en live, ne pas tenter d’accéder aux
            comptes d’autres utilisateurs, et ne pas extraire ou republier les
            contenus de façon abusive.
          </Typography>
          <Typography variant="bodyLarge" sx={{ color: "inherit" }}>
            Les pseudos et interactions en live doivent rester respectueux. Nous
            pouvons suspendre l’accès en cas d’abus.
          </Typography>
        </Stack>
      </DocumentSection>

      <DocumentSection title="5. Contenus">
        <Stack spacing={2}>
          <Typography variant="bodyLarge" sx={{ color: "inherit" }}>
            Les questions, corrigés et cours sont fournis pour la révision.
            Malgré nos efforts, des erreurs peuvent subsister. Signalez-les à{" "}
            <NextMuiLink href="mailto:exetatest@gmail.com">
              exetatest@gmail.com
            </NextMuiLink>
            .
          </Typography>
          <Typography variant="bodyLarge" sx={{ color: "inherit" }}>
            Les contenus EXETATEST restent la propriété de leurs auteurs ou de
            l’équipe EXETATEST. Vous pouvez les consulter pour un usage
            personnel d’apprentissage.
          </Typography>
        </Stack>
      </DocumentSection>

      <DocumentSection title="6. Disponibilité">
        <Typography variant="bodyLarge" sx={{ color: "inherit" }}>
          Nous cherchons à maintenir le service disponible, y compris hors ligne
          pour les contenus déjà téléchargés. Des interruptions peuvent survenir
          pour maintenance, mise à jour ou problème réseau.
        </Typography>
      </DocumentSection>

      <DocumentSection title="7. Données personnelles">
        <Typography variant="bodyLarge" sx={{ color: "inherit" }}>
          Le traitement de vos données est décrit dans la politique de
          confidentialité. Vous pouvez demander la suppression de votre compte
          et de vos données depuis le formulaire public.
        </Typography>
        <Stack spacing={1} sx={{ mt: 1.5 }}>
          <NextMuiLink href="/privacy-policy">
            Lire la politique de confidentialité
          </NextMuiLink>
          <NextMuiLink href="/delete-data-request">
            Demander la suppression de mes données
          </NextMuiLink>
        </Stack>
      </DocumentSection>

      <DocumentSection title="8. Responsabilité">
        <Typography variant="bodyLarge" sx={{ color: "inherit" }}>
          EXETATEST est fourni en l’état. Dans les limites autorisées par la
          loi, l’équipe n’est pas responsable des décisions prises uniquement
          sur la base des scores de l’application, ni des pertes de données
          locales en mode invité si l’appareil est réinitialisé.
        </Typography>
      </DocumentSection>

      <DocumentSection title="9. Droit applicable">
        <Typography variant="bodyLarge" sx={{ color: "inherit" }}>
          Ces conditions sont régies par le droit de la République Démocratique
          du Congo, y compris la loi congolaise sur le numérique, et, le cas
          échéant, par les règles applicables en matière de protection des
          données.
        </Typography>
      </DocumentSection>

      <DocumentSection title="10. Contact">
        <Typography variant="bodyLarge" sx={{ color: "inherit" }}>
          Pour toute question sur ces conditions, écrivez à{" "}
          <NextMuiLink href="mailto:exetatest@gmail.com">
            exetatest@gmail.com
          </NextMuiLink>
          .
        </Typography>
      </DocumentSection>
    </DocumentShell>
  );
}
