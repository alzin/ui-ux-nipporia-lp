import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { resolveSiteLanguage } from "@/i18n/serverLanguage";
import { getMotionCopy } from "@/i18n/motion";
import { FIELD_IDS, type FieldId } from "@/i18n/motion/types";
import ServicePage from "@/components/motion/ServicePage";

interface Props {
  params: Promise<{ lang: string; field: string }>;
}

const isField = (f: string): f is FieldId => (FIELD_IDS as string[]).includes(f);

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { lang, field } = await params;
  if (!isField(field)) return {};
  const c = getMotionCopy(resolveSiteLanguage(lang));
  const s = c.stage.stations.find((x) => x.id === field)!;
  return {
    title: `${s.name} | Nipporia`,
    description: c.services.pages[field].lead,
  };
}

export function generateStaticParams() {
  return ["ja", "en", "ar"].flatMap((lang) => FIELD_IDS.map((field) => ({ lang, field })));
}

export const dynamicParams = false;

export default async function Page({ params }: Props) {
  const { field } = await params;
  if (!isField(field)) notFound();
  return <ServicePage field={field} />;
}
