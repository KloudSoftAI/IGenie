"""
NHS IG RAG Knowledge Base
Fetches and caches official guidance from 20 verified NHS/ICO URLs.
Cache stored as JSON, refreshable via API endpoint or monthly cron.
"""

import asyncio
import json
from datetime import datetime, timedelta
from pathlib import Path

import httpx
from bs4 import BeautifulSoup

CACHE_FILE = Path(__file__).parent / "rag_cache.json"
CACHE_TTL_DAYS = 30

RAG_SOURCES = [
    {
        "id": "ico_dpia_main",
        "title": "ICO — What is a DPIA?",
        "url": "https://ico.org.uk/for-organisations/uk-gdpr-guidance-and-resources/accountability-and-governance/data-protection-impact-assessments-dpias/what-is-a-dpia/",
        "topic": ["dpia", "uk_gdpr", "general"],
        "authority": "ICO",
    },
    {
        "id": "ico_dpia_when",
        "title": "ICO — When do we need to do a DPIA?",
        "url": "https://ico.org.uk/for-organisations/uk-gdpr-guidance-and-resources/accountability-and-governance/data-protection-impact-assessments-dpias/when-do-we-need-to-do-a-dpia/",
        "topic": ["dpia", "uk_gdpr"],
        "authority": "ICO",
    },
    {
        "id": "ico_dpia_guide",
        "title": "ICO — Guide to DPIAs",
        "url": "https://ico.org.uk/for-organisations/uk-gdpr-guidance-and-resources/accountability-and-governance/guide-to-accountability-and-governance/data-protection-impact-assessments/",
        "topic": ["dpia", "accountability"],
        "authority": "ICO",
    },
    {
        "id": "nhs_universal_ig",
        "title": "NHS England — Universal IG Templates (DPIA, DSA, IAFR)",
        "url": "https://transform.england.nhs.uk/information-governance/guidance/universal-ig-templates-faqs/",
        "topic": ["dpia", "dsa", "templates"],
        "authority": "NHS England",
    },
    {
        "id": "nhs_ig_templates",
        "title": "NHS Transformation Directorate — IG Templates",
        "url": "https://transform.england.nhs.uk/information-governance/information-governance-templates/",
        "topic": ["dpia", "dsa", "templates"],
        "authority": "NHS England",
    },
    {
        "id": "nhs_dpia_digital",
        "title": "NHS England Digital — DPIA Guidance",
        "url": "https://digital.nhs.uk/data-and-information/information-governance/templates/universal-ig-templates/data-protection-impact-assessment",
        "topic": ["dpia"],
        "authority": "NHS England",
    },
    {
        "id": "caldicott_principles",
        "title": "National Data Guardian — 8 Caldicott Principles",
        "url": "https://www.gov.uk/government/publications/the-caldicott-principles",
        "topic": ["caldicott", "confidentiality", "general"],
        "authority": "NDG",
    },
    {
        "id": "ndg_caldicott_guardians",
        "title": "NDG — Caldicott Guardian Guidance",
        "url": "https://www.gov.uk/government/publications/national-data-guardian-guidance-caldicott-guardians",
        "topic": ["caldicott", "governance"],
        "authority": "NDG",
    },
    {
        "id": "ico_lawful_basis",
        "title": "ICO — Lawful Basis for Processing",
        "url": "https://ico.org.uk/for-organisations/uk-gdpr-guidance-and-resources/lawful-basis/a-guide-to-lawful-basis/",
        "topic": ["lawful_basis", "uk_gdpr"],
        "authority": "ICO",
    },
    {
        "id": "ico_special_category",
        "title": "ICO — Special Category Data",
        "url": "https://ico.org.uk/for-organisations/uk-gdpr-guidance-and-resources/lawful-basis/special-category-data/",
        "topic": ["special_category", "health_data", "uk_gdpr"],
        "authority": "ICO",
    },
    {
        "id": "dspt_toolkit",
        "title": "NHS DSPT — Data Security and Protection Toolkit",
        "url": "https://www.dsptoolkit.nhs.uk/",
        "topic": ["dspt", "data_security"],
        "authority": "NHS England",
    },
    {
        "id": "dspt_guidance",
        "title": "NHS DSPT — Guidance and Standards",
        "url": "https://www.dsptoolkit.nhs.uk/Help/45",
        "topic": ["dspt"],
        "authority": "NHS England",
    },
    {
        "id": "nhs_records_mgmt",
        "title": "NHS Records Management Code of Practice 2021",
        "url": "https://transform.england.nhs.uk/information-governance/guidance/records-management-code/",
        "topic": ["records", "retention", "dpia"],
        "authority": "NHS England",
    },
    {
        "id": "ico_accountability",
        "title": "ICO — Accountability and Governance",
        "url": "https://ico.org.uk/for-organisations/uk-gdpr-guidance-and-resources/accountability-and-governance/",
        "topic": ["accountability", "governance", "general"],
        "authority": "ICO",
    },
    {
        "id": "nhs_ai_regs",
        "title": "NHS Digital Regulations — AI and Data Governance",
        "url": "https://www.digitalregulations.innovation.nhs.uk/regulations-and-guidance-for-developers/all-developers-guidance/how-to-comply-with-the-uk-gdpr-as-a-developer/step-2-do-a-data-protection-impact-assessment-dpia/",
        "topic": ["dpia", "ai", "digital"],
        "authority": "NHS England",
    },
    {
        "id": "data_use_access_act",
        "title": "Data (Use and Access) Act 2025",
        "url": "https://www.legislation.gov.uk/ukpga/2025/20/contents",
        "topic": ["legislation", "uk_gdpr", "general"],
        "authority": "Legislation.gov.uk",
    },
    {
        "id": "ico_data_sharing",
        "title": "ICO — Data Sharing Code of Practice",
        "url": "https://ico.org.uk/for-organisations/uk-gdpr-guidance-and-resources/data-sharing/data-sharing-a-code-of-practice/",
        "topic": ["dsa", "data_sharing"],
        "authority": "ICO",
    },
    {
        "id": "nhs_dsa_guidance",
        "title": "NHS England — Data Sharing and Processing Agreement",
        "url": "https://transform.england.nhs.uk/information-governance/guidance/universal-ig-templates-faqs/",
        "topic": ["dsa"],
        "authority": "NHS England",
    },
    {
        "id": "ico_breach_notification",
        "title": "ICO — Breach Notification",
        "url": "https://ico.org.uk/for-organisations/uk-gdpr-guidance-and-resources/personal-data-breaches/",
        "topic": ["breach", "dsa", "dpia"],
        "authority": "ICO",
    },
    {
        "id": "nhs_ig_framework",
        "title": "NHS England — Information Governance Policy Framework",
        "url": "https://transform.england.nhs.uk/information-governance/",
        "topic": ["general", "governance"],
        "authority": "NHS England",
    },
]


async def fetch_source_text(url: str) -> str:
    """Fetch page and extract main body text, stripping nav/footer."""
    try:
        async with httpx.AsyncClient(timeout=20, follow_redirects=True) as client:
            resp = await client.get(
                url, headers={"User-Agent": "IGenie-RAG/1.0 NHS IG Tool"}
            )
            soup = BeautifulSoup(resp.text, "html.parser")
            for tag in soup(["nav", "header", "footer", "script", "style", "aside"]):
                tag.decompose()
            main = soup.find("main") or soup.find("article") or soup.find("body")
            text = main.get_text(separator="\n", strip=True) if main else ""
            return text[:3000]
    except Exception as exc:
        return f"[Fetch error: {str(exc)}]"


async def refresh_cache() -> dict:
    """Fetch all sources and write to cache file."""
    tasks = [fetch_source_text(s["url"]) for s in RAG_SOURCES]
    fetched = await asyncio.gather(*tasks, return_exceptions=True)
    results = {}
    for source, text in zip(RAG_SOURCES, fetched, strict=True):
        results[source["id"]] = {
            **source,
            "content": str(text) if not isinstance(text, Exception) else "[Error]",
            "fetched_at": datetime.utcnow().isoformat(),
        }
    cache = {"sources": results, "refreshed_at": datetime.utcnow().isoformat()}
    CACHE_FILE.write_text(json.dumps(cache, indent=2))
    return cache


def load_cache() -> dict:
    if not CACHE_FILE.exists():
        return {}
    return json.loads(CACHE_FILE.read_text())


def get_relevant_context(topic_keywords: list[str], max_sources: int = 3) -> str:
    """Return combined text from sources relevant to the query topics."""
    cache = load_cache()
    if not cache:
        return ""
    sources = cache.get("sources", {})
    scored = []
    for _sid, src in sources.items():
        score = sum(1 for kw in topic_keywords if kw in src.get("topic", []))
        if score > 0:
            scored.append((score, src))
    scored.sort(key=lambda x: x[0], reverse=True)
    top = scored[:max_sources]
    if not top:
        return ""
    context_parts = []
    for _, src in top:
        context_parts.append(
            f"SOURCE: {src['title']} ({src['authority']})\n"
            f"URL: {src['url']}\n\n{src['content'][:800]}"
        )
    return "\n\n---\n\n".join(context_parts)


def cache_is_stale() -> bool:
    cache = load_cache()
    if not cache:
        return True
    refreshed = cache.get("refreshed_at")
    if not refreshed:
        return True
    age = datetime.utcnow() - datetime.fromisoformat(refreshed)
    return age > timedelta(days=CACHE_TTL_DAYS)
