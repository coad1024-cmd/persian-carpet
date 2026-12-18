"""Color palettes, Kashmiri dye aliases, Talim diacritics, and CIELAB / CIEDE2000 math."""

from __future__ import annotations

from dataclasses import dataclass
from typing import Literal

import numpy as np
from pydantic import BaseModel, Field, field_validator

DiacriticMark = Literal[
    "dot",
    "two_dots",
    "three_dots",
    "four_dots",
    "dash",
    "vert_bar",
    "double_bar",
    "cross",
    "arch",
    "tee",
    "caret",
    "tilde",
]
DiacriticPos = Literal["above", "below"]

# Ordered pool of visually distinct (mark, position) pairs inspired by Leitner/Harris keys.
DIACRITIC_POOL: tuple[tuple[DiacriticMark, DiacriticPos], ...] = (
    ("dot", "below"),
    ("dot", "above"),
    ("dash", "above"),
    ("dash", "below"),
    ("vert_bar", "below"),
    ("vert_bar", "above"),
    ("double_bar", "above"),
    ("double_bar", "below"),
    ("cross", "above"),
    ("tee", "below"),
    ("arch", "below"),
    ("three_dots", "above"),
    ("four_dots", "below"),
    ("two_dots", "below"),
    ("two_dots", "above"),
    ("three_dots", "below"),
    ("caret", "above"),
    ("caret", "below"),
    ("tilde", "above"),
    ("tilde", "below"),
    ("cross", "below"),
    ("tee", "above"),
    ("arch", "above"),
    ("four_dots", "above"),
)


class DiacriticSpec(BaseModel):
    """Visual diacritic signature placed above or below a Talim count glyph."""

    mark: DiacriticMark
    position: DiacriticPos = "above"

    def to_dsl(self) -> str:
        """Return compact DSL serialization such as 'dot:below'."""
        return f"{self.mark}:{self.position}"

    @classmethod
    def from_dsl(cls, token: str) -> "DiacriticSpec":
        """Parse a 'mark:position' string."""
        if ":" not in token:
            raise ValueError(f"Invalid diacritic spec '{token}', expected 'mark:above|below'")
        mark, pos = token.split(":", 1)
        return cls(mark=mark, position=pos)  # type: ignore[arg-type]


class ColorEntry(BaseModel):
    """One discrete yarn dye shade mapped to a Talim color code and diacritic."""

    code: str = Field(..., min_length=1, max_length=8)
    hex: str
    name: str
    kashmiri_name: str | None = None
    diacritic: DiacriticSpec

    @field_validator("code")
    @classmethod
    def _validate_code(cls, value: str) -> str:
        cleaned = value.strip()
        if not cleaned.isalnum():
            raise ValueError(f"Color code '{value}' must be alphanumeric (e.g. 'D', 'C1')")
        if cleaned[0].isdigit():
            raise ValueError(f"Color code '{value}' must start with a letter")
        return cleaned

    @field_validator("hex")
    @classmethod
    def _validate_hex(cls, value: str) -> str:
        v = value.strip().lstrip("#")
        if len(v) != 6:
            raise ValueError(f"Invalid hex color '{value}'")
        int(v, 16)
        return f"#{v.upper()}"

    @property
    def rgb(self) -> tuple[int, int, int]:
        """Return 8-bit (R, G, B) tuple."""
        h = self.hex.lstrip("#")
        return (int(h[0:2], 16), int(h[2:4], 16), int(h[4:6], 16))


class ColorKey(BaseModel):
    """Bijective mapping between matrix color indices 0..K-1, Talim codes, and dye shades."""

    colors: list[ColorEntry]

    @field_validator("colors")
    @classmethod
    def _check_unique(cls, colors: list[ColorEntry]) -> list[ColorEntry]:
        if not colors:
            raise ValueError("ColorKey must contain at least one color")
        codes = [c.code for c in colors]
        if len(set(codes)) != len(codes):
            raise ValueError("Duplicate color codes in ColorKey")
        diacritics = [(c.diacritic.mark, c.diacritic.position) for c in colors]
        if len(set(diacritics)) != len(diacritics):
            raise ValueError("Duplicate diacritic (mark, position) in ColorKey")
        return colors

    def code_to_index(self) -> dict[str, int]:
        """Return mapping from Talim color code to integer index."""
        return {c.code: idx for idx, c in enumerate(self.colors)}

    def by_code(self, code: str) -> ColorEntry:
        """Look up a ColorEntry by its code."""
        for c in self.colors:
            if c.code == code:
                return c
        raise KeyError(f"Unknown color code '{code}'")

    def rgb_array(self) -> np.ndarray:
        """Return uint8 array of shape (K, 3)."""
        return np.array([c.rgb for c in self.colors], dtype=np.uint8)

    def lab_array(self) -> np.ndarray:
        """Return float64 CIELAB array of shape (K, 3)."""
        return rgb_to_lab(self.rgb_array().astype(np.float64) / 255.0)


@dataclass(frozen=True)
class _HeritagePreset:
    code: str
    hex: str
    name: str
    kashmiri_name: str
    mark: DiacriticMark
    pos: DiacriticPos


_HERITAGE_SPECS: tuple[_HeritagePreset, ...] = (
    _HeritagePreset("D", "#F4EFE6", "Ivory Cream", "Danth", "arch", "below"),
    _HeritagePreset("N", "#1D3566", "Deep Indigo", "Neel", "tee", "below"),
    _HeritagePreset("R", "#A62626", "Crimson Red", "Surkh", "three_dots", "above"),
    _HeritagePreset("S", "#1E6B43", "Emerald Green", "Sabz", "vert_bar", "below"),
    _HeritagePreset("Z", "#E0A82E", "Saffron Yellow", "Zard", "dash", "above"),
    _HeritagePreset("B", "#DFB59E", "Almond Buff", "Badami", "two_dots", "below"),
    _HeritagePreset("L", "#7B4B2A", "Cinnamon Brown", "Dalchini", "vert_bar", "above"),
    _HeritagePreset("K", "#1F1F23", "Charcoal Black", "Siyah", "dot", "above"),
    _HeritagePreset("A", "#6AA6D8", "Sky Blue", "Asmani", "dot", "below"),
    _HeritagePreset("U", "#5C1B38", "Mulberry Plum", "Unabi", "dash", "below"),
    _HeritagePreset("G", "#C84B78", "Rose Pink", "Gulaabi", "cross", "above"),
    _HeritagePreset("M", "#6A329F", "Royal Violet", "Banafsha", "double_bar", "above"),
)


def default_heritage_palette(limit: int | None = None) -> ColorKey:
    """Return the configurable Srinagar heritage dye palette with non-colliding diacritics."""
    specs = _HERITAGE_SPECS[:limit] if limit is not None else _HERITAGE_SPECS
    return ColorKey(
        colors=[
            ColorEntry(
                code=s.code,
                hex=s.hex,
                name=s.name,
                kashmiri_name=s.kashmiri_name,
                diacritic=DiacriticSpec(mark=s.mark, position=s.pos),
            )
            for s in specs
        ]
    )


def build_palette_from_rgb(rgb_colors: np.ndarray) -> ColorKey:
    """Create a ColorKey for arbitrary extracted RGB colors (0..255 uint8 or 0..1 float)."""
    arr = np.asarray(rgb_colors)
    if arr.dtype != np.uint8:
        arr = np.clip(np.round(arr * (255.0 if arr.max() <= 1.0 else 1.0)), 0, 255).astype(np.uint8)
    n = len(arr)
    if n > len(DIACRITIC_POOL):
        raise ValueError(f"Palette size {n} exceeds {len(DIACRITIC_POOL)} unambiguous diacritics")

    heritage_lab = default_heritage_palette().lab_array()
    heritage_colors = default_heritage_palette().colors
    entries: list[ColorEntry] = []

    for idx, rgb in enumerate(arr):
        hex_str = f"#{int(rgb[0]):02X}{int(rgb[1]):02X}{int(rgb[2]):02X}"
        lab = rgb_to_lab(rgb.astype(np.float64) / 255.0)
        dists = np.linalg.norm(heritage_lab - lab[None, :], axis=1)
        nearest = heritage_colors[int(np.argmin(dists))]
        mark, pos = DIACRITIC_POOL[idx]
        entries.append(
            ColorEntry(
                code=f"C{idx + 1}",
                hex=hex_str,
                name=f"Shade {idx + 1} (near {nearest.name})",
                kashmiri_name=nearest.kashmiri_name if float(dists.min()) < 18.0 else None,
                diacritic=DiacriticSpec(mark=mark, position=pos),
            )
        )
    return ColorKey(colors=entries)


# --- Perceptual Color Space Conversions (sRGB D65 <-> CIELAB & CIEDE2000) ---

_SRGB_TO_XYZ = np.array(
    [
        [0.4124564, 0.3575761, 0.1804375],
        [0.2126729, 0.7151522, 0.0721750],
        [0.0193339, 0.1191920, 0.9503041],
    ],
    dtype=np.float64,
)
_D65_WHITE = np.array([0.95047, 1.00000, 1.08883], dtype=np.float64)


def rgb_to_lab(srgb: np.ndarray) -> np.ndarray:
    """Convert normalized sRGB values in [0, 1] with shape (..., 3) to CIELAB (D65)."""
    arr = np.asarray(srgb, dtype=np.float64)
    if arr.max(initial=0.0) > 1.0:
        arr = arr / 255.0
    arr = np.clip(arr, 0.0, 1.0)
    linear = np.where(arr <= 0.04045, arr / 12.92, ((arr + 0.055) / 1.055) ** 2.4)
    xyz = linear @ _SRGB_TO_XYZ.T
    scaled = xyz / _D65_WHITE
    eps = 216.0 / 24389.0
    kappa = 24389.0 / 27.0
    f = np.where(scaled > eps, np.cbrt(scaled), (kappa * scaled + 16.0) / 116.0)
    L = 116.0 * f[..., 1] - 16.0
    a = 500.0 * (f[..., 0] - f[..., 1])
    b = 200.0 * (f[..., 1] - f[..., 2])
    return np.stack([L, a, b], axis=-1)


def delta_e_cie2000(lab1: np.ndarray, lab2: np.ndarray) -> np.ndarray:
    """Vectorized CIEDE2000 perceptual color difference (Sharma et al. 2005)."""
    L1, a1, b1 = lab1[..., 0], lab1[..., 1], lab1[..., 2]
    L2, a2, b2 = lab2[..., 0], lab2[..., 1], lab2[..., 2]

    C1 = np.hypot(a1, b1)
    C2 = np.hypot(a2, b2)
    C_bar = 0.5 * (C1 + C2)
    C_bar7 = C_bar**7
    G = 0.5 * (1.0 - np.sqrt(C_bar7 / (C_bar7 + 25.0**7)))

    a1_p = (1.0 + G) * a1
    a2_p = (1.0 + G) * a2
    C1_p = np.hypot(a1_p, b1)
    C2_p = np.hypot(a2_p, b2)

    h1_p = np.degrees(np.arctan2(b1, a1_p)) % 360.0
    h2_p = np.degrees(np.arctan2(b2, a2_p)) % 360.0
    h1_p = np.where((C1_p == 0.0), 0.0, h1_p)
    h2_p = np.where((C2_p == 0.0), 0.0, h2_p)

    dL_p = L2 - L1
    dC_p = C2_p - C1_p

    dh_raw = h2_p - h1_p
    prod_zero = (C1_p * C2_p) == 0.0
    dh_p = np.where(
        prod_zero,
        0.0,
        np.where(np.abs(dh_raw) <= 180.0, dh_raw, np.where(dh_raw > 180.0, dh_raw - 360.0, dh_raw + 360.0)),
    )
    dH_p = 2.0 * np.sqrt(C1_p * C2_p) * np.sin(np.radians(0.5 * dh_p))

    L_bar_p = 0.5 * (L1 + L2)
    C_bar_p = 0.5 * (C1_p + C2_p)

    h_sum = h1_p + h2_p
    h_bar_p = np.where(
        prod_zero,
        h_sum,
        np.where(
            np.abs(h1_p - h2_p) <= 180.0,
            0.5 * h_sum,
            np.where(h_sum < 360.0, 0.5 * (h_sum + 360.0), 0.5 * (h_sum - 360.0)),
        ),
    )

    T = (
        1.0
        - 0.17 * np.cos(np.radians(h_bar_p - 30.0))
        + 0.24 * np.cos(np.radians(2.0 * h_bar_p))
        + 0.32 * np.cos(np.radians(3.0 * h_bar_p + 6.0))
        - 0.20 * np.cos(np.radians(4.0 * h_bar_p - 63.0))
    )

    d_theta = 30.0 * np.exp(-(((h_bar_p - 275.0) / 25.0) ** 2))
    C_bar_p7 = C_bar_p**7
    R_C = 2.0 * np.sqrt(C_bar_p7 / (C_bar_p7 + 25.0**7))

    L_term = (L_bar_p - 50.0) ** 2
    S_L = 1.0 + (0.015 * L_term) / np.sqrt(20.0 + L_term)
    S_C = 1.0 + 0.045 * C_bar_p
    S_H = 1.0 + 0.015 * C_bar_p * T
    R_T = -np.sin(np.radians(2.0 * d_theta)) * R_C

    term_L = dL_p / S_L
    term_C = dC_p / S_C
    term_H = dH_p / S_H
    return np.sqrt(term_L**2 + term_C**2 + term_H**2 + R_T * term_C * term_H)
