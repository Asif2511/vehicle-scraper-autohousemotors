import { DOMParser } from "@xmldom/xmldom";
import xpath from "xpath";
import { DEBUG } from "../config/debug";

const parser = new DOMParser({
  errorHandler: {
    warning: () => {},
    error: () => {},
    fatalError: () => {},
  },
});

export function parseHtml(html: string): Document {
  const cleanedHtml = html
    .replace(/ hidden/g, ' hidden="hidden"')
    .replace(/ allowfullscreen/g, ' allowfullscreen="true"');

  return parser.parseFromString(cleanedHtml, "text/html");
}

const select = xpath.useNamespaces({ xhtml: "http://www.w3.org/1999/xhtml" });

export function selectText(node: Node, path: string): string {
  const result = select(path, node, true) as Node | undefined;
  return result?.textContent?.trim() || "";
}

export function selectAll(node: Node, path: string): Node[] {
  const results = select(path, node) as Node[];
  return results;
}

export function selectAttribute(node: Node, path: string): string {
  const result = select(path, node, true) as Attr | undefined;
  return result?.value || "";
}
