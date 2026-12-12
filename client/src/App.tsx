/**
 * 活字标本室：以可操作的标本册承载阅读，路由挂在仓库的 base 路径下。
 */
import { lazy, Suspense } from "react";
import { Route, Router, Switch } from "wouter";
import ErrorBoundary from "./components/ErrorBoundary";
import SeriesBar from "./components/SeriesBar";
import Home from "./pages/Home";

const LatinTypography = lazy(() => import("./pages/LatinTypography"));
const Quiz = lazy(() => import("./pages/Quiz"));
const Pairing = lazy(() => import("./pages/Pairing"));
const LearningPath = lazy(() => import("./pages/LearningPath"));
const Glossary = lazy(() => import("./pages/Glossary"));
const Contribute = lazy(() => import("./pages/Contribute"));
const NotFound = lazy(() => import("./pages/NotFound"));

const base = import.meta.env.BASE_URL.replace(/\/$/, "");

function App() {
  return (
    <ErrorBoundary>
      <svg className="zine-grain" aria-hidden="true" focusable="false">
        <filter id="zine-paper-noise">
          <feTurbulence type="fractalNoise" baseFrequency="0.82" numOctaves="3" stitchTiles="stitch" />
          <feColorMatrix type="saturate" values="0" />
        </filter>
        <rect width="100%" height="100%" filter="url(#zine-paper-noise)" />
      </svg>
      <SeriesBar />
      <Router base={base}>
        <Suspense fallback={<div className="route-loading" role="status">正在翻开标本页…</div>}>
          <Switch>
            <Route path="/" component={Home} />
            <Route path="/latin" component={LatinTypography} />
            <Route path="/quiz" component={Quiz} />
            <Route path="/pairing" component={Pairing} />
            <Route path="/learn" component={LearningPath} />
            <Route path="/glossary" component={Glossary} />
            <Route path="/contribute" component={Contribute} />
            <Route component={NotFound} />
          </Switch>
        </Suspense>
      </Router>
    </ErrorBoundary>
  );
}

export default App;
