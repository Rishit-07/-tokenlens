import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it } from "vitest";
import Home from "./page";

const page = renderToStaticMarkup(<Home />);

describe("Day 1 landing page", () => {
  it("links the savings CTA to the planned workflow and explains availability", () => {
    expect(page).toMatch(/href="#how-it-works" aria-describedby="calculator-note">Calculate my savings/);
    expect(page).toContain('id="calculator-note">Calculator in development');
    expect(page).toContain('id="how-it-works"');
    expect(page).not.toContain("<form");
  });

  it("renders all six providers with planned status", () => {
    expect(page).toContain("Planned calculator support");
    for (const provider of ["OpenAI", "Anthropic", "Google", "Mistral", "DeepSeek", "Groq"]) {
      expect(page).toContain(`<li>${provider}</li>`);
    }
  });

  it("renders five native FAQ controls including privacy and pricing accuracy", () => {
    expect(page.match(/<details>/g)).toHaveLength(5);
    expect(page).toContain("<summary>Is my data stored?");
    expect(page).toContain("<summary>How accurate is this?");
  });

  it("provides a working skip link and three workflow steps", () => {
    expect(page).toContain('href="#main">Skip to content');
    expect(page).toContain('<main id="main" tabindex="-1">');
    expect(page).toMatch(/<ol[^>]*>[\s\S]*?Describe your workload[\s\S]*?Compare your options[\s\S]*?Review your savings[\s\S]*?<\/ol>/);
  });
});
