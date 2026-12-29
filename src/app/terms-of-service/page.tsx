import type { Metadata } from "next";
import type { ReactNode } from "react";
import ArrowBackIcon from "@mui/icons-material/ArrowBack";
import Box from "@mui/material/Box";
import Container from "@mui/material/Container";
import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";
import { ArticleFooter } from "@/components/site-footer";
import { Brand } from "@/components/brand";
import { NextMuiLink } from "@/components/mui-next";

export const metadata: Metadata = {
  title: "Conditions d’utilisation | Exetatest",
  description:
    "Consultez les conditions d’utilisation du service EXETATEST et de son application de révision.",
};

function TermsSection({
  title,
  children,
}: {
  title: string;
  children: ReactNode;
}) {
  return (
    <Box component="section" sx={{ mt: 4 }}>
      <Typography component="h2" sx={{ fontSize: { xs: 24, md: 27 } }}>
        {title}
      </Typography>
      <Box sx={{ mt: 1.5, color: "text.secondary", lineHeight: 1.9 }}>
        {children}
      </Box>
    </Box>
  );
}

export default function TermsOfServicePage() {
  return (
    <>
      <Box component="header" sx={{ borderBottom: 1, borderColor: "divider" }}>
        <Container
          sx={{
            minHeight: { xs: 74, md: 88 },
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            gap: 2,
          }}
        >
          <NextMuiLink href="/" aria-label="Exetatest">
            <Brand />
          </NextMuiLink>
          <NextMuiLink
            href="/"
            sx={{ display: "inline-flex", alignItems: "center", gap: 1, fontSize: 14 }}
          >
            <ArrowBackIcon sx={{ fontSize: 17 }} />
            Accueil
          </NextMuiLink>
        </Container>
      </Box>
      <Container
        component="main"
        sx={{ maxWidth: 760, py: { xs: 4, md: 7 }, flex: 1 }}
      >
        <Box component="article">
          <Typography
            component="h1"
            sx={{ fontSize: { xs: 34, md: 46 }, lineHeight: 1.2 }}
          >
            Conditions d’utilisation
          </Typography>
          <Typography sx={{ mt: 1.5, color: "text.secondary", fontSize: 14 }}>
            Dernière mise à jour : 27 décembre 2026
          </Typography>

          <Typography sx={{ mt: 1.5, color: "text.secondary", lineHeight: 1.9 }}>
            Cette page est publique : https://www.exetatest.live/terms-of-service
          </Typography>

          <TermsSection title="1. Objet">
            <Typography sx={{ color: "inherit", lineHeight: "inherit" }}>
              Les présentes conditions régissent l’utilisation d’EXETATEST,
              application de quiz et de révision destinée à aider les élèves à
              préparer l’Examen d’État en République Démocratique du Congo. En
              utilisant l’application, vous acceptez ces conditions.
            </Typography>
          </TermsSection>

          <TermsSection title="2. Service proposé">
            <Stack spacing={2}>
              <Typography sx={{ color: "inherit", lineHeight: "inherit" }}>
                EXETATEST propose des items d’examen, des cours, des exercices,
                des révisions, un suivi de progression et de série, ainsi que des
                parties en live. Une partie du contenu peut être consultée hors
                ligne après téléchargement.
              </Typography>
              <Typography sx={{ color: "inherit", lineHeight: "inherit" }}>
                L’application est un outil pédagogique. Elle ne remplace pas
                l’enseignement officiel et ne garantit pas un résultat à l’Examen
                d’État.
              </Typography>
            </Stack>
          </TermsSection>

          <TermsSection title="3. Compte et mode invité">
            <Stack spacing={2}>
              <Typography sx={{ color: "inherit", lineHeight: "inherit" }}>
                Vous pouvez utiliser EXETATEST en mode invité. Dans ce cas, une
                partie de votre progression reste sur l’appareil.
              </Typography>
              <Typography sx={{ color: "inherit", lineHeight: "inherit" }}>
                La connexion avec Google permet de sauvegarder et synchroniser
                votre compte, votre profil (pays, région, section), vos scores et
                votre historique. Vous êtes responsable de l’usage de votre compte
                Google associé à EXETATEST.
              </Typography>
            </Stack>
          </TermsSection>

          <TermsSection title="4. Règles d’utilisation">
            <Stack spacing={2}>
              <Typography sx={{ color: "inherit", lineHeight: "inherit" }}>
                Vous vous engagez à utiliser l’application de manière loyale : ne
                pas perturber les parties en live, ne pas tenter d’accéder aux
                comptes d’autres utilisateurs, et ne pas extraire ou republier les
                contenus de façon abusive.
              </Typography>
              <Typography sx={{ color: "inherit", lineHeight: "inherit" }}>
                Les pseudos et interactions en live doivent rester respectueux.
                Nous pouvons suspendre l’accès en cas d’abus.
              </Typography>
            </Stack>
          </TermsSection>

          <TermsSection title="5. Contenus">
            <Stack spacing={2}>
              <Typography sx={{ color: "inherit", lineHeight: "inherit" }}>
                Les questions, corrigés et cours sont fournis pour la révision.
                Malgré nos efforts, des erreurs peuvent subsister. Signalez-les à{" "}
                <NextMuiLink href="mailto:exetatest@gmail.com">
                  exetatest@gmail.com
                </NextMuiLink>
                .
              </Typography>
              <Typography sx={{ color: "inherit", lineHeight: "inherit" }}>
                Les contenus EXETATEST restent la propriété de leurs auteurs ou
                de l’équipe EXETATEST. Vous pouvez les consulter pour un usage
                personnel d’apprentissage.
              </Typography>
            </Stack>
          </TermsSection>

          <TermsSection title="6. Disponibilité">
            <Typography sx={{ color: "inherit", lineHeight: "inherit" }}>
              Nous cherchons à maintenir le service disponible, y compris hors
              ligne pour les contenus déjà téléchargés. Des interruptions peuvent
              survenir pour maintenance, mise à jour ou problème réseau.
            </Typography>
          </TermsSection>

          <TermsSection title="7. Données personnelles">
            <Typography sx={{ color: "inherit", lineHeight: "inherit" }}>
              Le traitement de vos données est décrit dans la politique de
              confidentialité. Vous pouvez demander la suppression de votre
              compte et de vos données depuis le formulaire public.
            </Typography>
            <Stack spacing={1} sx={{ mt: 1.5 }}>
              <NextMuiLink href="/privacy-policy">
                Lire la politique de confidentialité
              </NextMuiLink>
              <NextMuiLink href="https://www.exetatest.live/delete-data-request">
                Demander la suppression de mes données
              </NextMuiLink>
            </Stack>
          </TermsSection>

          <TermsSection title="8. Responsabilité">
            <Typography sx={{ color: "inherit", lineHeight: "inherit" }}>
              EXETATEST est fourni en l’état. Dans les limites autorisées par la
              loi, l’équipe n’est pas responsable des décisions prises uniquement
              sur la base des scores de l’application, ni des pertes de données
              locales en mode invité si l’appareil est réinitialisé.
            </Typography>
          </TermsSection>

          <TermsSection title="9. Droit applicable">
            <Typography sx={{ color: "inherit", lineHeight: "inherit" }}>
              Ces conditions sont régies par le droit de la République
              Démocratique du Congo, y compris la loi congolaise sur le numérique,
              et, le cas échéant, par les règles applicables en matière de
              protection des données.
            </Typography>
          </TermsSection>

          <TermsSection title="10. Contact">
            <Typography sx={{ color: "inherit", lineHeight: "inherit" }}>
              Pour toute question sur ces conditions, écrivez à{" "}
              <NextMuiLink href="mailto:exetatest@gmail.com">
                exetatest@gmail.com
              </NextMuiLink>
              .
            </Typography>
          </TermsSection>
        </Box>
      </Container>
      <ArticleFooter lang="fr" />
    </>
  );
}
