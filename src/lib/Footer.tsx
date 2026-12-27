import { CodeXml, FileCheck, Pencil, Scale } from "lucide-react";
import Link from "next/link";

import { RecurseLogo } from "./RecurseLogo";
import { Social } from "./Social";
import { XXIIVVLogo } from "./XXIIVVLogo";

export interface FooterProps {
  startYear?: number;
  sourceRepo?: string;
  editUrl?: string;
  showRecurseCenter?: boolean;
  showPrivacyPolicy?: boolean;
  /** Privacy policy URL, for a site that has its own. */
  privacyHref?: string;
  /** Terms of service URL; the link is shown only when this is set. */
  termsHref?: string;
  showSocial?: boolean;
  showRecurseRing?: boolean;
  showXXIIVVRing?: boolean;
}

export const Footer = async ({
  startYear,
  sourceRepo,
  editUrl,
  showRecurseCenter = true,
  showPrivacyPolicy = true,
  privacyHref = "https://natwelch.com/privacy",
  termsHref,
  showSocial = true,
  showRecurseRing = true,
  showXXIIVVRing = true,
}: FooterProps) => {
  const currentYear = new Date().getFullYear();
  const hasIconNav =
    editUrl ||
    showRecurseCenter ||
    sourceRepo ||
    showPrivacyPolicy ||
    termsHref;
  const hasSocialSection = showSocial || showRecurseRing || showXXIIVVRing;

  const [{ RecurseRing }, { XXIIVVRing }] = await Promise.all([
    showRecurseRing
      ? import("./RecurseRing")
      : Promise.resolve({ RecurseRing: null }),
    showXXIIVVRing
      ? import("./XXIIVVRing")
      : Promise.resolve({ XXIIVVRing: null }),
  ]);

  return (
    <footer className="mx-auto w-full max-w-5xl pt-[14vh] pb-[8vh]">
      <div className="divider" />
      <div className="footer sm:footer-horizontal items-center p-4">
        <aside className="grid-flow-col items-center">
          <p>
            &copy; {startYear ? `${startYear} - ${currentYear}` : currentYear}{" "}
            Nat Welch. All rights reserved.
          </p>
        </aside>
        {hasIconNav && (
          <nav className="grid-flow-col gap-4 md:place-self-center md:justify-self-end">
            {editUrl && (
              <Link href={editUrl} title="Edit this page">
                <Pencil
                  className="inline-block h-4 w-4"
                  width={16}
                  height={16}
                />
              </Link>
            )}
            {showRecurseCenter && (
              <Link
                href="https://www.recurse.com/scout/click?t=1a20cf01214e4c5923ab6ebd6c0f8f18"
                title="Want to become a better programmer? Join the Recurse Center!"
              >
                <RecurseLogo className="inline-block h-4 w-4" />
              </Link>
            )}
            {sourceRepo && (
              <Link className="blue ms-2" href={sourceRepo} title="Source Code">
                <CodeXml
                  className="inline-block h-4 w-4"
                  width={16}
                  height={16}
                />
              </Link>
            )}
            {showPrivacyPolicy && (
              <Link
                className="blue ms-2"
                href={privacyHref}
                title="Privacy Policy"
              >
                <FileCheck
                  className="inline-block h-4 w-4"
                  width={16}
                  height={16}
                />
              </Link>
            )}
            {termsHref && (
              <Link
                className="blue ms-2"
                href={termsHref}
                title="Terms of Service"
              >
                <Scale
                  className="inline-block h-4 w-4"
                  width={16}
                  height={16}
                />
              </Link>
            )}
          </nav>
        )}
      </div>

      {hasSocialSection && (
        <div className="footer sm:footer-horizontal text-base-content p-4">
          {showSocial && (
            <nav className="gap-4">
              <h6 className="footer-title">Social</h6>
              <Social
                includeWebring={false}
                size={24}
                className="flex flex-wrap items-center -mx-2"
              />
            </nav>
          )}
          {showRecurseRing && RecurseRing && (
            <nav className="gap-4 md:justify-self-end">
              <h6 className="footer-title">
                <Link
                  href="https://ring.recurse.com/"
                  className="hover:underline"
                >
                  <RecurseLogo
                    className="inline-block h-4 w-4 align-text-bottom"
                    size={12}
                  />{" "}
                  Webring
                </Link>
              </h6>
              <RecurseRing />
            </nav>
          )}
          {showXXIIVVRing && XXIIVVRing && (
            <nav className="gap-4 md:justify-self-end">
              <h6 className="footer-title">
                <Link
                  href="https://webring.xxiivv.com/"
                  className="hover:underline"
                >
                  <XXIIVVLogo
                    className="inline-block h-4 w-4 align-text-bottom"
                    size={12}
                  />{" "}
                  Webring
                </Link>
              </h6>
              <XXIIVVRing />
            </nav>
          )}
        </div>
      )}
    </footer>
  );
};
