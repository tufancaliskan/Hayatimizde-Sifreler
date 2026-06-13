"""Classic Caesar (shift) cipher — educational demo only."""


def caesar_transform(text: str, shift: int, decrypt: bool = False) -> str:
    """Shift Latin letters by `shift` mod 26; other characters unchanged."""
    if decrypt:
        shift = -shift
    shift = shift % 26
    result: list[str] = []
    for char in text:
        if "a" <= char <= "z":
            result.append(chr((ord(char) - ord("a") + shift) % 26 + ord("a")))
        elif "A" <= char <= "Z":
            result.append(chr((ord(char) - ord("A") + shift) % 26 + ord("A")))
        else:
            result.append(char)
    return "".join(result)


def encrypt(text: str, shift: int) -> str:
    return caesar_transform(text, shift, decrypt=False)


def decrypt(text: str, shift: int) -> str:
    return caesar_transform(text, shift, decrypt=True)
