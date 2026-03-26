"use client";

import { startTransition, useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { Check, LoaderCircle, Plus, Save, Trash2, UploadCloud } from "lucide-react";
import { PortfolioSite } from "@/components/portfolio/portfolio-site";
import { StatusBadge } from "@/components/dashboard/status-badge";
import { cn } from "@/lib/utils/cn";
import { AppUser, PortfolioRecord, TemplateDefinition } from "@/types/domain";

type PortfolioEditorProps = {
  appUser: AppUser;
  initialData: PortfolioRecord;
  currentTemplate: TemplateDefinition;
  templates: TemplateDefinition[];
};

export function PortfolioEditor({
  appUser,
  initialData,
  currentTemplate,
  templates,
}: PortfolioEditorProps) {
  const router = useRouter();
  const [data, setData] = useState(initialData);
  const [selectedTemplateId, setSelectedTemplateId] = useState(currentTemplate.id);
  const [saveState, setSaveState] = useState<"idle" | "saving" | "saved" | "error">("idle");
  const [message, setMessage] = useState("Autosave aktif");
  const [uploading, setUploading] = useState(false);
  const timeoutRef = useRef<NodeJS.Timeout | null>(null);

  useEffect(() => {
    if (timeoutRef.current) {
      clearTimeout(timeoutRef.current);
    }

    timeoutRef.current = setTimeout(async () => {
      try {
        setSaveState("saving");
        const response = await fetch("/api/editor/save", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            ...data,
            templateId: selectedTemplateId,
          }),
        });

        const payload = (await response.json()) as { savedAt?: string; error?: string };

        if (!response.ok) {
          throw new Error(payload.error || "Gagal autosave.");
        }

        setSaveState("saved");
        setMessage(`Tersimpan ${payload.savedAt ?? ""}`.trim());
        startTransition(() => router.refresh());
      } catch (error) {
        setSaveState("error");
        setMessage(error instanceof Error ? error.message : "Autosave gagal");
      }
    }, 900);

    return () => {
      if (timeoutRef.current) {
        clearTimeout(timeoutRef.current);
      }
    };
  }, [data, router, selectedTemplateId]);

  async function handleAvatarUpload(file: File) {
    const formData = new FormData();
    formData.append("file", file);
    setUploading(true);

    try {
      const response = await fetch("/api/storage/avatar", {
        method: "POST",
        body: formData,
      });
      const payload = (await response.json()) as { url?: string; error?: string };

      if (!response.ok || !payload.url) {
        throw new Error(payload.error || "Upload avatar gagal.");
      }

      setData((current) => ({
        ...current,
        profile: {
          ...current.profile,
          photoUrl: payload.url || current.profile.photoUrl,
        },
      }));
    } catch (error) {
      setSaveState("error");
      setMessage(error instanceof Error ? error.message : "Upload gagal");
    } finally {
      setUploading(false);
    }
  }

  const selectedTemplate =
    templates.find((template) => template.id === selectedTemplateId) ?? currentTemplate;

  return (
    <div className="grid gap-6 xl:grid-cols-[580px_1fr]">
      <section className="rounded-[2rem] border border-slate-200 bg-white shadow-sm">
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-200 px-6 py-5">
          <div>
            <p className="text-sm font-medium text-emerald-600">Dashboard Editor</p>
            <h1 className="mt-1 font-display text-2xl font-semibold text-slate-950">
              Konten portfolio Anda
            </h1>
          </div>
          <div className="flex items-center gap-3">
            <StatusBadge status={appUser.status} />
            <div
              className={cn(
                "inline-flex items-center gap-2 rounded-full px-4 py-2 text-xs font-semibold",
                saveState === "error"
                  ? "bg-rose-100 text-rose-700"
                  : saveState === "saved"
                    ? "bg-emerald-100 text-emerald-700"
                    : "bg-slate-100 text-slate-600",
              )}
            >
              {saveState === "saving" ? (
                <LoaderCircle className="size-4 animate-spin" />
              ) : saveState === "saved" ? (
                <Check className="size-4" />
              ) : (
                <Save className="size-4" />
              )}
              {message}
            </div>
          </div>
        </div>

        <div className="max-h-[calc(100vh-10rem)] space-y-8 overflow-y-auto px-6 py-6">
          <EditorSection title="Template">
            <select
              value={selectedTemplateId}
              onChange={(event) => setSelectedTemplateId(event.target.value)}
              className="w-full rounded-2xl border border-slate-200 px-4 py-3 outline-none focus:border-emerald-500"
            >
              {templates.map((template) => (
                <option key={template.id} value={template.id}>
                  {template.name}
                </option>
              ))}
            </select>
          </EditorSection>

          <EditorSection title="Profile">
            <Input
              label="Nama lengkap"
              value={data.profile.fullName}
              onChange={(value) => updateProfile("fullName", value)}
            />
            <Input
              label="Profesi"
              value={data.profile.profession}
              onChange={(value) => updateProfile("profession", value)}
            />
            <Textarea
              label="Bio"
              value={data.profile.bio}
              onChange={(value) => updateProfile("bio", value)}
            />
            <Input
              label="Foto URL"
              value={data.profile.photoUrl}
              onChange={(value) => updateProfile("photoUrl", value)}
            />
            <label className="inline-flex cursor-pointer items-center gap-2 rounded-full border border-slate-200 px-4 py-2 text-sm font-medium text-slate-700">
              <UploadCloud className="size-4" />
              {uploading ? "Uploading..." : "Upload Foto"}
              <input
                type="file"
                accept="image/*"
                className="hidden"
                onChange={(event) => {
                  const file = event.target.files?.[0];

                  if (file) {
                    void handleAvatarUpload(file);
                  }
                }}
              />
            </label>
          </EditorSection>

          <EditorSection title="Pengalaman">
            {data.experiences.map((item, index) => (
              <div key={item.id} className="rounded-[1.5rem] border border-slate-200 p-4">
                <div className="mb-4 flex items-center justify-between">
                  <p className="text-sm font-semibold text-slate-700">Item {index + 1}</p>
                  <button
                    type="button"
                    onClick={() => removeArrayItem("experiences", item.id)}
                    className="inline-flex items-center gap-2 rounded-full border border-rose-200 px-3 py-2 text-xs font-semibold text-rose-700"
                  >
                    <Trash2 className="size-3.5" />
                    Hapus
                  </button>
                </div>
                <Input
                  label="Perusahaan"
                  value={item.company}
                  onChange={(value) => updateArrayItem("experiences", index, "company", value)}
                />
                <Input
                  label="Posisi"
                  value={item.position}
                  onChange={(value) => updateArrayItem("experiences", index, "position", value)}
                />
                <Input
                  label="Durasi"
                  value={item.duration}
                  onChange={(value) => updateArrayItem("experiences", index, "duration", value)}
                />
                <Textarea
                  label="Deskripsi"
                  value={item.description}
                  onChange={(value) => updateArrayItem("experiences", index, "description", value)}
                />
              </div>
            ))}
            <button
              type="button"
              onClick={() =>
                setData((current) => ({
                  ...current,
                  experiences: [
                    ...current.experiences,
                    {
                      id: createClientId("exp"),
                      company: "",
                      position: "",
                      duration: "",
                      description: "",
                    },
                  ],
                }))
              }
              className="inline-flex items-center gap-2 rounded-full border border-slate-200 px-4 py-2 text-sm font-semibold text-slate-700"
            >
              <Plus className="size-4" />
              Tambah pengalaman
            </button>
          </EditorSection>

          <EditorSection title="Project">
            {data.projects.map((item, index) => (
              <div key={item.id} className="rounded-[1.5rem] border border-slate-200 p-4">
                <div className="mb-4 flex items-center justify-between">
                  <p className="text-sm font-semibold text-slate-700">Project {index + 1}</p>
                  <button
                    type="button"
                    onClick={() => removeArrayItem("projects", item.id)}
                    className="inline-flex items-center gap-2 rounded-full border border-rose-200 px-3 py-2 text-xs font-semibold text-rose-700"
                  >
                    <Trash2 className="size-3.5" />
                    Hapus
                  </button>
                </div>
                <Input
                  label="Nama"
                  value={item.name}
                  onChange={(value) => updateArrayItem("projects", index, "name", value)}
                />
                <Textarea
                  label="Deskripsi"
                  value={item.description}
                  onChange={(value) => updateArrayItem("projects", index, "description", value)}
                />
                <Input
                  label="Tech stack"
                  value={item.techStack.join(", ")}
                  onChange={(value) =>
                    updateArrayItem(
                      "projects",
                      index,
                      "techStack",
                      value.split(",").map((part) => part.trim()).filter(Boolean),
                    )
                  }
                />
                <Input
                  label="Link"
                  value={item.link}
                  onChange={(value) => updateArrayItem("projects", index, "link", value)}
                />
                <Input
                  label="Gambar"
                  value={item.imageUrl}
                  onChange={(value) => updateArrayItem("projects", index, "imageUrl", value)}
                />
              </div>
            ))}
            <button
              type="button"
              onClick={() =>
                setData((current) => ({
                  ...current,
                  projects: [
                    ...current.projects,
                    {
                      id: createClientId("project"),
                      name: "",
                      description: "",
                      techStack: [],
                      link: "",
                      imageUrl: "",
                    },
                  ],
                }))
              }
              className="inline-flex items-center gap-2 rounded-full border border-slate-200 px-4 py-2 text-sm font-semibold text-slate-700"
            >
              <Plus className="size-4" />
              Tambah project
            </button>
          </EditorSection>

          <EditorSection title="Skill">
            {data.skills.map((skill, index) => (
              <div key={skill.id} className="flex items-end gap-3">
                <div className="flex-1">
                  <Input
                    label={`Skill ${index + 1}`}
                    value={skill.name}
                    onChange={(value) =>
                      setData((current) => ({
                        ...current,
                        skills: current.skills.map((item) =>
                          item.id === skill.id ? { ...item, name: value } : item,
                        ),
                      }))
                    }
                  />
                </div>
                <button
                  type="button"
                  onClick={() => removeArrayItem("skills", skill.id)}
                  className="mb-1 inline-flex items-center gap-2 rounded-full border border-rose-200 px-3 py-2 text-xs font-semibold text-rose-700"
                >
                  <Trash2 className="size-3.5" />
                  Hapus
                </button>
              </div>
            ))}
            <button
              type="button"
              onClick={() =>
                setData((current) => ({
                  ...current,
                  skills: [...current.skills, { id: createClientId("skill"), name: "" }],
                }))
              }
              className="inline-flex items-center gap-2 rounded-full border border-slate-200 px-4 py-2 text-sm font-semibold text-slate-700"
            >
              <Plus className="size-4" />
              Tambah skill
            </button>
          </EditorSection>

          <EditorSection title="Kontak">
            <Input
              label="Email"
              value={data.contact.email}
              onChange={(value) => updateContact("email", value)}
            />
            <Input
              label="WhatsApp"
              value={data.contact.whatsapp}
              onChange={(value) => updateContact("whatsapp", value)}
            />
            <Input
              label="LinkedIn"
              value={data.contact.linkedin}
              onChange={(value) => updateContact("linkedin", value)}
            />
            <Input
              label="GitHub"
              value={data.contact.github}
              onChange={(value) => updateContact("github", value)}
            />
            <Input
              label="Instagram"
              value={data.contact.instagram}
              onChange={(value) => updateContact("instagram", value)}
            />
          </EditorSection>
        </div>
      </section>

      <div className="rounded-[2rem] border border-slate-200 bg-white p-3 shadow-sm">
        <div className="rounded-[1.5rem] bg-slate-100 p-3">
          <PortfolioSite
            portfolio={{
              ...data,
              user: {
                ...appUser,
                templateId: selectedTemplate.id,
              },
              template: selectedTemplate,
            }}
            preview
          />
        </div>
      </div>
    </div>
  );

  function updateProfile(field: keyof PortfolioRecord["profile"], value: string) {
    setData((current) => ({
      ...current,
      profile: {
        ...current.profile,
        [field]: value,
      },
    }));
  }

  function updateContact(field: keyof PortfolioRecord["contact"], value: string) {
    setData((current) => ({
      ...current,
      contact: {
        ...current.contact,
        [field]: value,
      },
    }));
  }

  function updateArrayItem<
    Key extends "experiences" | "projects",
    Item extends PortfolioRecord[Key][number],
    Field extends keyof Item,
  >(key: Key, index: number, field: Field, value: Item[Field]) {
    setData((current) => ({
      ...current,
      [key]: current[key].map((item, itemIndex) =>
        itemIndex === index ? { ...item, [field]: value } : item,
      ),
    }));
  }

  function removeArrayItem(
    key: "experiences" | "projects" | "skills",
    id: string,
  ) {
    setData((current) => ({
      ...current,
      [key]: current[key].filter((item) => item.id !== id),
    }));
  }
}

function createClientId(prefix: string) {
  if (typeof crypto !== "undefined" && "randomUUID" in crypto) {
    return `${prefix}-${crypto.randomUUID()}`;
  }

  return `${prefix}-${Date.now()}`;
}

function EditorSection({
  title,
  children,
}: Readonly<{ title: string; children: React.ReactNode }>) {
  return (
    <section>
      <h2 className="text-sm font-semibold uppercase tracking-[0.2em] text-slate-500">
        {title}
      </h2>
      <div className="mt-4 space-y-4">{children}</div>
    </section>
  );
}

function Input({
  label,
  value,
  onChange,
}: Readonly<{
  label: string;
  value: string;
  onChange: (value: string) => void;
}>) {
  return (
    <label className="block">
      <span className="mb-2 block text-sm font-medium text-slate-700">{label}</span>
      <input
        value={value}
        onChange={(event) => onChange(event.target.value)}
        className="w-full rounded-2xl border border-slate-200 px-4 py-3 outline-none transition focus:border-emerald-500"
      />
    </label>
  );
}

function Textarea({
  label,
  value,
  onChange,
}: Readonly<{
  label: string;
  value: string;
  onChange: (value: string) => void;
}>) {
  return (
    <label className="block">
      <span className="mb-2 block text-sm font-medium text-slate-700">{label}</span>
      <textarea
        rows={4}
        value={value}
        onChange={(event) => onChange(event.target.value)}
        className="w-full rounded-2xl border border-slate-200 px-4 py-3 outline-none transition focus:border-emerald-500"
      />
    </label>
  );
}
