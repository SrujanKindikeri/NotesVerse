import re
import unicodedata

import bleach


ALLOWED_TAGS = [
    'a', 'abbr', 'acronym', 'b', 'blockquote', 'br', 'code', 'div',
    'em', 'h1', 'h2', 'h3', 'h4', 'h5', 'h6', 'hr', 'i', 'img',
    'li', 'ol', 'p', 'pre', 'span', 's', 'strong', 'sub', 'sup',
    'table', 'tbody', 'td', 'th', 'thead', 'tr', 'ul',
]

ALLOWED_ATTRIBUTES = {
    'a':   ['href', 'title', 'rel', 'target'],
    'img': ['src', 'alt', 'title', 'width', 'height'],
    '*':   ['class', 'id'],
}


def generate_slug(text: str, max_length: int = 100) -> str:
    """Generate a URL-safe slug from text."""
    text = unicodedata.normalize('NFKD', text)
    text = text.encode('ascii', 'ignore').decode('ascii')
    text = text.lower()
    text = re.sub(r'[^\w\s-]', '', text)
    text = re.sub(r'[\s_-]+', '-', text)
    text = text.strip('-')
    return text[:max_length]


def calculate_reading_time(text: str, wpm: int = 200) -> int:
    """Estimate reading time in minutes."""
    word_count = len(text.split())
    return max(1, round(word_count / wpm))


def sanitize_html(html: str) -> str:
    """Strip disallowed HTML tags and attributes."""
    return bleach.clean(
        html,
        tags=ALLOWED_TAGS,
        attributes=ALLOWED_ATTRIBUTES,
        strip=True,
    )


def extract_plain_text(html: str) -> str:
    """Strip all HTML tags to get plain text."""
    clean = bleach.clean(html, tags=[], strip=True)
    return re.sub(r'\s+', ' ', clean).strip()
