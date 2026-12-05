"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { useApp } from "@/lib/app-context";
import { insertSurvey } from "@/lib/data";
import { uid } from "@/lib/utils";
import { trackEvent } from "@/lib/analytics";
import { ArrowRight, Sparkles } from "lucide-react";

export default function TemplateUseButton({ template, label = "Use This Template", className = "btn btn-p btn-lg" }) {
  const router = useRouter();
  const { session, toast, authModal } = useApp();
  const [busy, setBusy] = useState(false);

  async function handleUse() {
    trackEvent("template_use_click", { template_slug: template.slug });
    if (!session) {
      toast("Sign in to customize and publish this template");
      router.push(`/create?template=${encodeURIComponent(template.slug)}`);
      authModal("in");
      return;
    }

    setBusy(true);
    try {
      const questions = template.questions.map((q) => ({
        id: uid(),
        type: q.type,
        text: q.text,
        required: !!q.required,
        options: Array.isArray(q.options) ? [...q.options] : [],
      }));
      const created = await insertSurvey(session.id, {
        title: template.shortTitle || template.title,
        description: template.intro.slice(0, 300),
        category: template.category,
        mode: template.mode,
        theme: template.theme,
        questions,
      });
      trackEvent("survey_created_from_template", { template_slug: template.slug, survey_id: created.id });
      toast("Template loaded in builder");
      router.push(`/builder/${created.id}`);
    } catch (e) {
      toast(e.message || "Could not load template");
      setBusy(false);
    }
  }

  return (
    <button type="button" className={className} disabled={busy} onClick={handleUse}>
      <Sparkles size={16} strokeWidth={1.65} aria-hidden="true" />
      {busy ? "Creating draft…" : label}
      <ArrowRight size={16} strokeWidth={1.65} aria-hidden="true" />
    </button>
  );
}
