import crypto from "node:crypto";
import { createClient } from "@supabase/supabase-js";

const supabaseUrl =
  process.env.NEXT_PUBLIC_URL_SUPABASE_PUBLIK || process.env.NEXT_PUBLIC_SUPABASE_URL;
const serviceRoleKey =
  process.env.KUNCI_SERVER_SUPABASE_RAHASIA || process.env.SUPABASE_SERVICE_ROLE_KEY;

if (!supabaseUrl) {
  throw new Error(
    "Missing environment variable: NEXT_PUBLIC_URL_SUPABASE_PUBLIK",
  );
}

if (!serviceRoleKey) {
  throw new Error("Missing environment variable: KUNCI_SERVER_SUPABASE_RAHASIA");
}

const supabase = createClient(
  supabaseUrl,
  serviceRoleKey,
  {
    auth: {
      persistSession: false,
      autoRefreshToken: false,
    },
  },
);

const accounts = [
  {
    email: "superadmin@lotus.local",
    password:
      process.env.KATA_SANDI_SEED_SUPERADMIN ||
      process.env.SEED_SUPERADMIN_PASSWORD ||
      crypto.randomBytes(9).toString("base64url"),
    username: "superadmin",
    role: "admin",
    status: "active",
  },
  {
    email: "user@lotus.local",
    password:
      process.env.KATA_SANDI_SEED_PENGGUNA_UJI ||
      process.env.SEED_USER_PASSWORD ||
      crypto.randomBytes(9).toString("base64url"),
    username: "lotus-user",
    role: "user",
    status: "draft",
  },
];

const defaultProfile = {
  full_name: "Demo LOTUS User",
  profession: "Frontend Developer",
  bio: "Akun demo untuk testing login, dashboard, editor, dan publish flow LOTUS.",
  photo_url: "",
  contact_email: "demo@lotus.local",
  contact_whatsapp: "https://wa.me/6281234567890",
  contact_linkedin: "https://linkedin.com/in/demo-lotus",
  contact_github: "https://github.com/demo-lotus",
  contact_instagram: "https://instagram.com/demo-lotus",
};

const defaultExperience = [
  {
    id: "seed-exp-1",
    company: "LOTUS Studio",
    position: "Product Engineer",
    duration: "2024 - Sekarang",
    description: "Membangun pengalaman dashboard dan website portfolio untuk pengguna Indonesia.",
    sort_order: 0,
  },
];

const defaultProject = [
  {
    id: "seed-project-1",
    name: "LOTUS Portfolio Builder",
    description: "Platform SaaS portfolio dengan template system, autosave, dan payment flow.",
    tech_stack: ["Next.js", "Supabase", "Tailwind CSS"],
    link: "https://lotus.my.id",
    image_url: "",
    sort_order: 0,
  },
];

const defaultSkills = [
  { id: "seed-skill-1", name: "Next.js", sort_order: 0 },
  { id: "seed-skill-2", name: "Supabase", sort_order: 1 },
  { id: "seed-skill-3", name: "Tailwind CSS", sort_order: 2 },
];

for (const account of accounts) {
  const { data: existingUsers, error: listError } = await supabase.auth.admin.listUsers();

  if (listError) {
    throw listError;
  }

  let authUser = existingUsers.users.find((user) => user.email === account.email);

  if (!authUser) {
    const { data, error } = await supabase.auth.admin.createUser({
      email: account.email,
      password: account.password,
      email_confirm: true,
      user_metadata: {
        username: account.username,
      },
    });

    if (error) {
      throw error;
    }

    authUser = data.user;
  }

  if (!authUser) {
    throw new Error(`Failed to prepare auth user for ${account.email}`);
  }

  const { error: publicUserError } = await supabase.from("users").upsert({
    id: authUser.id,
    email: account.email,
    username: account.username,
    role: account.role,
    status: account.status,
    template_id: "lotus-sunrise",
  });

  if (publicUserError) {
    throw publicUserError;
  }

  const { error: profileError } = await supabase.from("profiles").upsert({
    user_id: authUser.id,
    ...defaultProfile,
    full_name:
      account.role === "admin" ? "Super Admin LOTUS" : "User Demo LOTUS",
    profession: account.role === "admin" ? "Platform Administrator" : defaultProfile.profession,
    contact_email: account.email,
  });

  if (profileError) {
    throw profileError;
  }

  await supabase.from("experiences").delete().eq("user_id", authUser.id);
  await supabase.from("projects").delete().eq("user_id", authUser.id);
  await supabase.from("skills").delete().eq("user_id", authUser.id);

  const { error: expError } = await supabase.from("experiences").insert(
    defaultExperience.map((item) => ({
      ...item,
      id: `${item.id}-${account.username}`,
      user_id: authUser.id,
    })),
  );

  if (expError) {
    throw expError;
  }

  const { error: projectError } = await supabase.from("projects").insert(
    defaultProject.map((item) => ({
      ...item,
      id: `${item.id}-${account.username}`,
      user_id: authUser.id,
    })),
  );

  if (projectError) {
    throw projectError;
  }

  const { error: skillError } = await supabase.from("skills").insert(
    defaultSkills.map((item) => ({
      ...item,
      id: `${item.id}-${account.username}`,
      user_id: authUser.id,
    })),
  );

  if (skillError) {
    throw skillError;
  }
}

console.log("Seed users created/updated successfully.");
console.log("Superadmin:", {
  email: "superadmin@lotus.local",
  password: accounts[0].password,
});
console.log("User:", {
  email: "user@lotus.local",
  password: accounts[1].password,
});
