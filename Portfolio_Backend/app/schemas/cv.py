import re
from typing import List, Optional
from urllib.parse import urlparse
from pydantic import BaseModel, Field, field_validator, ConfigDict


CONTROL_CHARS_RE = re.compile(r"[\x00-\x08\x0b\x0c\x0e-\x1f\x7f]")


def clean_str(value: str, max_len: int = 2000) -> str:
    if not isinstance(value, str):
        raise ValueError("Expected string")
    cleaned = CONTROL_CHARS_RE.sub("", value).strip()
    if len(cleaned) > max_len:
        raise ValueError(f"String exceeds maximum length of {max_len} characters")
    return cleaned


def validate_safe_url(value: Optional[str], allow_relative: bool = False) -> Optional[str]:
    if value is None:
        return None
    cleaned = clean_str(value, max_len=500)
    if cleaned == "":
        return ""
    if allow_relative and cleaned.startswith("/") and not cleaned.startswith("//"):
        return cleaned
    parsed = urlparse(cleaned)
    scheme = (parsed.scheme or "").lower()
    if scheme not in ("https", "http", "mailto"):
        raise ValueError(f"Disallowed URL scheme '{scheme or 'none'}'. Only https://, http://, or mailto: are permitted.")
    if scheme in ("https", "http") and not parsed.netloc:
        raise ValueError("URL must include a valid host")
    return cleaned


class StrictBaseModel(BaseModel):
    model_config = ConfigDict(extra="forbid", str_strip_whitespace=True)


class CVPersonalSchema(StrictBaseModel):
    name: str = Field(..., min_length=1, max_length=150)
    title: str = Field(..., min_length=1, max_length=250)
    tags: List[str] = Field(default_factory=list, max_length=25)
    location: str = Field(..., min_length=1, max_length=150)
    email: str = Field(..., min_length=3, max_length=150)
    phone: str = Field(..., min_length=1, max_length=50)
    linkedin: str = Field(default="", max_length=500)
    github: str = Field(default="", max_length=500)
    scholar: Optional[str] = Field(default="", max_length=500)
    portfolio: Optional[str] = Field(default="", max_length=500)
    orcid: Optional[str] = Field(default="", max_length=500)
    researchgate: Optional[str] = Field(default="", max_length=500)
    avatarUrl: str = Field(default="/resume/FD-109767.jpg", max_length=500)

    @field_validator("name", "title", "location", "email", "phone")
    @classmethod
    def _clean_required(cls, v: str) -> str:
        return clean_str(v, 250)

    @field_validator("tags")
    @classmethod
    def _clean_tags(cls, v: List[str]) -> List[str]:
        return [clean_str(item, 80) for item in v]

    @field_validator("linkedin", "github", "scholar", "portfolio", "orcid", "researchgate")
    @classmethod
    def _validate_urls(cls, v: Optional[str]) -> Optional[str]:
        return validate_safe_url(v, allow_relative=False)

    @field_validator("avatarUrl")
    @classmethod
    def _validate_avatar(cls, v: str) -> str:
        return validate_safe_url(v, allow_relative=True) or ""


class CVSkillCategorySchema(StrictBaseModel):
    category: str = Field(..., min_length=1, max_length=120)
    items: List[str] = Field(default_factory=list, max_length=60)

    @field_validator("category")
    @classmethod
    def _clean_cat(cls, v: str) -> str:
        return clean_str(v, 120)

    @field_validator("items")
    @classmethod
    def _clean_items(cls, v: List[str]) -> List[str]:
        return [clean_str(i, 120) for i in v]


class CVEducationItemSchema(StrictBaseModel):
    degree: str = Field(..., min_length=1, max_length=200)
    institution: str = Field(..., min_length=1, max_length=200)
    period: str = Field(..., min_length=1, max_length=80)
    details: str = Field(default="", max_length=400)
    result: Optional[str] = Field(default="", max_length=80)
    major: Optional[str] = Field(default="", max_length=200)
    group: Optional[str] = Field(default="", max_length=120)


class CVLanguageItemSchema(StrictBaseModel):
    name: str = Field(..., min_length=1, max_length=80)
    proficiency: str = Field(..., min_length=1, max_length=120)


class CVAchievementItemSchema(StrictBaseModel):
    label: Optional[str] = Field(default="", max_length=120)
    text: str = Field(..., min_length=1, max_length=600)


class CVExperienceItemSchema(StrictBaseModel):
    role: str = Field(..., min_length=1, max_length=200)
    company: str = Field(..., min_length=1, max_length=200)
    location: str = Field(default="", max_length=150)
    period: str = Field(..., min_length=1, max_length=100)
    points: List[str] = Field(default_factory=list, max_length=30)

    @field_validator("points")
    @classmethod
    def _clean_points(cls, v: List[str]) -> List[str]:
        return [clean_str(p, 600) for p in v]


class CVMembershipItemSchema(StrictBaseModel):
    title: str = Field(..., min_length=1, max_length=200)
    organization: str = Field(..., min_length=1, max_length=200)
    location: str = Field(default="", max_length=150)
    period: str = Field(default="", max_length=100)
    description: str = Field(default="", max_length=600)


class CVProjectItemSchema(StrictBaseModel):
    title: str = Field(..., min_length=1, max_length=200)
    subtitle: str = Field(default="", max_length=250)
    description: str = Field(default="", max_length=1500)
    points: List[str] = Field(default_factory=list, max_length=25)
    tech: List[str] = Field(default_factory=list, max_length=40)
    githubUrl: Optional[str] = Field(default="", max_length=500)
    liveUrl: Optional[str] = Field(default="", max_length=500)

    @field_validator("points")
    @classmethod
    def _clean_points(cls, v: List[str]) -> List[str]:
        return [clean_str(p, 600) for p in v]

    @field_validator("tech")
    @classmethod
    def _clean_tech(cls, v: List[str]) -> List[str]:
        return [clean_str(t, 80) for t in v]

    @field_validator("githubUrl", "liveUrl")
    @classmethod
    def _validate_urls(cls, v: Optional[str]) -> Optional[str]:
        return validate_safe_url(v, allow_relative=False)


class CVPublicationItemSchema(StrictBaseModel):
    title: str = Field(..., min_length=1, max_length=400)
    authors: Optional[str] = Field(default="", max_length=400)
    year: str = Field(default="", max_length=30)
    conference: str = Field(default="", max_length=300)
    doi: Optional[str] = Field(default="", max_length=200)
    url: Optional[str] = Field(default="", max_length=500)

    @field_validator("url")
    @classmethod
    def _validate_url(cls, v: Optional[str]) -> Optional[str]:
        return validate_safe_url(v, allow_relative=False)


class CVDetailedCertificationSchema(StrictBaseModel):
    title: str = Field(..., min_length=1, max_length=250)
    issuer: str = Field(..., min_length=1, max_length=200)
    date: str = Field(default="", max_length=80)
    credentialId: str = Field(default="", max_length=150)
    description: str = Field(default="", max_length=800)
    highlights: List[str] = Field(default_factory=list, max_length=20)

    @field_validator("highlights")
    @classmethod
    def _clean_hl(cls, v: List[str]) -> List[str]:
        return [clean_str(h, 400) for h in v]


class CVCompetitionItemSchema(StrictBaseModel):
    title: str = Field(..., min_length=1, max_length=250)
    organizer: str = Field(default="", max_length=200)
    year: str = Field(default="", max_length=40)


class CVReferenceItemSchema(StrictBaseModel):
    label: str = Field(default="", max_length=120)
    name: str = Field(..., min_length=1, max_length=150)
    affiliation: str = Field(default="", max_length=250)
    role: Optional[str] = Field(default="", max_length=200)
    email: str = Field(default="", max_length=150)


class CVProfileItemSchema(StrictBaseModel):
    label: str = Field(..., min_length=1, max_length=100)
    url: str = Field(..., min_length=1, max_length=500)
    text: str = Field(..., min_length=1, max_length=250)

    @field_validator("url")
    @classmethod
    def _validate_url(cls, v: str) -> str:
        return validate_safe_url(v, allow_relative=False) or ""


class CVDataSchema(StrictBaseModel):
    personal: CVPersonalSchema
    summary: str = Field(..., min_length=1, max_length=4000)
    skills: List[CVSkillCategorySchema] = Field(default_factory=list, max_length=40)
    education: List[CVEducationItemSchema] = Field(default_factory=list, max_length=20)
    languages: List[CVLanguageItemSchema] = Field(default_factory=list, max_length=20)
    toolsAndPlatforms: List[CVSkillCategorySchema] = Field(default_factory=list, max_length=30)
    keyAchievements: List[CVAchievementItemSchema] = Field(default_factory=list, max_length=30)
    researchInterests: List[str] = Field(default_factory=list, max_length=40)
    careerFocus: List[str] = Field(default_factory=list, max_length=30)
    experience: List[CVExperienceItemSchema] = Field(default_factory=list, max_length=30)
    memberships: List[CVMembershipItemSchema] = Field(default_factory=list, max_length=20)
    publications: List[CVPublicationItemSchema] = Field(default_factory=list, max_length=60)
    certifications: List[str] = Field(default_factory=list, max_length=80)
    detailedCertifications: List[CVDetailedCertificationSchema] = Field(default_factory=list, max_length=60)
    competitions: List[CVCompetitionItemSchema] = Field(default_factory=list, max_length=40)
    references: List[CVReferenceItemSchema] = Field(default_factory=list, max_length=20)
    projects: List[CVProjectItemSchema] = Field(default_factory=list, max_length=40)
    profiles: List[CVProfileItemSchema] = Field(default_factory=list, max_length=30)

    @field_validator("summary")
    @classmethod
    def _clean_summary(cls, v: str) -> str:
        return clean_str(v, 4000)

    @field_validator("researchInterests", "careerFocus", "certifications")
    @classmethod
    def _clean_str_lists(cls, v: List[str]) -> List[str]:
        return [clean_str(item, 300) for item in v]
