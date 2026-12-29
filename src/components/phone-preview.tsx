import ScienceIcon from "@mui/icons-material/Science";
import PublicIcon from "@mui/icons-material/Public";
import SchoolIcon from "@mui/icons-material/School";
import TranslateIcon from "@mui/icons-material/Translate";
import AutoAwesomeIcon from "@mui/icons-material/AutoAwesome";
import LocalFireDepartmentIcon from "@mui/icons-material/LocalFireDepartment";
import CheckIcon from "@mui/icons-material/Check";
import BoltIcon from "@mui/icons-material/Bolt";
import ArrowForwardIcon from "@mui/icons-material/ArrowForward";
import TrendingUpIcon from "@mui/icons-material/TrendingUp";
import GridViewIcon from "@mui/icons-material/GridView";
import MenuBookIcon from "@mui/icons-material/MenuBook";
import AccountCircleIcon from "@mui/icons-material/AccountCircle";
import Box from "@mui/material/Box";
import Card from "@mui/material/Card";
import LinearProgress from "@mui/material/LinearProgress";
import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";
import { copy, type Language } from "@/lib/exetatest";

const subjectIcons = [ScienceIcon, PublicIcon, SchoolIcon, TranslateIcon];
const bottomIcons = [GridViewIcon, MenuBookIcon, TrendingUpIcon, AccountCircleIcon];
const questionCounts = [120, 150, 180, 90];

export function PhonePreview({ lang }: { lang: Language }) {
  const t = copy[lang];

  return (
    <Box
      aria-label={t.preview}
      sx={{
        position: "relative",
        minHeight: { xs: 540, md: 580 },
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
      }}
    >
      <Box
        sx={{
          position: "absolute",
          width: { xs: 410, md: 455 },
          height: { xs: 410, md: 455 },
          bgcolor: "sage.main",
          borderRadius: "50%",
        }}
      />
      <AutoAwesomeIcon sx={{ position: "absolute", top: 36, right: { xs: 24, md: 42 }, color: "primary.main" }} />
      <Card
        sx={{
          position: "absolute",
          top: { xs: 90, md: 125 },
          right: { xs: 8, md: -5 },
          zIndex: 2,
          px: 2,
          py: 1.5,
          display: "flex",
          gap: 1.25,
          alignItems: "center",
          transform: "rotate(5deg)",
        }}
      >
        <Box sx={{ width: 36, height: 36, borderRadius: 1.25, bgcolor: "warm.main", color: "warm.contrastText", display: "grid", placeItems: "center" }}>
          <LocalFireDepartmentIcon />
        </Box>
        <Box>
          <Typography sx={{ fontWeight: 800, fontSize: 12 }}>7 {t.streak}</Typography>
          <Typography sx={{ fontSize: 11, color: "text.secondary" }}>{t.point}</Typography>
        </Box>
      </Card>
      <Box
        sx={{
          width: 268,
          height: 537,
          border: "7px solid",
          borderColor: "text.primary",
          borderRadius: "39px",
          bgcolor: "#F8F7F1",
          position: "relative",
          transform: "rotate(-5deg)",
          overflow: "hidden",
          zIndex: 1,
        }}
      >
        <Box sx={{ position: "absolute", top: 7, left: 80, width: 93, height: 21, borderRadius: 20, bgcolor: "text.primary" }} />
        <Stack direction="row" sx={{ justifyContent: "space-between", px: 2, pt: 1.5, fontSize: 11 }}>
          <Typography sx={{ fontSize: 11, fontWeight: 700 }}>9:41</Typography>
          <Typography sx={{ fontSize: 11 }}>▮▮▮ ◔ ▰</Typography>
        </Stack>
        <Box sx={{ px: 1.75, pt: 3 }}>
          <Stack direction="row" sx={{ justifyContent: "space-between", alignItems: "center" }}>
            <Box>
              <Typography sx={{ fontSize: 11, color: "text.secondary" }}>{t.hello} 👋</Typography>
              <Typography component="h3" sx={{ fontSize: 15, fontWeight: 800 }}>
                {t.ready}
              </Typography>
            </Box>
            <Box sx={{ width: 29, height: 29, borderRadius: "50%", bgcolor: "sage.main", color: "primary.main", display: "grid", placeItems: "center", fontWeight: 800, fontSize: 12 }}>
              E
            </Box>
          </Stack>
          <Box sx={{ bgcolor: "primary.main", color: "primary.contrastText", borderRadius: 2, p: 1.75, mt: 2 }}>
            <Stack direction="row" sx={{ justifyContent: "space-between" }}>
              <Typography sx={{ fontSize: 10, fontWeight: 800, letterSpacing: 1 }}>{t.daily}</Typography>
              <BoltIcon sx={{ fontSize: 15 }} />
            </Stack>
            <Typography component="h4" sx={{ fontSize: 15, fontWeight: 800, mt: 1.25 }}>
              {t.dailyTitle}
            </Typography>
            <Typography sx={{ fontSize: 11, opacity: 0.85, mt: 0.5 }}>
              7 {lang === "fr" ? "questions pour progresser" : "questions to move forward"}
            </Typography>
            <Box sx={{ mt: 1.5, bgcolor: "background.paper", color: "primary.main", borderRadius: 1, px: 1.25, py: 1, display: "flex", justifyContent: "space-between", alignItems: "center", fontSize: 12, fontWeight: 800 }}>
              {t.start}
              <ArrowForwardIcon sx={{ fontSize: 14 }} />
            </Box>
          </Box>
          <Stack direction="row" sx={{ justifyContent: "space-between", mt: 2 }}>
            <Typography sx={{ fontSize: 12, fontWeight: 800 }}>{t.subjects}</Typography>
            <Typography sx={{ fontSize: 11, color: "primary.main" }}>{t.seeAll}</Typography>
          </Stack>
          <Box sx={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 1, mt: 1 }}>
            {subjectIcons.map((Icon, index) => (
              <Box key={t.subjectNames[index]} sx={{ p: 1.25, border: 1, borderColor: "divider", borderRadius: 1.5, bgcolor: "background.paper" }}>
                <Icon sx={{ fontSize: 22, color: index === 0 ? "primary.main" : index === 1 ? "warm.contrastText" : index === 2 ? "sky.contrastText" : "lilac.contrastText" }} />
                <Typography sx={{ fontSize: 11, fontWeight: 800, mt: 0.5 }}>{t.subjectNames[index]}</Typography>
                <Typography sx={{ fontSize: 10, color: "text.secondary" }}>{questionCounts[index]} questions</Typography>
              </Box>
            ))}
          </Box>
          <Box sx={{ border: 1, borderColor: "divider", borderRadius: 1.5, p: 1.25, mt: 1.25, bgcolor: "background.paper" }}>
            <Stack direction="row" sx={{ justifyContent: "space-between", alignItems: "center" }}>
              <Typography sx={{ fontSize: 12, fontWeight: 800 }}>{t.progress}</Typography>
              <TrendingUpIcon sx={{ fontSize: 18, color: "primary.main" }} />
            </Stack>
            <Typography sx={{ fontSize: 10, color: "text.secondary" }}>{t.progressText} 🎉</Typography>
            <LinearProgress variant="determinate" value={70} sx={{ mt: 1, height: 5, borderRadius: 5 }} />
            <Typography sx={{ fontSize: 10, mt: 0.75, color: "text.secondary" }}>
              <Box component="b" sx={{ color: "primary.main" }}>
                42
              </Box>{" "}
              / 60 {t.answered}
            </Typography>
          </Box>
          <Stack direction="row" sx={{ justifyContent: "space-between", borderTop: 1, borderColor: "divider", mt: 1.25, pt: 1.25 }}>
            {bottomIcons.map((Icon, index) => (
              <Stack key={t.bottomNav[index]} spacing={0.25} sx={{ alignItems: "center", color: index === 0 ? "primary.main" : "text.secondary" }}>
                <Icon sx={{ fontSize: 18 }} />
                <Typography sx={{ fontSize: 9 }}>{t.bottomNav[index]}</Typography>
              </Stack>
            ))}
          </Stack>
        </Box>
      </Box>
      <Card
        sx={{
          position: "absolute",
          bottom: { xs: 80, md: 106 },
          left: 0,
          zIndex: 2,
          px: 2,
          py: 1.5,
          display: "flex",
          gap: 1.25,
          alignItems: "center",
          transform: "rotate(-5deg)",
        }}
      >
        <Box sx={{ width: 36, height: 36, borderRadius: 1.25, bgcolor: "sage.main", color: "primary.main", display: "grid", placeItems: "center" }}>
          <CheckIcon />
        </Box>
        <Box>
          <Typography sx={{ fontWeight: 800, fontSize: 12 }}>{t.correct}</Typography>
          <Typography sx={{ fontSize: 11, color: "primary.main", fontWeight: 800, display: "flex", alignItems: "center", gap: 0.5 }}>
            +10 XP <AutoAwesomeIcon sx={{ fontSize: 12 }} />
          </Typography>
        </Box>
      </Card>
      <Typography sx={{ position: "absolute", bottom: 0, left: 0, right: 0, textAlign: "center", fontSize: 11, color: "text.secondary" }}>
        {t.previewNote}
      </Typography>
    </Box>
  );
}
