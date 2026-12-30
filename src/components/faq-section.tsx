import Box from "@mui/material/Box";
import Divider from "@mui/material/Divider";
import MuiLink from "@mui/material/Link";
import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";
import { MaterialSymbol } from "@/components/material-symbol";
import { faqCategories, faqDisclaimer, faqItemsForCategory } from "@/lib/faq";
import { copy, type Language } from "@/lib/exetatest";

function FaqAnswer({ text }: { text: string }) {
  const parts = text.split(/(https:\/\/[^\s)]+)/g);

  return (
    <Typography
      variant="bodyMedium"
      sx={{ color: "var(--md-sys-color-on-surface-variant)", pb: 2 }}
    >
      {parts.map((part, index) =>
        part.startsWith("https://") ? (
          <MuiLink
            key={`${part}-${index}`}
            href={part}
            target="_blank"
            rel="noopener noreferrer"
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
    <Box component="section" id="faq" sx={{ py: { xs: 6, md: 8 } }}>
      <Typography
        variant="labelLarge"
        sx={{ color: "var(--md-sys-color-primary)" }}
      >
        {t.faqLabel}
      </Typography>
      <Typography component="h2" variant="headlineLarge" sx={{ mt: 1 }}>
        {t.faqTitle}
      </Typography>
      <Typography
        variant="bodyLarge"
        sx={{
          color: "var(--md-sys-color-on-surface-variant)",
          mt: 1.5,
          maxWidth: 640,
        }}
      >
        {t.faqIntro}
      </Typography>

      <Stack spacing={5} sx={{ mt: 4 }}>
        {faqCategories.map((category) => (
          <Box
            key={category.id}
            component="section"
            aria-labelledby={`faq-category-${category.id}`}
          >
            <Typography
              id={`faq-category-${category.id}`}
              component="h3"
              variant="titleLarge"
              sx={{ mb: 1 }}
            >
              {category[lang]}
            </Typography>
            <Box
              sx={{
                bgcolor: "var(--md-sys-color-surface-container-low)",
                borderRadius: "var(--md-sys-shape-xl)",
                border: "1px solid var(--md-sys-color-outline-variant)",
                overflow: "hidden",
              }}
            >
              {faqItemsForCategory(category.id).map((item, index, items) => (
                <Box key={item.id}>
                  <Box
                    id={item.id}
                    component="details"
                    sx={{
                      px: { xs: 2, md: 2.5 },
                      "&[open] .faq-expand": { transform: "rotate(180deg)" },
                      "& summary": {
                        listStyle: "none",
                        cursor: "pointer",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "space-between",
                        gap: 1.5,
                        minHeight: 56,
                        py: 1.5,
                      },
                      "& summary::-webkit-details-marker": { display: "none" },
                    }}
                  >
                    <Box component="summary">
                      <Typography variant="titleMedium">
                        {item[lang].question}
                      </Typography>
                      <Box
                        className="faq-expand"
                        sx={{
                          color: "var(--md-sys-color-on-surface-variant)",
                          transition:
                            "transform var(--md-sys-motion-duration-short) var(--md-sys-motion-easing-emphasized)",
                        }}
                      >
                        <MaterialSymbol name="expand_more" />
                      </Box>
                    </Box>
                    <FaqAnswer text={item[lang].answer} />
                  </Box>
                  {index < items.length - 1 ? (
                    <Divider
                      sx={{
                        borderColor: "var(--md-sys-color-outline-variant)",
                      }}
                    />
                  ) : null}
                </Box>
              ))}
            </Box>
          </Box>
        ))}
      </Stack>

      <Typography
        variant="bodySmall"
        sx={{ mt: 3, color: "var(--md-sys-color-on-surface-variant)" }}
      >
        {faqDisclaimer[lang]}
      </Typography>
    </Box>
  );
}
