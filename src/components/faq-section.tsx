import ExpandMoreIcon from "@mui/icons-material/ExpandMore";
import Box from "@mui/material/Box";
import Container from "@mui/material/Container";
import MuiLink from "@mui/material/Link";
import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";
import {
  faqCategories,
  faqDisclaimer,
  faqItemsForCategory,
} from "@/lib/faq";
import { copy, type Language } from "@/lib/exetatest";

function FaqAnswer({ text }: { text: string }) {
  const parts = text.split(/(https:\/\/[^\s)]+)/g);

  return (
    <Typography sx={{ fontSize: 14, lineHeight: 1.85, color: "text.secondary", pb: 2 }}>
      {parts.map((part, index) =>
        part.startsWith("https://") ? (
          <MuiLink
            key={`${part}-${index}`}
            href={part}
            target="_blank"
            rel="noopener noreferrer"
            sx={{ color: "primary.main", fontWeight: 700 }}
          >
            {part}
          </MuiLink>
        ) : (
          <Box component="span" key={`${part}-${index}`}>
            {part}
          </Box>
        ),
      )}
    </Typography>
  );
}

export function FaqSection({ lang }: { lang: Language }) {
  const t = copy[lang];

  return (
    <Container component="section" id="faq" sx={{ py: { xs: 6.5, md: 10 } }}>
      <Box sx={{ textAlign: "center" }}>
        <Typography sx={{ color: "primary.main", fontSize: 11, fontWeight: 900, letterSpacing: 1.65 }}>
          {t.faqLabel}
        </Typography>
        <Typography component="h2" sx={{ mt: 1.75, fontSize: { xs: 27, md: 35 } }}>
          {t.faqTitle}
        </Typography>
        <Typography sx={{ color: "text.secondary", mt: 2, maxWidth: 560, mx: "auto" }}>
          {t.faqIntro}
        </Typography>
      </Box>

      <Stack spacing={{ xs: 4.5, md: 6 }} sx={{ mt: 5 }}>
        {faqCategories.map((category) => (
          <Box key={category.id} component="section" aria-labelledby={`faq-category-${category.id}`}>
            <Typography
              id={`faq-category-${category.id}`}
              component="h3"
              sx={{ fontSize: { xs: 20, md: 22 }, mb: 2 }}
            >
              {category[lang]}
            </Typography>
            <Stack spacing={1.25}>
              {faqItemsForCategory(category.id).map((item) => (
                <Box
                  key={item.id}
                  id={item.id}
                  component="details"
                  sx={{
                    border: 1,
                    borderColor: "divider",
                    borderRadius: 1.5,
                    bgcolor: "background.paper",
                    px: { xs: 1.75, md: 2.25 },
                    "&[open] .faq-expand": { transform: "rotate(180deg)" },
                    "& summary": {
                      listStyle: "none",
                      cursor: "pointer",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "space-between",
                      gap: 1.5,
                      minHeight: 48,
                      py: 1.5,
                    },
                    "& summary::-webkit-details-marker": { display: "none" },
                  }}
                >
                  <Box component="summary">
                    <Typography component="span" sx={{ fontSize: 15, fontWeight: 700, lineHeight: 1.5 }}>
                      {item[lang].question}
                    </Typography>
                    <ExpandMoreIcon
                      className="faq-expand"
                      sx={{ color: "primary.main", flexShrink: 0, transition: "transform 200ms ease" }}
                    />
                  </Box>
                  <FaqAnswer text={item[lang].answer} />
                </Box>
              ))}
            </Stack>
          </Box>
        ))}
      </Stack>

      <Typography sx={{ mt: 3.5, fontSize: 12, color: "text.secondary", textAlign: "center" }}>
        {faqDisclaimer[lang]}
      </Typography>
    </Container>
  );
}
