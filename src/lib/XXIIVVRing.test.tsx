import { render, screen } from "@testing-library/react";
import { describe, it, expect, vi, beforeEach } from "vitest";

import { XXIIVVRing } from "./XXIIVVRing";

// Build a minimal HTML page that XXIIVVRing parses via JSDOM
const mockHtml = `
<html><body>
<ol>
  <li id="104"><a href="https://site-a.example.com/">Site A</a></li>
  <li id="105"><a href="https://natwelch.com/">natwelch.com</a></li>
  <li id="106"><a href="https://site-c.example.com/">Site C</a></li>
</ol>
</body></html>
`;

describe("XXIIVVRing", () => {
  beforeEach(() => {
    vi.stubGlobal(
      "fetch",
      vi.fn().mockResolvedValue({
        ok: true,
        text: () => Promise.resolve(mockHtml),
      })
    );
  });

  it("renders prev, random, and next links from fetched data", async () => {
    render(await XXIIVVRing({}));
    expect(screen.getByText("Previous Site").closest("a")).toHaveAttribute(
      "href",
      "https://site-a.example.com/"
    );
    expect(screen.getByText("Next Site").closest("a")).toHaveAttribute(
      "href",
      "https://site-c.example.com/"
    );
  });

  it("renders fallback links when fetch fails", async () => {
    vi.stubGlobal(
      "fetch",
      vi.fn().mockRejectedValue(new Error("network error"))
    );
    vi.spyOn(console, "warn").mockImplementation(() => {});
    render(await XXIIVVRing({}));
    expect(screen.getByText("Previous Site").closest("a")).toHaveAttribute(
      "href",
      "https://webring.xxiivv.com/"
    );
    expect(screen.getByText("Random Site").closest("a")).toHaveAttribute(
      "href",
      "https://lieu.cblgh.org/random"
    );
    expect(screen.getByText("Next Site").closest("a")).toHaveAttribute(
      "href",
      "https://webring.xxiivv.com/"
    );
  });

  it("logs one warning line with the failure code when fetch fails", async () => {
    const cause = Object.assign(new Error("Connect Timeout Error"), {
      code: "UND_ERR_CONNECT_TIMEOUT",
    });
    vi.stubGlobal(
      "fetch",
      vi
        .fn()
        .mockRejectedValue(
          Object.assign(new TypeError("fetch failed"), { cause })
        )
    );
    const errorSpy = vi.spyOn(console, "error").mockImplementation(() => {});
    const warnSpy = vi.spyOn(console, "warn").mockImplementation(() => {});
    render(await XXIIVVRing({}));
    expect(errorSpy).not.toHaveBeenCalled();
    expect(warnSpy).toHaveBeenCalledWith(
      "XXIIVV webring unavailable, using fallback links: fetch failed (UND_ERR_CONNECT_TIMEOUT)"
    );
  });

  it("uses fallback links when the response is not ok", async () => {
    vi.stubGlobal(
      "fetch",
      vi.fn().mockResolvedValue({
        ok: false,
        status: 502,
        text: () => Promise.resolve(mockHtml),
      })
    );
    const warnSpy = vi.spyOn(console, "warn").mockImplementation(() => {});
    render(await XXIIVVRing({}));
    expect(warnSpy).toHaveBeenCalledWith(
      "XXIIVV webring unavailable, using fallback links: HTTP 502"
    );
    expect(screen.getByText("Random Site").closest("a")).toHaveAttribute(
      "href",
      "https://lieu.cblgh.org/random"
    );
  });

  it("skips list items without a link", async () => {
    vi.stubGlobal(
      "fetch",
      vi.fn().mockResolvedValue({
        ok: true,
        text: () =>
          Promise.resolve(`
<html><body>
<ol>
  <li id="104"><a href="https://site-a.example.com/">Site A</a></li>
  <li id="105"><a href="https://natwelch.com/">natwelch.com</a></li>
  <li></li>
  <li></li>
</ol>
</body></html>
`),
      })
    );
    const errorSpy = vi.spyOn(console, "error").mockImplementation(() => {});
    render(await XXIIVVRing({}));
    expect(errorSpy).not.toHaveBeenCalled();
    expect(screen.getByText("Next Site").closest("a")).toHaveAttribute(
      "href",
      "https://site-a.example.com/"
    );
  });

  it("renders three navigation links", async () => {
    render(await XXIIVVRing({}));
    expect(screen.getByText("Previous Site")).toBeInTheDocument();
    expect(screen.getByText("Random Site")).toBeInTheDocument();
    expect(screen.getByText("Next Site")).toBeInTheDocument();
  });
});
