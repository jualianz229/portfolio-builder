"use client";

import { useEffect, useRef, useState } from "react";
import { ArrowDown, ArrowUp, Check, LoaderCircle, Plus, Save, Trash2, UploadCloud } from "lucide-react";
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
  const [data, setData] = useState(initialData);
  const [selectedTemplateId, setSelectedTemplateId] = useState(currentTemplate.id);
  const [saveState, setSaveState] = useState<"idle" | "saving" | "saved" | "error">("idle");
  const [message, setMessage] = useState("Autosave aktif");
  const [uploading, setUploading] = useState(false);
  const [previewMode, setPreviewMode] = useState<"desktop" | "tablet" | "mobile">("desktop");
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
  }, [data, selectedTemplateId]);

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
            <p className="text-sm font-medium text-[var(--portoku-steel)]">Dashboard Editor</p>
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
                    ? "bg-[var(--portoku-steel)] text-white"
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
          <div className="grid gap-4 md:grid-cols-2">
            <div className="rounded-[1.5rem] border border-slate-200 bg-white p-4">
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-slate-500">
                Outline konten
              </p>
              <div className="mt-4 grid gap-3 sm:grid-cols-2">
                {[
                  ["Profil", "Siap dipakai"],
                  ["Pengalaman", `${data.experiences.length} item`],
                  ["Project", `${data.projects.length} item`],
                  ["Skill", `${data.skills.length} item`],
                  ["Kontak", "5 channel"],
                  ["Preview", previewMode === "mobile" ? "360px" : previewMode],
                ].map(([label, value]) => (
                  <div key={label} className="rounded-[1rem] bg-slate-50 px-3 py-3">
                    <div className="text-[11px] font-semibold uppercase tracking-[0.18em] text-slate-500">
                      {label}
                    </div>
                    <div className="mt-2 text-sm font-semibold text-slate-950">{value}</div>
                  </div>
                ))}
              </div>
            </div>
            <div className="rounded-[1.5rem] border border-slate-200 bg-[var(--portoku-paper)] p-4">
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-slate-500">
                Publish readiness
              </p>
              <ul className="mt-4 space-y-2 text-sm leading-6 text-slate-600">
                <li>Pastikan nama, profesi, dan bio sudah terisi jelas.</li>
                <li>Tambahkan minimal 2 project agar tampilan tidak kosong.</li>
                <li>Gunakan mode mobile 360 sebelum publish.</li>
              </ul>
            </div>
          </div>

          <div className="grid gap-4 md:grid-cols-3">
            {[
              {
                label: "Template aktif",
                value: selectedTemplate.name,
                note: "Bisa diganti kapan saja dari editor.",
              },
              {
                label: "Project",
                value: String(data.projects.length),
                note: "Tambahkan karya unggulan agar halaman terasa hidup.",
              },
              {
                label: "Pengalaman",
                value: String(data.experiences.length),
                note: "Susun ritme karier supaya lebih meyakinkan.",
              },
            ].map((item) => (
              <div key={item.label} className="rounded-[1.5rem] border border-slate-200 bg-slate-50 p-4">
                <p className="text-xs font-semibold uppercase tracking-[0.18em] text-slate-500">
                  {item.label}
                </p>
                <p className="mt-3 text-xl font-semibold text-slate-950">{item.value}</p>
                <p className="mt-2 text-sm leading-6 text-slate-600">{item.note}</p>
              </div>
            ))}
          </div>

          <EditorSection title="Template">
            <select
              value={selectedTemplateId}
              onChange={(event) => setSelectedTemplateId(event.target.value)}
              className="w-full rounded-2xl border border-slate-200 px-4 py-3 outline-none focus:border-[var(--portoku-steel)]"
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
            {data.experiences.length ? (
              data.experiences.map((item, index) => (
                <div key={item.id} className="rounded-[1.5rem] border border-slate-200 p-4">
                  <div className="mb-4 flex items-center justify-between">
                    <p className="text-sm font-semibold text-slate-700">Item {index + 1}</p>
                    <div className="flex items-center gap-2">
                      <MoveButton direction="up" disabled={index === 0} onClick={() => moveArrayItem("experiences", index, -1)} />
                      <MoveButton
                        direction="down"
                        disabled={index === data.experiences.length - 1}
                        onClick={() => moveArrayItem("experiences", index, 1)}
                      />
                      <button
                        type="button"
                        onClick={() => removeArrayItem("experiences", item.id)}
                        className="inline-flex items-center gap-2 rounded-full border border-rose-200 px-3 py-2 text-xs font-semibold text-rose-700"
                      >
                        <Trash2 className="size-3.5" />
                        Hapus
                      </button>
                    </div>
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
              ))
            ) : (
              <EmptyState
                title="Belum ada pengalaman"
                description="Tambahkan pengalaman kerja, freelance, atau organisasi agar portfolio terasa lebih kredibel."
              />
            )}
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
            {data.projects.length ? (
              data.projects.map((item, index) => (
                <div key={item.id} className="rounded-[1.5rem] border border-slate-200 p-4">
                  <div className="mb-4 flex items-center justify-between">
                    <p className="text-sm font-semibold text-slate-700">Project {index + 1}</p>
                    <div className="flex items-center gap-2">
                      <MoveButton direction="up" disabled={index === 0} onClick={() => moveArrayItem("projects", index, -1)} />
                      <MoveButton
                        direction="down"
                        disabled={index === data.projects.length - 1}
                        onClick={() => moveArrayItem("projects", index, 1)}
                      />
                      <button
                        type="button"
                        onClick={() => removeArrayItem("projects", item.id)}
                        className="inline-flex items-center gap-2 rounded-full border border-rose-200 px-3 py-2 text-xs font-semibold text-rose-700"
                      >
                        <Trash2 className="size-3.5" />
                        Hapus
                      </button>
                    </div>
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
              ))
            ) : (
              <EmptyState
                title="Belum ada project"
                description="Tambahkan studi kasus, landing page, aplikasi, atau karya visual agar pengunjung langsung melihat kualitas kerja Anda."
              />
            )}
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
            {data.skills.length ? (
              data.skills.map((skill, index) => (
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
                  <MoveButton direction="up" disabled={index === 0} onClick={() => moveArrayItem("skills", index, -1)} />
                  <MoveButton
                    direction="down"
                    disabled={index === data.skills.length - 1}
                    onClick={() => moveArrayItem("skills", index, 1)}
                  />
                  <button
                    type="button"
                    onClick={() => removeArrayItem("skills", skill.id)}
                    className="mb-1 inline-flex items-center gap-2 rounded-full border border-rose-200 px-3 py-2 text-xs font-semibold text-rose-700"
                  >
                    <Trash2 className="size-3.5" />
                    Hapus
                  </button>
                </div>
              ))
            ) : (
              <EmptyState
                title="Belum ada skill"
                description="Tambahkan skill yang paling relevan dengan layanan atau peran utama Anda agar halaman lebih mudah dipindai."
              />
            )}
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
        <div className="flex flex-wrap items-center justify-between gap-3 px-2 pb-3">
          <p className="text-sm font-medium text-slate-600">Mode preview perangkat</p>
          <div className="inline-flex rounded-full bg-slate-100 p-1">
            {[
              { id: "desktop", label: "Desktop" },
              { id: "tablet", label: "Tablet" },
              { id: "mobile", label: "Mobile 360" },
            ].map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => setPreviewMode(item.id as typeof previewMode)}
                className={cn(
                  "rounded-full px-4 py-2 text-xs font-semibold transition",
                  previewMode === item.id
                    ? "bg-white text-slate-950 shadow-sm"
                    : "text-slate-600",
                )}
              >
                {item.label}
              </button>
            ))}
          </div>
        </div>
        <div className="rounded-[1.5rem] bg-slate-100 p-3">
          <div
            className={cn(
              "mx-auto transition-all duration-300",
              previewMode === "desktop" && "w-full",
              previewMode === "tablet" && "max-w-[820px]",
              previewMode === "mobile" && "max-w-[360px]",
            )}
          >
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

  function moveArrayItem(
    key: "experiences" | "projects" | "skills",
    index: number,
    direction: -1 | 1,
  ) {
    setData((current) => {
      const items = [...current[key]];
      const nextIndex = index + direction;

      if (nextIndex < 0 || nextIndex >= items.length) {
        return current;
      }

      [items[index], items[nextIndex]] = [items[nextIndex], items[index]];

      return {
        ...current,
        [key]: items,
      };
    });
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
        className="w-full rounded-2xl border border-slate-200 px-4 py-3 outline-none transition focus:border-[var(--portoku-steel)]"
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
        className="w-full rounded-2xl border border-slate-200 px-4 py-3 outline-none transition focus:border-[var(--portoku-steel)]"
      />
    </label>
  );
}

function EmptyState({
  title,
  description,
}: Readonly<{ title: string; description: string }>) {
  return (
    <div className="rounded-[1.5rem] border border-dashed border-slate-300 bg-slate-50 p-5">
      <p className="text-sm font-semibold text-slate-950">{title}</p>
      <p className="mt-2 text-sm leading-6 text-slate-600">{description}</p>
    </div>
  );
}

function MoveButton({
  direction,
  disabled,
  onClick,
}: Readonly<{
  direction: "up" | "down";
  disabled?: boolean;
  onClick: () => void;
}>) {
  const Icon = direction === "up" ? ArrowUp : ArrowDown;

  return (
    <button
      type="button"
      onClick={onClick}
      disabled={disabled}
      className="mb-1 inline-flex items-center justify-center rounded-full border border-slate-200 p-2 text-slate-600 disabled:cursor-not-allowed disabled:opacity-40"
    >
      <Icon className="size-3.5" />
    </button>
  );
}
