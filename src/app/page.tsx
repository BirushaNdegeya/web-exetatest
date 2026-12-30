import { Suspense } from "react";
import { LandingPage } from "@/components/landing-page";
import { DynamicMarker } from "@/components/dynamic-marker";
import {
  firstSearchParam,
  getLanguage,
  resolveCategory,
} from "@/lib/exetatest";
import { homeMetadata } from "@/lib/seo";

export async function generateMetadata({ searchParams }: PageProps<"/">) {
  const params = await searchParams;
  return homeMetadata(getLanguage(firstSearchParam(params.lang)));
}

async function HomeContent({
  searchParams,
}: Pick<PageProps<"/">, "searchParams">) {
  const params = await searchParams;
  const lang = getLanguage(firstSearchParam(params.lang));
  const category = resolveCategory(firstSearchParam(params.category));
  const query = firstSearchParam(params.q) ?? "";
  return <LandingPage lang={lang} category={category} query={query} />;
}

export default function Home({ searchParams }: PageProps<"/">) {
  return (
    <>
      <DynamicMarker />
      <Suspense fallback={null}>
        <HomeContent searchParams={searchParams} />
      </Suspense>
    </>
  );
}
