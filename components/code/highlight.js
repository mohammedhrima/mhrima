const KEYWORDS = new Set([
  "fn", "return", "if", "else", "while", "for", "in", "struct", "spec", "match",
  "case", "use", "from", "operator", "True", "False", "pub", "mod",
]);
const TYPES = new Set([
  "i8", "i16", "i32", "i64", "u8", "u16", "u32", "u64", "f32", "f64",
  "bool", "void", "String", "Array", "Map", "Set", "Maybe", "Range",
  "Http", "Request", "Response",
]);

export function highlightUra(src) {
  const out = [];
  let i = 0;
  const push = (cls, text) => {
    out.push({ cls, text });
  };

  while (i < src.length) {
    const c = src[i];
    if (c === "/" && src[i + 1] === "/") {
      let j = i;
      while (j < src.length && src[j] !== "\n") j++;
      push("tok-cm", src.slice(i, j));
      i = j;
      continue;
    }
    if (c === '"' || (c === "$" && src[i + 1] === '"')) {
      const start = i;
      if (c === "$") i++;
      i++;
      while (i < src.length && src[i] !== '"') {
        if (src[i] === "\\") i++;
        i++;
      }
      i++;
      push("tok-str", src.slice(start, i));
      continue;
    }
    if (/[0-9]/.test(c)) {
      let j = i;
      while (j < src.length && /[0-9.]/.test(src[j])) j++;
      push("tok-num", src.slice(i, j));
      i = j;
      continue;
    }
    if (/[A-Za-z_@]/.test(c)) {
      let j = i;
      while (j < src.length && /[A-Za-z0-9_]/.test(src[j])) j++;
      const word = src.slice(i, j);
      if (KEYWORDS.has(word)) push("tok-kw", word);
      else if (TYPES.has(word) || /^[A-Z]/.test(word)) push("tok-ty", word);
      else if (src[j] === "(" || src.slice(j, j + 2) === "::") push("tok-fn", word);
      else push("tok-id", word);
      i = j;
      continue;
    }
    if ("=+-*/<>!&|:.".includes(c)) {
      push("tok-op", c);
      i++;
      continue;
    }
    push("tok-id", c);
    i++;
  }
  return out;
}

export function highlightBash(src) {
  return src.split(/(\s+)/).map((part) => {
    if (/^(curl|irm|ura|git|cd|sh|iex)$/.test(part)) return { cls: "tok-fn", text: part };
    if (part.startsWith("-")) return { cls: "tok-kw", text: part };
    if (part.startsWith("http") || part.includes("github")) return { cls: "tok-str", text: part };
    return { cls: "tok-id", text: part };
  });
}
