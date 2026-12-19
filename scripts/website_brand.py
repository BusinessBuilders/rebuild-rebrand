"""Read brand/brand.json for the website and render its tokens into built files."""

from collections import Counter
from dataclasses import dataclass
from html import escape
import json
from pathlib import Path
import re
from urllib.parse import urlsplit


BRAND_FILE = Path(__file__).resolve().parent.parent / "brand/brand.json"
TOKEN = re.compile(r"\{\{brand\.([a-z_]+)\}\}")
TOKEN_OPENING = "{{brand."
RAW_TEXT_BLOCK = re.compile(r"(<(script|style)\b[^>]*>)(.*?)(</\2\s*>)", re.DOTALL | re.IGNORECASE)
MARKUP_SUFFIXES = frozenset((".html", ".htm", ".svg", ".xml"))
SCRIPT_SUFFIXES = frozenset((".js", ".mjs", ".json", ".webmanifest"))
PLAIN_SUFFIXES = frozenset((".txt", ".md", ".css", ".py"))
PLAIN_NAMES = frozenset(("_headers", "_redirects"))


def _fail(message):
    raise ValueError(f"brand/brand.json is invalid: {message}")


def _text(data, *path):
    value = data
    for key in path:
        if not isinstance(value, dict) or key not in value:
            _fail(f"{'.'.join(path)} is missing")
        value = value[key]
    if not isinstance(value, str) or not value.strip():
        _fail(f"{'.'.join(path)} must be a non-empty string")
    return value


def _url(data, *path):
    value = _text(data, *path).rstrip("/")
    parts = urlsplit(value)
    if parts.scheme != "https" or not parts.netloc or parts.query or parts.fragment:
        _fail(f"{'.'.join(path)} must be an https URL without a query or fragment")
    return value


def _color(data, *path):
    value = _text(data, *path)
    if not re.fullmatch(r"#[0-9A-Fa-f]{6}", value):
        _fail(f"{'.'.join(path)} must be a #RRGGBB color")
    return value.lower()


def _technical(data, *path):
    value = _text(data, *path)
    if not re.fullmatch(r"[a-z0-9][a-z0-9-]*", value):
        _fail(f"{'.'.join(path)} must use lowercase letters, digits and hyphens only")
    return value


def _repository_slug(url, label):
    match = re.fullmatch(r"https://github\.com/([^/]+/[^/]+)", url)
    if match is None:
        _fail(f"{label} must be a https://github.com/OWNER/REPO URL")
    return match[1]


@dataclass(frozen=True)
class Brand:
    full: str
    short: str
    technical: str
    tagline: str
    description: str
    short_description: str
    package: str
    command: str
    command_aliases: tuple
    mcp: str
    skill: str
    publisher: str
    publisher_url: str
    repository: str
    repository_slug: str
    issues: str
    website: str
    color_primary: str
    color_secondary: str
    color_accent: str
    color_text: str
    upstream: str
    upstream_repository: str
    upstream_slug: str
    upstream_license: str
    upstream_version: str
    config_file: str
    environment_prefix: str

    @property
    def site_url(self):
        return self.website

    @property
    def site_host_origin(self):
        parts = urlsplit(self.website)
        return f"{parts.scheme}://{parts.netloc}"

    @property
    def site_host(self):
        return urlsplit(self.website).netloc

    @property
    def base_path(self):
        return urlsplit(self.website).path.rstrip("/") + "/"

    @property
    def tokens(self):
        return {
            "full": self.full,
            "short": self.short,
            "technical": self.technical,
            "tagline": self.tagline,
            "description": self.description,
            "package": self.package,
            "command": self.command,
            "mcp": self.mcp,
            "skill": self.skill,
            "publisher": self.publisher,
            "publisher_url": self.publisher_url,
            "repo": self.repository,
            "repo_slug": self.repository_slug,
            "issues": self.issues,
            "website": self.website,
            "upstream": self.upstream,
            "upstream_repo": self.upstream_repository,
            "upstream_slug": self.upstream_slug,
            "upstream_version": self.upstream_version,
        }


def parse_brand(data):
    repository = _url(data, "links", "repository")
    upstream_repository = _url(data, "upstream", "repository")
    aliases = data.get("package", {}).get("cliAliases", [])
    if not isinstance(aliases, list) or not all(isinstance(alias, str) and alias for alias in aliases):
        _fail("package.cliAliases must be a list of command names")
    return Brand(
        full=_text(data, "name", "full"),
        short=_text(data, "name", "short"),
        technical=_technical(data, "name", "technical"),
        tagline=_text(data, "tagline"),
        description=_text(data, "description"),
        short_description=_text(data, "shortDescription"),
        package=_technical(data, "package", "npmName"),
        command=_technical(data, "package", "cliCommand"),
        command_aliases=tuple(aliases),
        mcp=_technical(data, "package", "mcpServerKey"),
        skill=_technical(data, "package", "skillName"),
        publisher=_text(data, "publisher", "name"),
        publisher_url=_url(data, "publisher", "url"),
        repository=repository,
        repository_slug=_repository_slug(repository, "links.repository"),
        issues=_url(data, "links", "issues"),
        website=_url(data, "links", "website"),
        color_primary=_color(data, "colors", "primary"),
        color_secondary=_color(data, "colors", "secondary"),
        color_accent=_color(data, "colors", "accent"),
        color_text=_color(data, "colors", "text"),
        upstream=_text(data, "upstream", "name"),
        upstream_repository=upstream_repository,
        upstream_slug=_repository_slug(upstream_repository, "upstream.repository"),
        upstream_license=_text(data, "upstream", "license"),
        upstream_version=_text(data, "upstream", "baseVersion"),
        config_file=_text(data, "compatibility", "configFileName"),
        environment_prefix=_text(data, "compatibility", "environmentPrefix"),
    )


def read_brand(path=BRAND_FILE):
    return parse_brand(json.loads(Path(path).read_text(encoding="utf-8")))


BRAND = read_brand()


def token(name):
    if name not in BRAND.tokens:
        raise ValueError(f"Unknown brand token: {{{{brand.{name}}}}}")
    return "{{brand." + name + "}}"


def token_names(text):
    return Counter(match[1] for match in TOKEN.finditer(text))


def without_tokens(text):
    return TOKEN.sub("", text)


def checked_tokens(text, label, *, brand=BRAND):
    unknown = sorted(set(token_names(text)) - set(brand.tokens))
    if unknown:
        raise ValueError(f"{label}: unknown brand token: " + ", ".join("{{brand." + name + "}}" for name in unknown))
    remainder = TOKEN.sub("", text)
    if TOKEN_OPENING in remainder:
        offset = remainder.index(TOKEN_OPENING)
        raise ValueError(f"{label}: malformed brand token near {remainder[offset:offset + 40]!r}")
    return text


def plain_value(value):
    return value


def markup_value(value):
    return escape(value, quote=True)


def script_value(value):
    encoded = json.dumps(value, ensure_ascii=False)[1:-1]
    return encoded.replace("<", "\\u003c").replace("&", "\\u0026").replace("'", "\\u0027")


def render_tokens(text, encode=plain_value, *, label="text", brand=BRAND):
    checked_tokens(text, label, brand=brand)
    values = brand.tokens
    return TOKEN.sub(lambda match: encode(values[match[1]]), text)


def render_markup(source, *, label="markup", brand=BRAND):
    checked_tokens(source, label, brand=brand)
    parts = []
    cursor = 0
    for block in RAW_TEXT_BLOCK.finditer(source):
        parts.append(render_tokens(source[cursor:block.start()], markup_value, label=label, brand=brand))
        parts.append(render_tokens(block[1], markup_value, label=label, brand=brand))
        parts.append(render_tokens(block[3], script_value, label=label, brand=brand))
        parts.append(block[4])
        cursor = block.end()
    parts.append(render_tokens(source[cursor:], markup_value, label=label, brand=brand))
    return "".join(parts)


def renderer_for(path):
    suffix = path.suffix.lower()
    if suffix in MARKUP_SUFFIXES:
        return render_markup
    if suffix in SCRIPT_SUFFIXES:
        return lambda source, **options: render_tokens(source, script_value, **options)
    if suffix in PLAIN_SUFFIXES or path.name in PLAIN_NAMES:
        return lambda source, **options: render_tokens(source, plain_value, **options)
    return None


def render_site(directory, *, brand=BRAND):
    rendered = 0
    for path in sorted(directory.rglob("*")):
        if not path.is_file() or path.is_symlink():
            continue
        render = renderer_for(path)
        if render is None:
            continue
        label = path.relative_to(directory).as_posix()
        source = path.read_text(encoding="utf-8")
        if TOKEN_OPENING not in source:
            continue
        path.write_text(render(source, label=label, brand=brand), encoding="utf-8")
        rendered += 1
    print(f"Rendered brand tokens in {rendered} files.")
    return rendered
