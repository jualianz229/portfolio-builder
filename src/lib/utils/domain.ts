const LOCAL_HOSTS = new Set(["localhost:3000", "127.0.0.1:3000"]);

export function slugifyUsername(value: string) {
  return value
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

export function getBaseUrl() {
  return (
    process.env.NEXT_PUBLIC_ALAMAT_APLIKASI ||
    process.env.NEXT_PUBLIC_APP_URL ||
    "http://localhost:3000"
  );
}

export function getPublicPortfolioUrl(username: string) {
  const rootDomain =
    process.env.NEXT_PUBLIC_DOMAIN_UTAMA || process.env.NEXT_PUBLIC_ROOT_DOMAIN || "lotus.my.id";

  if (getBaseUrl().includes("localhost")) {
    return `${getBaseUrl()}/s/${username}`;
  }

  return `https://${username}.${rootDomain}`;
}

export function extractTenantFromHost(host: string | null) {
  if (!host || LOCAL_HOSTS.has(host)) {
    return null;
  }

  const rootDomain =
    process.env.NEXT_PUBLIC_DOMAIN_UTAMA || process.env.NEXT_PUBLIC_ROOT_DOMAIN || "lotus.my.id";
  const normalized = host.replace(/^www\./, "");

  if (normalized === rootDomain || normalized.endsWith(".vercel.app")) {
    return null;
  }

  if (!normalized.endsWith(`.${rootDomain}`)) {
    return null;
  }

  return normalized.replace(`.${rootDomain}`, "");
}
