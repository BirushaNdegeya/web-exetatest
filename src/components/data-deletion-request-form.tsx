"use client";

import { useState, type FormEvent } from "react";
import Alert from "@mui/material/Alert";
import Box from "@mui/material/Box";
import Button from "@mui/material/Button";
import Checkbox from "@mui/material/Checkbox";
import FormControl from "@mui/material/FormControl";
import FormControlLabel from "@mui/material/FormControlLabel";
import FormGroup from "@mui/material/FormGroup";
import FormLabel from "@mui/material/FormLabel";
import Radio from "@mui/material/Radio";
import RadioGroup from "@mui/material/RadioGroup";
import Stack from "@mui/material/Stack";
import TextField from "@mui/material/TextField";
import Typography from "@mui/material/Typography";
import { NextMuiLink } from "@/components/mui-next";
import {
  type DataDeletionRequest,
  type DeletionDataFlags,
  type DeletionRequestType,
} from "@/lib/data-deletion";

const emptyDataFlags: DeletionDataFlags = {
  progress: false,
  quizHistory: false,
  personalInfo: false,
  localData: false,
};

function isDeletionRequestType(value: string): value is DeletionRequestType {
  return value === "all" || value === "selected" || value === "anonymize";
}

export function DataDeletionRequestForm() {
  const [requestType, setRequestType] = useState<DeletionRequestType>("all");
  const [dataToDelete, setDataToDelete] =
    useState<DeletionDataFlags>(emptyDataFlags);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [feedback, setFeedback] = useState<{
    severity: "success" | "error";
    message: string;
  } | null>(null);

  function updateDataFlag(key: keyof DeletionDataFlags, checked: boolean) {
    setDataToDelete((current) => ({ ...current, [key]: checked }));
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setFeedback(null);

    const form = event.currentTarget;
    const formData = new FormData(form);
    const email = String(formData.get("email") ?? "").trim();
    const accountEmail = String(formData.get("accountEmail") ?? "").trim();
    const reason = String(formData.get("reason") ?? "").trim();

    if (
      requestType === "selected" &&
      !Object.values(dataToDelete).some(Boolean)
    ) {
      setFeedback({
        severity: "error",
        message: "Sélectionnez au moins une catégorie de données.",
      });
      return;
    }

    const payload: DataDeletionRequest = {
      email,
      requestType,
      dataToDelete:
        requestType === "selected" ? dataToDelete : { ...emptyDataFlags },
      reason: reason || "na",
      confirmUnderstanding: true,
      accountEmail,
      platform: "web",
      company: "",
    };

    setIsSubmitting(true);
    try {
      const response = await fetch("/api/data-deletion-request", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const result: unknown = await response.json();
      const message =
        typeof result === "object" &&
        result !== null &&
        "message" in result &&
        typeof result.message === "string"
          ? result.message
          : "Une erreur est survenue pendant l’envoi de votre demande.";

      if (!response.ok) {
        setFeedback({ severity: "error", message });
        return;
      }

      setFeedback({ severity: "success", message });
      form.reset();
      setRequestType("all");
      setDataToDelete({ ...emptyDataFlags });
    } catch {
      setFeedback({
        severity: "error",
        message:
          "Impossible de joindre le service pour le moment. Réessayez plus tard.",
      });
    } finally {
      setIsSubmitting(false);
    }
  }

  const requestDescription = {
    all: "Suppression définitive du compte et de toutes les données associées.",
    selected: "Seules les catégories sélectionnées seront supprimées.",
    anonymize: "Votre compte sera anonymisé plutôt que supprimé.",
  }[requestType];

  return (
    <Box component="form" onSubmit={handleSubmit}>
      <Stack spacing={3}>
        {feedback ? (
          <Alert severity={feedback.severity} role="status">
            {feedback.message}
          </Alert>
        ) : null}

        <Box>
          <Typography component="h2" variant="titleLarge" sx={{ mb: 2 }}>
            Identification
          </Typography>
          <Stack spacing={2}>
            <TextField
              name="accountEmail"
              type="email"
              variant="outlined"
              label="Adresse email du compte EXETATEST"
              autoComplete="email"
              required
              fullWidth
              helperText="L’adresse Google associée au compte dont vous demandez la suppression."
              slotProps={{ htmlInput: { maxLength: 254 } }}
            />
            <TextField
              name="email"
              type="email"
              variant="filled"
              label="Où nous envoyer la confirmation de suppression"
              autoComplete="email"
              required
              fullWidth
              slotProps={{ htmlInput: { maxLength: 254 } }}
            />
          </Stack>
        </Box>

        <FormControl>
          <FormLabel
            id="deletion-request-type"
            sx={{ color: "var(--md-sys-color-on-surface)" }}
          >
            Type de demande
          </FormLabel>
          <RadioGroup
            aria-labelledby="deletion-request-type"
            name="requestType"
            value={requestType}
            onChange={(event) => {
              if (isDeletionRequestType(event.target.value)) {
                setRequestType(event.target.value);
              }
            }}
            sx={{ mt: 1 }}
          >
            <FormControlLabel
              value="all"
              control={<Radio />}
              label="Supprimer tout mon compte et toutes mes données"
              sx={{ minHeight: 48 }}
            />
            <FormControlLabel
              value="selected"
              control={<Radio />}
              label="Supprimer uniquement certaines données"
              sx={{ minHeight: 48 }}
            />
            <FormControlLabel
              value="anonymize"
              control={<Radio />}
              label="Anonymiser mon compte"
              sx={{ minHeight: 48 }}
            />
          </RadioGroup>
          <Typography
            variant="bodyMedium"
            sx={{ color: "var(--md-sys-color-on-surface-variant)" }}
          >
            {requestDescription}
          </Typography>
        </FormControl>

        {requestType === "selected" ? (
          <FormControl component="fieldset">
            <FormLabel
              component="legend"
              sx={{ color: "var(--md-sys-color-on-surface)" }}
            >
              Choisissez les données à supprimer
            </FormLabel>
            <FormGroup sx={{ mt: 1 }}>
              <FormControlLabel
                control={
                  <Checkbox
                    checked={dataToDelete.progress}
                    onChange={(event) =>
                      updateDataFlag("progress", event.target.checked)
                    }
                  />
                }
                label="Scores, progression et série"
              />
              <FormControlLabel
                control={
                  <Checkbox
                    checked={dataToDelete.quizHistory}
                    onChange={(event) =>
                      updateDataFlag("quizHistory", event.target.checked)
                    }
                  />
                }
                label="Historique des quiz et révisions"
              />
              <FormControlLabel
                control={
                  <Checkbox
                    checked={dataToDelete.personalInfo}
                    onChange={(event) =>
                      updateDataFlag("personalInfo", event.target.checked)
                    }
                  />
                }
                label="Informations personnelles et profil"
              />
              <FormControlLabel
                control={
                  <Checkbox
                    checked={dataToDelete.localData}
                    onChange={(event) =>
                      updateDataFlag("localData", event.target.checked)
                    }
                  />
                }
                label="Données enregistrées hors ligne sur cet appareil"
              />
            </FormGroup>
          </FormControl>
        ) : null}

        <TextField
          name="reason"
          variant="outlined"
          label="Nous aiderez-vous à améliorer EXETATEST ? (optionnel)"
          multiline
          minRows={3}
          fullWidth
          slotProps={{ htmlInput: { maxLength: 2000 } }}
        />

        <Alert severity="warning">
          <Typography component="p" variant="titleSmall" sx={{ mb: 1 }}>
            Attention :
          </Typography>
          <Box component="ul" sx={{ m: 0, pl: 2.5 }}>
            <li>La suppression des données est définitive et irréversible.</li>
            <li>
              Les scores et progrès supprimés ne pourront pas être récupérés.
            </li>
            <li>
              Certaines données anonymisées peuvent être conservées à des fins
              statistiques.
            </li>
          </Box>
        </Alert>

        <FormControlLabel
          required
          control={<Checkbox name="confirmUnderstanding" required />}
          label={
            <Typography variant="bodyMedium">
              Je comprends que cette action est irréversible et je confirme
              vouloir supprimer mes données conformément à la{" "}
              <NextMuiLink href="/privacy-policy">
                politique de confidentialité
              </NextMuiLink>{" "}
              d’EXETATEST.
            </Typography>
          }
        />

        <Box>
          <Typography component="h2" variant="titleLarge" sx={{ mb: 1 }}>
            Données concernées dans EXETATEST
          </Typography>
          <Typography
            variant="bodyLarge"
            sx={{ color: "var(--md-sys-color-on-surface-variant)" }}
          >
            Compte Google (email, nom, photo), profil (pays, région, section),
            scores, progression, série, historique des quiz, révisions, lives et
            données enregistrées hors ligne.
          </Typography>
        </Box>

        <Button
          type="submit"
          variant="contained"
          size="large"
          disabled={isSubmitting}
          sx={{ alignSelf: "flex-start", px: 3 }}
        >
          {isSubmitting ? "Envoi en cours…" : "Envoyer ma demande"}
        </Button>

        <Typography
          variant="bodyMedium"
          sx={{ color: "var(--md-sys-color-on-surface-variant)" }}
        >
          Accusé de réception sous 48h. Traitement sous 7 jours ouvrables.
          Contact :{" "}
          <NextMuiLink href="mailto:exetatest@gmail.com">
            exetatest@gmail.com
          </NextMuiLink>
        </Typography>
      </Stack>
    </Box>
  );
}
