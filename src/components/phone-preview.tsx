import Box from "@mui/material/Box";
import LinearProgress from "@mui/material/LinearProgress";
import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";
import { MaterialSymbol } from "@/components/material-symbol";
import { copy, type Language } from "@/lib/exetatest";

const subjectIcons = ["science", "public", "school", "translate"];
const bottomIcons = ["home", "menu_book", "trending_up", "account_circle"];
const questionCounts = [120, 150, 180, 90];

export function PhonePreview({ lang }: { lang: Language }) {
  const t = copy[lang];

  return (
    <Box
      aria-label={t.preview}
      sx={{
        position: "relative",
        minHeight: { xs: 520, md: 560 },
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
      }}
    >
      <Box
        sx={{
          width: 280,
          height: 560,
          borderRadius: "36px",
          border: "8px solid var(--md-sys-color-on-surface)",
          bgcolor: "var(--md-sys-color-surface)",
          overflow: "hidden",
          position: "relative",
        }}
      >
        <Box
          sx={{
            position: "absolute",
            top: 8,
            left: "50%",
            transform: "translateX(-50%)",
            width: 96,
            height: 20,
            borderRadius: "var(--md-sys-shape-full)",
            bgcolor: "var(--md-sys-color-on-surface)",
          }}
        />
        <Stack direction="row" sx={{ justifyContent: "space-between", px: 2, pt: 1.5 }}>
          <Typography variant="labelMedium">9:41</Typography>
          <Typography variant="labelSmall">▮▮▮</Typography>
        </Stack>
        <Box sx={{ px: 2, pt: 3 }}>
          <Stack direction="row" sx={{ justifyContent: "space-between", alignItems: "center" }}>
            <Box sx={{ minWidth: 0, pr: 1 }}>
              <Typography variant="bodySmall" sx={{ color: "var(--md-sys-color-on-surface-variant)" }}>
                {t.hello}
              </Typography>
              <Typography variant="titleSmall">{t.ready}</Typography>
            </Box>
            <Box
              sx={{
                width: 32,
                height: 32,
                borderRadius: "var(--md-sys-shape-full)",
                bgcolor: "var(--md-sys-color-primary-container)",
                color: "var(--md-sys-color-on-primary-container)",
                display: "grid",
                placeItems: "center",
              }}
            >
              <Typography variant="labelLarge">E</Typography>
            </Box>
          </Stack>
          <Box
            sx={{
              bgcolor: "var(--md-sys-color-primary-container)",
              color: "var(--md-sys-color-on-primary-container)",
              borderRadius: "var(--md-sys-shape-lg)",
              p: 1.75,
              mt: 2,
            }}
          >
            <Typography variant="labelSmall">{t.daily}</Typography>
            <Typography variant="titleSmall" sx={{ mt: 1 }}>
              {t.dailyTitle}
            </Typography>
            <Box
              sx={{
                mt: 1.5,
                bgcolor: "var(--md-sys-color-surface-container-lowest)",
                color: "var(--md-sys-color-primary)",
                borderRadius: "var(--md-sys-shape-full)",
                px: 1.5,
                py: 1,
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
              }}
            >
              <Typography variant="labelLarge">{t.start}</Typography>
              <MaterialSymbol name="arrow_forward" size={16} />
            </Box>
          </Box>
          <Stack direction="row" sx={{ justifyContent: "space-between", mt: 2 }}>
            <Typography variant="titleSmall">{t.subjects}</Typography>
            <Typography variant="labelMedium" sx={{ color: "var(--md-sys-color-primary)" }}>
              {t.seeAll}
            </Typography>
          </Stack>
          <Box sx={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 1, mt: 1 }}>
            {subjectIcons.map((icon, index) => (
              <Box
                key={t.subjectNames[index]}
                sx={{
                  p: 1.25,
                  borderRadius: "var(--md-sys-shape-md)",
                  bgcolor: "var(--md-sys-color-surface-container-low)",
                  border: "1px solid var(--md-sys-color-outline-variant)",
                }}
              >
                <Box sx={{ color: "var(--md-sys-color-primary)" }}>
                  <MaterialSymbol name={icon} size={20} />
                </Box>
                <Typography variant="labelMedium">{t.subjectNames[index]}</Typography>
                <Typography variant="bodySmall" sx={{ color: "var(--md-sys-color-on-surface-variant)" }}>
                  {questionCounts[index]} questions
                </Typography>
              </Box>
            ))}
          </Box>
          <Box
            sx={{
              borderRadius: "var(--md-sys-shape-md)",
              p: 1.25,
              mt: 1.25,
              bgcolor: "var(--md-sys-color-surface-container-low)",
              border: "1px solid var(--md-sys-color-outline-variant)",
            }}
          >
            <Typography variant="titleSmall">{t.progress}</Typography>
            <Typography variant="bodySmall" sx={{ color: "var(--md-sys-color-on-surface-variant)" }}>
              {t.progressText}
            </Typography>
            <LinearProgress variant="determinate" value={70} sx={{ mt: 1, height: 6 }} />
            <Typography variant="bodySmall" sx={{ mt: 0.75, color: "var(--md-sys-color-on-surface-variant)" }}>
              42 / 60 {t.answered}
            </Typography>
          </Box>
          <Stack
            direction="row"
            sx={{
              justifyContent: "space-between",
              borderTop: "1px solid var(--md-sys-color-outline-variant)",
              mt: 1.5,
              pt: 1,
            }}
          >
            {bottomIcons.map((icon, index) => (
              <Stack
                key={t.bottomNav[index]}
                spacing={0.25}
                sx={{
                  alignItems: "center",
                  color:
                    index === 0
                      ? "var(--md-sys-color-primary)"
                      : "var(--md-sys-color-on-surface-variant)",
                }}
              >
                <MaterialSymbol name={icon} size={18} filled={index === 0} />
                <Typography variant="labelSmall">{t.bottomNav[index]}</Typography>
              </Stack>
            ))}
          </Stack>
        </Box>
      </Box>
      <Typography
        variant="bodySmall"
        sx={{
          position: "absolute",
          bottom: 0,
          color: "var(--md-sys-color-on-surface-variant)",
        }}
      >
        {t.previewNote}
      </Typography>
    </Box>
  );
}
