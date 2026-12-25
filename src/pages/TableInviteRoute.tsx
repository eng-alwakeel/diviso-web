import { MouseEvent, useEffect, useState } from "react";
import { useNavigate, useParams, useSearchParams } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { trackAnalyticsEvent } from "@/hooks/useAnalyticsEvents";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { ArrowRight, AlertTriangle } from "lucide-react";
import {
  APP_STORE_ID,
  appStoreUrl,
  playStoreUrl,
  trackAppStoreClick,
  trackPlayStoreClick,
} from "@/lib/appStoreLinks";
import { StoreBadges, StoreLinks, usePlatform } from "@/components/StoreBadges";

/**
 * Fallback for a game-table invite `https://diviso.app/t/<code>` (1.0.21,
 * MSG-096 §4). With the app installed iOS opens it in the app (the
 * `/t/*` entry in apple-app-site-association); this page is only for people
 * without the app. A table is visible to its members only, so there is no
 * preview here — just what a table is and the store link. Same look as the
 * group invite page `/i/*`.
 *
 * 1.0.22 (MSG-164): the way back to the table after install.
 *  - The download button copies the invite link first. The tap is the
 *    consent: nothing is copied on load. The app's first-open prompt
 *    «عندك دعوة؟» then pastes it.
 *  - Android: the Play referrer also carries `game_table=<code>`.
 *  - Store campaign is per game (`?utm_campaign=<game_type>` on the link).
 *  - «افتح في التطبيق» (`diviso://`) for in-app browsers, where a
 *    universal link does not leave the browser.
 */
const CODE_RE = /^[A-Za-z0-9]{6,32}$/;
// Only known game types become a campaign name; anything else is "game".
const GAME_TYPES = ["tickler", "baloot", "hand", "kout", "tarneeb"];

const TableInviteRoute = () => {
  const { code } = useParams<{ code: string }>();
  const [params] = useSearchParams();
  const navigate = useNavigate();
  const { t } = useTranslation(["groups"]);
  const platform = usePlatform();
  const [copied, setCopied] = useState(false);
  const valid = !!code && CODE_RE.test(code);

  useEffect(() => {
    if (valid) trackAnalyticsEvent("table_invite_opened", { source: "web_fallback" });
  }, [valid]);

  // Smart App Banner: opens the same link in the app once installed.
  useEffect(() => {
    if (!valid) return;
    const m = document.createElement("meta");
    m.name = "apple-itunes-app";
    m.content = `app-id=${APP_STORE_ID}, app-argument=https://diviso.app/t/${code}`;
    document.head.appendChild(m);
    return () => m.remove();
  }, [code, valid]);

  if (!valid || !code) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center p-6">
        <Card className="w-full max-w-sm p-6 text-center space-y-4">
          <div className="mx-auto w-16 h-16 rounded-full bg-destructive/10 flex items-center justify-center">
            <AlertTriangle className="w-8 h-8 text-destructive" />
          </div>
          <h1 className="text-xl font-bold text-foreground">{t("groups:table_invite.invalid")}</h1>
          <p className="text-sm text-muted-foreground">{t("groups:table_invite.invalid_desc")}</p>
          <Button onClick={() => navigate("/")} variant="ghost" className="w-full">
            {t("groups:table_invite.back_home")}
          </Button>
        </Card>
      </div>
    );
  }

  const campaign = params.get("utm_campaign") ?? "";
  const gameType = GAME_TYPES.includes(campaign) ? campaign : "game";
  const via = params.get("via") === "qr" ? "qr" : "link";
  const inviteLink = `https://diviso.app/t/${code}`;
  const appLink = `diviso://t/${code}${via === "qr" ? "?via=qr" : ""}`;

  // App Store ct=game_invite_<game>; Play utm_source=game_invite,
  // utm_medium=qr|link, utm_campaign=<game>, plus game_table=<code> for the
  // app (it only accepts game_table when utm_source is game_invite).
  const ct = `game_invite_${gameType}`;
  const storeLinks: StoreLinks = {
    ios: appStoreUrl(ct),
    android: playStoreUrl(
      { source: "game_invite", medium: via, campaign: gameType },
      { game_table: code },
    ),
    onIos: () => {
      trackAppStoreClick(ct);
      trackAnalyticsEvent("download_clicked", { store: "ios", source: "table_invite" });
    },
    onAndroid: () => {
      trackPlayStoreClick(ct);
      trackAnalyticsEvent("download_clicked", { store: "android", source: "table_invite" });
    },
  };
  const ios = platform === "ios";
  const storeUrl = ios ? storeLinks.ios : storeLinks.android;

  // Copy the invite link, then go to the store. Without clipboard access
  // the link is followed as a plain link.
  const onDownload = (e: MouseEvent<HTMLAnchorElement>) => {
    (ios ? storeLinks.onIos : storeLinks.onAndroid)?.();
    if (!navigator.clipboard?.writeText) return;
    e.preventDefault();
    const go = () => {
      window.location.href = storeUrl;
    };
    navigator.clipboard.writeText(inviteLink).then(() => {
      setCopied(true);
      window.setTimeout(go, 350);
    }, go);
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-background via-background to-primary/5 flex items-center justify-center p-6">
      <Card className="w-full max-w-sm p-6 text-center space-y-6 shadow-xl">
        <div className="mx-auto w-24 h-24 rounded-3xl bg-primary/15 flex items-center justify-center text-5xl shadow-inner">
          <span aria-hidden>🃏</span>
        </div>

        <h1 className="text-2xl font-bold text-foreground leading-snug">
          {t("groups:table_invite.title")}
        </h1>

        <p className="text-sm text-muted-foreground leading-relaxed">{t("groups:table_invite.pitch")}</p>

        <p className="text-sm text-muted-foreground">{t("groups:table_invite.open_in_app")}</p>

        {platform === "desktop" ? (
          <StoreBadges links={storeLinks} height={44} />
        ) : (
          <div className="space-y-3">
            <Button asChild size="lg" className="w-full gap-2 font-bold">
              <a href={storeUrl} rel="noopener noreferrer" onClick={onDownload}>
                {t("groups:table_invite.download")}
                <ArrowRight className="w-4 h-4" />
              </a>
            </Button>
            <Button asChild size="lg" variant="outline" className="w-full font-bold">
              <a href={appLink}>{t("groups:table_invite.open_app")}</a>
            </Button>
            <p className="text-xs text-muted-foreground leading-relaxed" role="status">
              {copied ? t("groups:table_invite.copied") : t("groups:table_invite.paste_hint")}
            </p>
          </div>
        )}

        <p className="text-[11px] text-muted-foreground/80">Diviso</p>
      </Card>
    </div>
  );
};

export default TableInviteRoute;
