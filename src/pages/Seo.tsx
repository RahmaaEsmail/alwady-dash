/* eslint-disable @typescript-eslint/no-explicit-any */
import { AlertTriangle, Globe, Image as ImageIcon, Lock, Wand2 } from "lucide-react";
import { useId, useMemo, useState } from "react";
import { useTranslation } from "react-i18next";
import { buildPayload } from "../api/payload";
import { useSaveSettings, useSettings } from "../api/hooks";
import { ImageInput } from "../components/ImageInput";
import { SaveBar } from "../components/SaveBar";
import { Badge, Card, Field, Input, ListSkeleton, Pills, Textarea } from "../components/ui";
import { UnsavedGuard } from "../components/UnsavedGuard";
import { ALL_SEO_KEYS, OG_IMAGE_KEY, SEO_DEFAULTS, SEO_LIMITS, SEO_PAGE_KEYS, SITE_NAME, SITE_URL, seoKeys, type SeoPageKey } from "../lib/seoDefaults";
import { cn, isEqual } from "../lib/utils";

type Values = Record<string, any>;
const str = (v: any) => (typeof v === "string" ? v : v == null ? "" : Array.isArray(v) ? v.join("، ") : String(v));

/** "12 / 60" turning red past the limit */
function Counter({ value, max }: { value: string; max: number }) {
  const n = value.trim().length;
  return <span className={cn("text-xs tabular-nums", n > max ? "font-semibold text-danger" : "text-muted")} dir="ltr">{n} / {max}</span>;
}

/** how the page shows up in Google (uses the default text when the field is empty) */
function GooglePreview({ path, title, description }: { path: string; title: string; description: string }) {
  const { t } = useTranslation();
  const cut = (s: string, n: number) => (s.length > n ? `${s.slice(0, n - 1)}…` : s);
  return (
    <div className="rounded-xl border border-line bg-white p-4">
      <div className="mb-2 text-xs font-semibold text-muted">{t("seo.preview")}</div>
      <div className="flex items-center gap-2 text-xs text-[#4d5156]">
        <span className="grid size-7 place-items-center rounded-full bg-soft"><Globe className="size-3.5" /></span>
        <div className="min-w-0">
          <div className="truncate text-sm text-[#202124]">{SITE_NAME}</div>
          <div className="truncate" dir="ltr">{SITE_URL.replace(/^https?:\/\//, "")}{path === "/" ? "" : path}</div>
        </div>
      </div>
      <div className="mt-2 text-lg leading-snug text-[#1a0dab]">{cut(title, 65)}</div>
      <p className="mt-1 text-sm leading-relaxed text-[#4d5156]">{cut(description, 165)}</p>
    </div>
  );
}

/** locked = the server has no setting for this key yet: show the text the website really uses (from its code), read-only */
function SeoField({
  label, hint, value, fallback, onChange, max, multiline, locked,
}: {
  label: string; hint?: string; value: string; fallback: string; onChange: (v: string) => void; max?: number; multiline?: boolean; locked?: boolean;
}) {
  const { t } = useTranslation();
  const id = useId();
  const head = (
    <span className="flex flex-wrap items-center gap-2">
      {label}
      {locked ? (
        <Badge tone="gray"><Lock className="me-1 size-3" />{t("seo.locked")}</Badge>
      ) : (
        !value.trim() && <Badge tone="gray">{t("seo.usingDefault")}</Badge>
      )}
    </span>
  );
  const lockedCls = "cursor-not-allowed bg-soft text-muted";
  return (
    <Field label={head} htmlFor={id} hint={locked ? undefined : hint}>
      {multiline ? (
        <Textarea id={id} dir="auto" rows={3} readOnly={locked} className={locked ? lockedCls : undefined} value={locked ? fallback : value} placeholder={fallback} onChange={(e) => onChange(e.target.value)} />
      ) : (
        <Input id={id} dir="auto" readOnly={locked} className={locked ? lockedCls : undefined} value={locked ? fallback : value} placeholder={fallback} onChange={(e) => onChange(e.target.value)} />
      )}
      <div className="flex items-center justify-between gap-3">
        {max ? <Counter value={locked ? fallback : value || fallback} max={max} /> : <span />}
        {!locked && !value.trim() && (
          <button type="button" onClick={() => onChange(fallback)} className="inline-flex items-center gap-1 text-xs font-semibold text-main hover:underline">
            <Wand2 className="size-3.5" /> {t("seo.useDefault")}
          </button>
        )}
      </div>
    </Field>
  );
}

function Form({ values, refetch, notSaved, setNotSaved }: { values: Values; refetch: () => Promise<{ data?: Values }>; notSaved: string[]; setNotSaved: (k: string[]) => void }) {
  const { t } = useTranslation();
  const save = useSaveSettings();
  // only keys the server returns can be saved; the rest stay locked (their text lives in the website code) until the backend adds them
  const editable = (key: string) => key in values;
  const initial = useMemo(
    () => Object.fromEntries(ALL_SEO_KEYS.filter((k) => k in values).map((k) => [k, k === OG_IMAGE_KEY ? values[k] ?? "" : str(values[k])])),
    [values],
  );
  const [draft, setDraft] = useState<Values>(initial);
  const [page, setPage] = useState<SeoPageKey>("home");
  const changed = Object.keys(draft).filter((k) => !isEqual(draft[k], initial[k]));
  const lockedCount = ALL_SEO_KEYS.filter((k) => !editable(k)).length;

  const set = (k: string, v: any) => setDraft((d) => ({ ...d, [k]: v }));

  const onSave = () => {
    const body = Object.fromEntries(changed.map((k) => [k, draft[k]]));
    const types = Object.fromEntries(changed.map((k) => [k, k === OG_IMAGE_KEY ? "image" : "text"]));
    setNotSaved([]);
    save.mutate(buildPayload(body, types) as any, {
      onSuccess: async () => {
        // read the settings back: any key whose value did not stick was ignored by the backend
        const fresh = (await refetch()).data || {};
        setNotSaved(changed.filter((k) => !(draft[k] instanceof File) && str(fresh[k]).trim() !== str(draft[k]).trim()));
      },
    });
  };

  const d = SEO_DEFAULTS[page];
  const k = seoKeys(page);
  const title = str(draft[k.title]);
  const description = str(draft[k.description]);
  const keywords = str(draft[k.keywords]);
  const dirtyPages = new Set(SEO_PAGE_KEYS.filter((p) => Object.values(seoKeys(p)).some((key) => changed.includes(key))));

  return (
    <div className="space-y-5 pb-20">
      <UnsavedGuard dirty={changed.length > 0 && !save.isPending} />

      <div>
        <h2 className="text-xl font-bold text-dark">{t("seo.title")}</h2>
        <p className="mt-1 max-w-3xl text-sm leading-relaxed text-muted">{t("seo.intro")}</p>
      </div>

      {notSaved.length > 0 && (
        <div className="flex gap-3 rounded-2xl border border-danger/30 bg-danger/5 p-4 text-sm text-dark">
          <AlertTriangle className="mt-0.5 size-5 shrink-0 text-danger" />
          <div className="space-y-1">
            <p className="font-semibold">{t("seo.notSavedTitle")}</p>
            <p className="text-muted">{t("seo.notSavedText")}</p>
            <p className="font-mono text-xs" dir="ltr">{notSaved.join(", ")}</p>
          </div>
        </div>
      )}

      <Card title={t("seo.pages")}>
        <Pills
          items={SEO_PAGE_KEYS.map((p) => ({ id: p, label: <>{SEO_DEFAULTS[p].name}{dirtyPages.has(p) && <span className="ms-1.5 inline-block size-1.5 rounded-full bg-accent align-middle" />}</> }))}
          value={page}
          onChange={setPage}
        />
        <div className="mt-6 grid gap-6 lg:grid-cols-[minmax(0,1fr)_minmax(0,0.9fr)]">
          <div className="grid gap-5">
            <SeoField label={t("seo.metaTitle")} hint={t("seo.titleHint")} value={title} fallback={d.title} onChange={(v) => set(k.title, v)} max={SEO_LIMITS.title} locked={!editable(k.title)} />
            <SeoField label={t("seo.metaDescription")} hint={t("seo.descriptionHint")} value={description} fallback={d.description} onChange={(v) => set(k.description, v)} max={SEO_LIMITS.description} multiline locked={!editable(k.description)} />
            <SeoField label={t("seo.keywords")} hint={t("seo.keywordsHint")} value={keywords} fallback={d.keywords} onChange={(v) => set(k.keywords, v)} multiline locked={!editable(k.keywords)} />
          </div>
          <div className="space-y-3">
            <GooglePreview path={d.path} title={title.trim() || d.title} description={description.trim() || d.description} />
            <p className="text-xs leading-relaxed text-muted">{t("seo.previewNote")}</p>
          </div>
        </div>
      </Card>

      <Card title={<span className="inline-flex items-center gap-2"><ImageIcon className="size-4" /> {t("seo.ogImage")}</span>}>
        <div className="grid gap-5 lg:grid-cols-[minmax(0,1fr)_minmax(0,0.9fr)]">
          {editable(OG_IMAGE_KEY) ? (
            <Field label={<span className="flex flex-wrap items-center gap-2">{t("seo.ogImage")}{!draft[OG_IMAGE_KEY] && <Badge tone="gray">{t("seo.usingDefault")}</Badge>}</span>} hint={t("seo.ogImageHint")}>
              <ImageInput value={draft[OG_IMAGE_KEY]} onChange={(v) => set(OG_IMAGE_KEY, v)} />
            </Field>
          ) : (
            <div className="space-y-2 text-sm leading-relaxed text-muted">
              <Badge tone="gray"><Lock className="me-1 size-3" />{t("seo.locked")}</Badge>
              <p>{t("seo.ogLocked")}</p>
            </div>
          )}
          {!draft[OG_IMAGE_KEY] && (
            <div className="space-y-2">
              <div className="text-xs font-semibold text-muted">{t("seo.ogDefault")}</div>
              <img src={`${SITE_URL}/assets/images/og-home.jpg`} alt="" className="w-full rounded-xl border border-line" loading="lazy" />
            </div>
          )}
        </div>
      </Card>

      {lockedCount > 0 && (
        <p className="flex gap-2 text-xs leading-relaxed text-muted">
          <Lock className="mt-0.5 size-3.5 shrink-0" /> {t("seo.lockedNote")}
        </p>
      )}

      <SaveBar count={changed.length} saving={save.isPending} onSave={onSave} onDiscard={() => setDraft(initial)} />
    </div>
  );
}

export default function Seo() {
  const settings = useSettings();
  // kept here (not in Form) so the warning survives the remount that follows each save
  const [notSaved, setNotSaved] = useState<string[]>([]);
  if (settings.isLoading || !settings.data) return <ListSkeleton rows={4} />;
  return <Form key={settings.dataUpdatedAt} values={settings.data} refetch={settings.refetch} notSaved={notSaved} setNotSaved={setNotSaved} />;
}
