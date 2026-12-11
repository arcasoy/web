// Import packages
import React, { useEffect } from "react";

// Import components
import PortPagePanel from "../components/PortPagePanel";
import NonyxaArchitecture from "../components/NonyxaArchitecture";
import NonyxaCaptureFlow from "../components/NonyxaCaptureFlow";

// Import assets
import NonyxaLogo from "../assets/images/portfolioItems/Nonyxa/NonyxaLockup.svg";
import PreviewVideo from "../assets/images/portfolioItems/Nonyxa/nonyxa-preview.mp4";
import PreviewPoster from "../assets/images/portfolioItems/Nonyxa/nonyxa-preview-poster.jpg";
import CheckIn from "../assets/images/portfolioItems/Nonyxa/checkin.jpg";
import Comparison from "../assets/images/portfolioItems/Nonyxa/comparison.jpg";
import Milestones from "../assets/images/portfolioItems/Nonyxa/milestones.jpg";
import Insights from "../assets/images/portfolioItems/Nonyxa/insights.jpg";
import LogHabits from "../assets/images/portfolioItems/Nonyxa/log.jpg";

const APP_STORE_URL = "https://apps.apple.com/app/id6778487881";

const figureRow = {
  display: "flex",
  flexWrap: "wrap",
  justifyContent: "center",
  gap: "1.5rem",
  marginTop: "1.5rem",
};

const figure = {
  display: "flex",
  flexDirection: "column",
  alignItems: "center",
  margin: 0,
};

// Text with one portrait image or video to its right. Wraps to stack the
// media under the text when the column gets too narrow (mobile).
const sideBySide = {
  display: "flex",
  flexWrap: "wrap",
  alignItems: "center",
  gap: "1.5rem 2.5rem",
};

const sideText = {
  flex: "1 1 300px",
  display: "flex",
  flexDirection: "column",
  gap: "1rem",
};

const sideFigure = {
  ...figure,
  flex: "0 0 auto",
  marginInline: "auto",
};

const subhead = { fontSize: "15px", margin: "0 0 0.75rem" };
const screenshot = {
  height: "clamp(320px, 40vw, 480px)",
  width: "auto",
  maxWidth: "100%",
  borderRadius: "12px",
};

export default function NonyxaPage() {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);
  return (
    <>
      {/* Overview panel */}
      <PortPagePanel mode="off-white">
        <h3 style={{ marginTop: "25px" }} className="port-page-section-title">
          Nonyxa
        </h3>
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            gap: "1rem",
            marginTop: "25px",
          }}
          className="port-page-section-content-offset"
        >
          <p>
            I built and launched Nonyxa, an iOS app that helps people stop
            biting their nails, including its on-device computer vision and an
            AI coach agent.
          </p>
          <div className="overview-details">
            <div>
              <p className="overview-details-title">Role</p>
              <p className="overview-details-content">
                Founder & <br />
                Engineer
              </p>
            </div>
            <div>
              <p className="overview-details-title">Platform</p>
              <p className="overview-details-content">iOS</p>
            </div>
            <div>
              <p className="overview-details-title">Date</p>
              <p className="overview-details-content">June 2026 - Present</p>
            </div>
            <div>
              <p className="overview-details-title">Link</p>
              <a
                className="overview-details-content"
                href={APP_STORE_URL}
                target="_blank"
                rel="noopener noreferrer"
              >
                App Store
              </a>
            </div>
          </div>
        </div>
      </PortPagePanel>
      {/* Image panel */}
      <PortPagePanel>
        <img
          className="image-panel-img"
          src={NonyxaLogo}
          alt="Nonyxa logo"
        ></img>
      </PortPagePanel>
      {/* Product panel */}
      <PortPagePanel mode="off-white">
        <h3 className="port-page-section-title">Product</h3>
        <div className="port-page-section-content-offset">
          <div style={sideBySide}>
            <div style={sideText}>
              <p>
                Nail biting is a common, anxiety-linked habit, and most people
                who try to quit have tried before. I wanted to give them a daily
                ritual that holds them accountable and shows real progress. Once
                a day, users photograph their hands, the app crops each
                fingertip, and they swipe each one clean or damaged against
                yesterday's photo. That builds a clean streak and a check-in
                streak.
              </p>
              <p>
                I built it alone, from design to App Store launch. The app is
                React Native on Expo, with Tamagui for the design system,
                TanStack Query for server state, and Zustand for client state,
                plus native Swift modules for the camera work and a home screen
                widget. Nonyxa has over 2,500 downloads, about 100 daily active
                users, and paying subscribers.
              </p>
            </div>
            <figure style={sideFigure}>
              <video
                autoPlay
                loop
                muted
                playsInline
                poster={PreviewPoster}
                aria-label="Nonyxa app preview"
                style={{
                  height: "clamp(420px, 36vw, 520px)",
                  maxWidth: "100%",
                  borderRadius: "12px",
                }}
              >
                <source src={PreviewVideo} type="video/mp4" />
              </video>
              <figcaption>The Nonyxa App Store preview</figcaption>
            </figure>
          </div>
        </div>
      </PortPagePanel>
      {/* System panel */}
      <PortPagePanel>
        <h3 className="port-page-section-title">System</h3>
        <div className="port-page-section-content-offset">
          <p>
            Fingertip detection runs on the phone. Photos and labels go to
            Supabase, and the coach runs separately on Cloudflare, reading
            Supabase only as the signed-in user.
          </p>
          <NonyxaArchitecture />
        </div>
      </PortPagePanel>
      {/* Computer Vision panel */}
      <PortPagePanel mode="off-white">
        <h3 className="port-page-section-title">
          On-Device <br />
          Vision
        </h3>
        <div className="port-page-section-content-offset">
          <p>
            Hand detection first ran in a Python service on Modal. I moved it
            onto the phone and retired the server, first with Apple Vision and
            then with MediaPipe. MediaPipe's detector, looking at one photo on
            its own, could not find the user's hand in the pose needed to
            photograph nails: it found 0 of 8 in testing. Tracking the hand
            across many live frames could.
          </p>
          <div style={figureRow}>
            <figure style={figure}>
              <img
                loading="lazy"
                decoding="async"
                src={CheckIn}
                alt="Hand landmarks tracked on the live camera preview"
                style={screenshot}
              />
              <figcaption>Live hand tracking</figcaption>
            </figure>
            <figure style={figure}>
              <img
                loading="lazy"
                decoding="async"
                src={Comparison}
                alt="A cropped fingertip compared with the previous check-in"
                style={screenshot}
              />
              <figcaption>Cropped fingertips</figcaption>
            </figure>
          </div>
          <div style={{ marginTop: "1.5rem" }}>
            <p>
              So I wrote a Swift frame processor for VisionCamera that locks
              onto the hand in the live preview and follows it as the user gets
              into position. At the shutter, the app takes a full-resolution
              photo and hands it to the same tracker, which already knows where
              the hand is, to crop each fingertip. The landmarks use MediaPipe's
              21-point format, so the detector behind them can change per
              platform without touching the rest of the app.
            </p>
          </div>
          <NonyxaCaptureFlow />
        </div>
      </PortPagePanel>
      {/* Backend panel */}
      <PortPagePanel>
        <h3 className="port-page-section-title">
          Backend & <br />
          Data
        </h3>
        <div className="port-page-section-content-offset">
          <p>
            The backend is Supabase: Postgres with row-level security, and
            storage buckets for the original photos and fingertip crops. The app
            writes through SQL functions rather than raw table inserts, so the
            database checks every capture and label. A label is a verdict on the
            change between two photos, so each label row stores both crop IDs,
            and capture history is never overwritten. Streaks are computed by a
            SQL function on every read instead of being stored, so editing a
            past label can never leave a streak out of date.
          </p>
        </div>
      </PortPagePanel>
      {/* AI Coach panel */}
      <PortPagePanel mode="off-white">
        <h3 className="port-page-section-title">
          AI <br />
          Coach
        </h3>
        <div className="port-page-section-content-offset">
          <div style={sideBySide}>
            <div style={sideText}>
              <p>
                I wanted users to have someone to talk to about the habit
                between check-ins. I built Nyxa, an in-app coach agent, with
                Cloudflare's Agents SDK and the Vercel AI SDK, running on
                Cloudflare Workers with a model on Workers AI. Each user gets a
                Durable Object with its own SQLite conversation history. Nyxa
                reads a user's activity and streaks and drafts logs, goals, and
                techniques that the user accepts or declines.
              </p>
              <p>
                Each tool receives a Supabase client scoped to the verified
                user, so row-level security applies to every read, and an
                automated import check stops tools from reaching anything else.
              </p>
            </div>
            <figure style={sideFigure}>
              <img
                loading="lazy"
                decoding="async"
                src={Milestones}
                alt="Home screen with a milestone badge and the Nyxa coach card"
                style={screenshot}
              />
              <figcaption>Nyxa on Home</figcaption>
            </figure>
          </div>
        </div>
      </PortPagePanel>
      {/* Steady Mode panel */}
      <PortPagePanel>
        <h3 className="port-page-section-title">
          Steady <br />
          Mode
        </h3>
        <div className="port-page-section-content-offset">
          <p>
            Check-ins look back at the day, but the habit happens in the moment
            an urge hits. For that moment, I built Steady mode: the user props
            up their phone, and a second Swift module watches the front camera
            for a hand reaching the mouth and nudges them before they bite. It
            stops on its own after an hour, or when the user leaves.
          </p>
          <p>
            <a
              href="https://nonyxa.com/tools/steady"
              target="_blank"
              rel="noopener noreferrer"
            >
              Try Steady on the web here
            </a>
            , using your webcam. The camera processing stays on your device.
          </p>
        </div>
      </PortPagePanel>
      {/* Business panel */}
      <PortPagePanel mode="off-white">
        <h3 className="port-page-section-title">
          Growth & <br />
          Revenue
        </h3>
        <div className="port-page-section-content-offset">
          <h6 style={subhead}>Revenue</h6>
          <p>
            Nonyxa launched as freemium on RevenueCat: the daily check-in was
            free, and Pro ($9.99 a month or $59.99 a year, with a 7-day trial)
            unlocked the analysis. Almost no one reached the paywall after their
            second day, so in October I switched to a hard paywall: onboarding
            walks the user through their first check-in, then the app needs a
            trial or subscription. In the first month, trial starts rose from
            about 0.4% of new users to over 10%.
          </p>
          <div style={figureRow}>
            <figure style={figure}>
              <img
                loading="lazy"
                decoding="async"
                src={LogHabits}
                alt="Log Urge sheet with feeling and activity tags"
                style={screenshot}
              />
              <figcaption>Logging an urge</figcaption>
            </figure>
            <figure style={figure}>
              <img
                loading="lazy"
                decoding="async"
                src={Insights}
                alt="Insights showing when damage happens during the day"
                style={screenshot}
              />
              <figcaption>Patterns in insights</figcaption>
            </figure>
          </div>
          <h6 style={{ ...subhead, marginTop: "2rem" }}>Growth</h6>
          <p>
            I use AppsFlyer as my MMP. The app sends it a ladder of in-app
            events (sign-up, onboarding, first check-in, paywall view, checkout)
            under its standard names, so Apple Ads, TikTok, and Meta can
            optimize for any step without an app release. Each event fires once
            per install.
          </p>
          <p>
            Trials were too rare to optimize for, and 96% of installs completed
            a first check-in, so bidding on it just bought installs. I moved
            TikTok to a third clean day, which about 40% of installs reach, and
            mapped SKAN to the same steps.
          </p>
          <p>
            PostHog tracks the app and website in one project, behind a consent
            prompt. I built{" "}
            <a
              href="https://nonyxa.com"
              target="_blank"
              rel="noopener noreferrer"
            >
              nonyxa.com
            </a>{" "}
            in Astro on Cloudflare Workers, with a blog for search traffic.
          </p>
        </div>
      </PortPagePanel>
    </>
  );
}
