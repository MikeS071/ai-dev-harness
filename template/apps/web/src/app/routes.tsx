import { createBrowserRouter, type RouteObject } from "react-router-dom";
import { Layout } from "./components/Layout";
import { ExecutionPage } from "./pages/ExecutionPage";
import { HealthPage } from "./pages/HealthPage";
import { MarketPage } from "./pages/MarketPage";
import { OverviewPage } from "./pages/OverviewPage";
import { PerformancePage } from "./pages/PerformancePage";
import { PortfolioPage } from "./pages/PortfolioPage";
import { ResearchPage } from "./pages/ResearchPage";
import { StrategiesPage } from "./pages/StrategiesPage";

export const appRoutes: RouteObject[] = [
  {
    path: "/",
    Component: Layout,
    children: [
      { index: true, Component: OverviewPage },
      { path: "market", Component: MarketPage },
      { path: "strategies", Component: StrategiesPage },
      { path: "performance", Component: PerformancePage },
      { path: "execution", Component: ExecutionPage },
      { path: "portfolio", Component: PortfolioPage },
      { path: "health", Component: HealthPage },
      { path: "research", Component: ResearchPage }
    ]
  }
];

export const router = createBrowserRouter(appRoutes);
